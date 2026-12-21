// Resolve the artist's published stream at playback time because its CDN URL expires.
const release = 'https://frnge.bandcamp.com/track/baauer-let-me-love-u-frnge-remix';

export async function GET() {
  try {
    const page = await fetch(release, { next: { revalidate: 60 }, signal: AbortSignal.timeout(10000) });
    if (!page.ok) throw new Error('Release unavailable');
    const attribute = (await page.text()).match(/\bdata-tralbum="([^"]+)"/)?.[1];
    if (!attribute) throw new Error('Missing player metadata');
    const { trackinfo } = JSON.parse(attribute.replaceAll('&quot;', '"').replaceAll('&amp;', '&'));
    const track = trackinfo.find((item: { track_id: number }) => item.track_id === 1353308671);
    const stream = new URL(track.file['mp3-128']);
    if (stream.protocol !== 'https:' || !stream.hostname.endsWith('.bcbits.com')) throw new Error('Unknown audio host');
    return new Response(null, { status: 307, headers: { Location: stream.href, 'Cache-Control': 'no-store' } });
  } catch {
    return new Response('Recording temporarily unavailable', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
