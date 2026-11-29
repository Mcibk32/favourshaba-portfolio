/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export -> ./out, served by Cloudflare (see wrangler.jsonc). The contact API lives in ./worker.
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
};
export default nextConfig;
