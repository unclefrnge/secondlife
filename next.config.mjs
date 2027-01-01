import publicFeatures from './content/public-features.json' with { type: 'json' };

const reportPolicy = [
  "default-src 'self'", "base-uri 'self'", "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.youtube.com https://widget.mixcloud.com https://w.soundcloud.com https://s.ytimg.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'", "font-src 'self' data:",
  "img-src 'self' data: blob: https://*.ytimg.com https://*.bcbits.com https://*.sndcdn.com https://*.spotifycdn.com https://*.scdn.co https://*.mzstatic.com https://thumbnailer.mixcloud.com",
  "media-src 'self' blob: https://*.bcbits.com https://pub-253937541e654a4584ad79958b1ed95e.r2.dev",
  "connect-src 'self' https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com",
  "frame-src 'self' https://*.youtube.com https://www.youtube-nocookie.com https://*.bandcamp.com https://bandcamp.com https://player-widget.mixcloud.com https://w.soundcloud.com https://www.mixcloud.com https://embed.music.apple.com https://music.apple.com https://untitled.stream https://challenges.cloudflare.com",
  "form-action 'self' https://formsubmit.co", "report-uri /api/csp-report"
].join('; ');

// Sandboxed game documents have an opaque origin, so their asset host must be explicit.
const arcadeHosts = ['https://frn.ge', 'https://www.frn.ge', 'http://localhost:*', 'http://127.0.0.1:*',
  ...[process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL].filter(host => host && /^[a-z0-9.-]+$/i.test(host)).map(host => 'https://' + host)
].join(' ');
const arcadeReportPolicy = [
  "default-src 'none'", "base-uri 'none'", "object-src 'none'",
  "script-src 'unsafe-inline' " + arcadeHosts,
  "style-src 'unsafe-inline' " + arcadeHosts,
  "img-src data: " + arcadeHosts, 'font-src ' + arcadeHosts, 'connect-src ' + arcadeHosts,
  "report-uri /api/csp-report"
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
      ] },
      { source: '/:path((?!_next/|api/|.*\\.[^/]+$).*)', headers: [
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
        { key: 'Content-Security-Policy-Report-Only', value: reportPolicy }
      ] },
      { source: '/arcade/a-dark-room/:page(source|browserWarning).html', headers: [
        { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'" }
      ] },
      { source: '/arcade/:game/index.html', headers: [
        { key: 'Content-Security-Policy-Report-Only', value: arcadeReportPolicy },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads; base-uri 'none'; object-src 'none'" }
      ] },
      { source: '/documents/records/:path*', headers: [
        { key: 'Content-Security-Policy', value: "default-src 'none'; frame-ancestors 'self'; base-uri 'none'; object-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: https://*.mzstatic.com https://coverartarchive.org https://i.scdn.co https://archive.org https://*.archive.org; sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals" },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'Referrer-Policy', value: 'no-referrer' }
      ] },
      ...['/fonts/:path*', '/arcade/:game/audio/:path*'].map(source => ({ source, headers: [
        { key: 'Access-Control-Allow-Origin', value: '*' }
      ] }))
    ];
  },
  async redirects() {
    return [
      ...(!publicFeatures.games ? ['/games/:path*', '/arcade/:path*', '/chamber-text-quest'].map(source => ({ source, destination: '/', permanent: false })) : []),
      {
      source: '/work/releases-radio/own-releases/:folder(remixes|features|compilations)',
      destination: '/work/releases-radio/:folder',
      permanent: true
    }];
  }
};

export default nextConfig;
