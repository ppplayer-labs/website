import { NextResponse } from 'next/server';
import { resolveClientIp, youtubeSearchLimiter } from '@/lib/api-guard';

export async function GET(request: Request) {
  const clientIp = resolveClientIp(request.headers);
  const rate = youtubeSearchLimiter.consume(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds), 'Cache-Control': 'no-store' } },
    );
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Server misconfiguration: missing YouTube credentials' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const rawQ = searchParams.get('q');
  const q = typeof rawQ === 'string' ? rawQ.trim() : '';
  const regionCode = searchParams.get('regionCode')?.trim();

  if (!q) {
    return NextResponse.json({ error: 'Missing or invalid query parameter "q"' }, { status: 400 });
  }

  if (q.length > 200) {
    return NextResponse.json({ error: 'Query parameter "q" is too long' }, { status: 400 });
  }

  if (regionCode && !/^[A-Za-z]{2}$/.test(regionCode)) {
    return NextResponse.json({ error: 'Invalid regionCode' }, { status: 400 });
  }

  try {
    const youtubeUrl = new URL('https://www.googleapis.com/youtube/v3/search');
    youtubeUrl.searchParams.append('q', q);
    youtubeUrl.searchParams.append('key', apiKey);
    youtubeUrl.searchParams.append('part', 'snippet');
    youtubeUrl.searchParams.append('fields', 'items(id(videoId),snippet(title))');
    youtubeUrl.searchParams.append('maxResults', '15');
    youtubeUrl.searchParams.append('type', 'video');
    youtubeUrl.searchParams.append('videoEmbeddable', 'true');
    youtubeUrl.searchParams.append('videoSyndicated', 'true');
    if (regionCode) {
      youtubeUrl.searchParams.append('regionCode', regionCode.toUpperCase());
    }

    const response = await fetch(youtubeUrl.toString(), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const status = response.status === 429 ? 429 : 502;
      return NextResponse.json(
        { error: status === 429 ? 'Upstream rate limit exceeded' : 'Upstream search unavailable' },
        { status, headers: { 'Cache-Control': 'no-store' } },
      );
    }

    const data = (await response.json()) as { items?: Array<{ id?: { videoId?: string }; snippet?: { title?: string } }> };
    const items = Array.isArray(data.items) ? data.items : [];
    const barWords = ['full album', 'album playlist', 'complete album'];

    // Filter and sanitize, returning exactly what the Flutter client expects: just a list of IDs
    const filteredIds = items
      .filter((item) => {
        const title = (item.snippet?.title || '').toLowerCase();
        return !barWords.some((w) => title.includes(w));
      })
      .map((item) => item.id?.videoId)
      .filter((id): id is string => typeof id === 'string' && id.length === 11);

    return NextResponse.json({ ids: filteredIds });
  } catch (err: unknown) {
    const isTimeout = (err as { name?: string })?.name === 'TimeoutError';
    return NextResponse.json(
      { error: isTimeout ? 'Upstream request timed out' : 'Internal Server Error' },
      { status: isTimeout ? 504 : 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
