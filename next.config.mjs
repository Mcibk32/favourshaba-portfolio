/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standard Next.js server build: required for the /api/contact route. Runs on Railway with `next start`.
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    // One canonical host: send the bare domain to www so Google never sees duplicate versions.
    return [{ source: '/:path*', has: [{ type: 'host', value: 'favourshaba.dev' }], destination: 'https://www.favourshaba.dev/:path*', permanent: true }];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }, {
      source: '/images/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    }];
  },
};
export default nextConfig;
