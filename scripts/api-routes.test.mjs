import { afterEach, beforeEach, describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const Module = require('node:module');

const outDir = path.resolve(import.meta.dirname, '../.verification-sec');
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request.startsWith('@/')) {
    return origResolve.call(this, path.join(outDir, request.slice(2)), parent, isMain, options);
  }
  return origResolve.call(this, request, parent, isMain, options);
};

const {
  resolveClientIp,
  resetSpotifyTokenStateForTest,
  youtubeSearchLimiter,
} = require(path.join(outDir, 'lib/api-guard.js'));
const { POST: spotifyPost } = require(
  path.join(outDir, 'app/api/spotify/token/route.js'),
);
const { GET: youtubeGet } = require(
  path.join(outDir, 'app/api/youtube/search/route.js'),
);

const originalFetch = globalThis.fetch;

describe('PPPlayer API security & contract verification', () => {
  beforeEach(() => {
    resetSpotifyTokenStateForTest();
    youtubeSearchLimiter.reset();
    process.env.SPOTIFY_CLIENT_ID = 'test-client-id';
    process.env.SPOTIFY_CLIENT_SECRET = 'test-client-secret';
    process.env.YOUTUBE_API_KEY = 'test-yt-key';
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('resolves rightmost untrusted client IP behind Cloudflare + coolify-proxy', () => {
    const headers = new Headers({
      'x-forwarded-for': '8.8.8.8, 198.51.100.33, 172.64.5.1, 10.0.1.6',
      'cf-connecting-ip': '1.2.3.4',
    });
    assert.equal(resolveClientIp(headers), '198.51.100.33');
  });

  it('coalesces concurrent Spotify cache misses and preserves token contract', async () => {
    let calls = 0;
    globalThis.fetch = async () => {
      calls += 1;
      await new Promise((r) => setTimeout(r, 15));
      return new Response(
        JSON.stringify({ access_token: 'sp_tok_123', expires_in: 3600 }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    };

    const mkReq = (ip) =>
      new Request('https://ppplayer.com/api/spotify/token', {
        method: 'POST',
        headers: { 'x-forwarded-for': `${ip}, 104.16.0.1` },
      });

    const [r1, r2] = await Promise.all([spotifyPost(mkReq('198.51.100.1')), spotifyPost(mkReq('198.51.100.2'))]);
    assert.equal(calls, 1);
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    const b1 = await r1.json();
    assert.equal(b1.access_token, 'sp_tok_123');
    assert.ok(b1.expires_in > 0);
  });

  it('sanitizes Spotify and YouTube upstream error responses without leaking third-party JSON', async () => {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({ error: { message: 'secret quota project 12345 exceeded' } }),
        { status: 403, headers: { 'Content-Type': 'application/json' } },
      );

    const spRes = await spotifyPost(
      new Request('https://ppplayer.com/api/spotify/token', {
        method: 'POST',
        headers: { 'x-forwarded-for': '198.51.100.40' },
      }),
    );
    assert.equal(spRes.status, 502);
    const spJson = await spRes.json();
    assert.equal(spJson.error, 'Upstream authentication failed');

    const ytRes = await youtubeGet(
      new Request('https://ppplayer.com/api/youtube/search?q=lofi', {
        headers: { 'x-forwarded-for': '198.51.100.41' },
      }),
    );
    assert.equal(ytRes.status, 502);
    const ytJson = await ytRes.json();
    assert.equal(ytJson.error, 'Upstream search unavailable');
  });

  it('validates YouTube query parameters, filters album playlists, and enforces direct-origin rate limit', async () => {
    let calledUrl = '';
    globalThis.fetch = async (url) => {
      calledUrl = String(url);
      return new Response(
        JSON.stringify({
          items: [
            { id: { videoId: 'dQw4w9WgXcQ' }, snippet: { title: 'Single Track' } },
            { id: { videoId: 'abcdefghijk' }, snippet: { title: 'Full Album Stream' } },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    };

    const badRegion = await youtubeGet(
      new Request('https://ppplayer.com/api/youtube/search?q=test&regionCode=1', {
        headers: { 'x-forwarded-for': '198.51.100.50' },
      }),
    );
    assert.equal(badRegion.status, 400);

    const okRes = await youtubeGet(
      new Request('https://ppplayer.com/api/youtube/search?q=test&regionCode=br', {
        headers: { 'x-forwarded-for': '198.51.100.51' },
      }),
    );
    assert.equal(okRes.status, 200);
    assert.ok(calledUrl.includes('regionCode=BR'));
    assert.deepEqual(await okRes.json(), { ids: ['dQw4w9WgXcQ'] });

    for (let i = 0; i < 60; i += 1) {
      const r = await youtubeGet(
        new Request('https://ppplayer.com/api/youtube/search?q=burst', {
          headers: { 'x-forwarded-for': '198.51.100.52' },
        }),
      );
      assert.equal(r.status, 200);
    }
    const blocked = await youtubeGet(
      new Request('https://ppplayer.com/api/youtube/search?q=burst', {
        headers: { 'x-forwarded-for': '198.51.100.52' },
      }),
    );
    assert.equal(blocked.status, 429);
    assert.ok(Number(blocked.headers.get('Retry-After')) >= 1);
  });

  it('prevents key-eviction resets and fails closed when limiter capacity is saturated with blocked entries', async () => {
    const { BoundedApiLimiter } = require(path.join(outDir, 'lib/api-guard.js'));
    const limiter = new BoundedApiLimiter(2, 60_000, 2);
    assert.equal(limiter.consume('ip-a', 1_000).allowed, true);
    assert.equal(limiter.consume('ip-a', 1_100).allowed, true);
    assert.equal(limiter.consume('ip-a', 1_200).allowed, false);

    assert.equal(limiter.consume('benign', 1_300).allowed, true);
    assert.equal(limiter.consume('ip-b', 1_400).allowed, true);
    assert.equal(limiter.consume('ip-a', 1_500).allowed, false);

    assert.equal(limiter.consume('ip-b', 1_600).allowed, true);
    assert.equal(limiter.consume('ip-b', 1_700).allowed, false);

    const sat = limiter.consume('flood-new', 1_800);
    assert.equal(sat.allowed, false);
    assert.ok(sat.retryAfterSeconds >= 1);
    assert.equal(limiter.consume('ip-a', 1_900).allowed, false);
    assert.equal(limiter.consume('flood-new', 61_500).allowed, true);
  });
});
