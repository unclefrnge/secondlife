// Browser reports can contain a visitor's full URL. Keep only the directive name.
const directives = new Set(['script-src', 'style-src', 'script-src-elem', 'script-src-attr', 'style-src-elem', 'style-src-attr',
  'img-src', 'connect-src', 'font-src', 'frame-src', 'media-src', 'form-action', 'object-src', 'base-uri', 'worker-src']);
const lastReport = new Map<string, number>();

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/csp-report') return new Response(null, { status: 415 });
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  let length = 0;
  let text = '';
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 8192) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      text += decoder.decode(value, { stream: true });
    }
    const directive = JSON.parse(text + decoder.decode())?.['csp-report']?.['effective-directive'];
    if (directives.has(directive) && Date.now() - (lastReport.get(directive) ?? 0) > 3_600_000) {
      lastReport.set(directive, Date.now());
      console.info('Chamber CSP report', directive);
    }
  } catch { return new Response(null, { status: 400 }); }
  return new Response(null, { status: 204 });
}
