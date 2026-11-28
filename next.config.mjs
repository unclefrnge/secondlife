const reportPolicy = [
  "default-src 'self'", "base-uri 'self'", "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.youtube.com https://s.ytimg.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'", "font-src 'self' data:",
  "img-src 'self' data: blob: https://*.ytimg.com https://*.bcbits.com https://*.mzstatic.com https://thumbnailer.mixcloud.com",
  "media-src 'self' blob: https://pub-253937541e654a4584ad79958b1ed95e.r2.dev",
  "connect-src 'self' https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com",
  "frame-src 'self' https://*.youtube.com https://www.youtube-nocookie.com https://*.bandcamp.com https://bandcamp.com https://player-widget.mixcloud.com https://www.mixcloud.com https://embed.music.apple.com https://music.apple.com https://untitled.stream https://challenges.cloudflare.com",
  "form-action 'self' https://formsubmit.co", "report-uri /api/csp-report"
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
    ];
  }
};

export default nextConfig;
