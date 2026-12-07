import { NextResponse } from 'next/server';
import {
  resolveClientIp,
  spotifyTokenCacheState,
  spotifyTokenLimiter,
} from '@/lib/api-guard';

export async function POST(request: Request) {
  const clientIp = resolveClientIp(request.headers);
  const rate = spotifyTokenLimiter.consume(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds), 'Cache-Control': 'no-store' } },
    );
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json({ error: 'Server misconfiguration: missing Spotify credentials' }, { status: 500 });
  }

  const now = Date.now();
  // Buffer of 60 seconds (60000 ms) before expiration to ensure we don't return a token that is about to expire.
  if (spotifyTokenCacheState.cachedToken && spotifyTokenCacheState.tokenExpiryTime > now + 60000) {
    return NextResponse.json(
      {
        access_token: spotifyTokenCacheState.cachedToken,
        expires_in: Math.floor((spotifyTokenCacheState.tokenExpiryTime - now) / 1000),
      },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  try {
    if (!spotifyTokenCacheState.inflightTokenPromise) {
      spotifyTokenCacheState.inflightTokenPromise = (async () => {
        const response = await fetch('https://accounts.spotify.com/api/token', {
          method: 'POST',
          headers: {
            Authorization: `Basic ${credentials}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: 'grant_type=client_credentials',
          cache: 'no-store',
          signal: AbortSignal.timeout(8000),
        });

        if (!response.ok) {
          const upstreamErr = new Error('Spotify token upstream failure') as Error & { status?: number };
          upstreamErr.status = response.status === 429 ? 429 : 502;
          throw upstreamErr;
        }

        const data = (await response.json()) as { access_token?: unknown; expires_in?: unknown };
        if (typeof data.access_token !== 'string' || typeof data.expires_in !== 'number' || data.expires_in <= 0) {
          throw new Error('Invalid Spotify token response');
        }

        spotifyTokenCacheState.cachedToken = data.access_token;
        spotifyTokenCacheState.tokenExpiryTime = Date.now() + data.expires_in * 1000;
        return { access_token: spotifyTokenCacheState.cachedToken, expires_in: data.expires_in };
      })().finally(() => {
        spotifyTokenCacheState.inflightTokenPromise = null;
      });
    }

    const tokenPayload = await spotifyTokenCacheState.inflightTokenPromise;
    return NextResponse.json(tokenPayload, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err: unknown) {
    const status = (err as { status?: number; name?: string })?.name === 'TimeoutError'
      ? 504
      : (err as { status?: number })?.status || 500;
    const message = status === 429
      ? 'Upstream rate limit exceeded'
      : status === 504
        ? 'Upstream request timed out'
        : status === 502
          ? 'Upstream authentication failed'
          : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
  }
}
