/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // static export -> `out/` for Cloudflare Pages
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
