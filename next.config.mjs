/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  devIndicators: false,
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    // one address only: www goes to avantiq.ai
    return [{ source: '/:path*', has: [{ type: 'host', value: 'www.avantiq.ai' }], destination: 'https://avantiq.ai/:path*', permanent: true }];
  },
  async headers() {
    return [
      { source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
      { source: '/clients/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};
