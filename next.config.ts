import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // The whole stylesheet is 8.6 KB gzipped (7.7 KB brotli; 37.5 KB raw, measured on out/index.html),
  // so it travels with the HTML and saves a render-blocking round trip. The RSC payload repeats it.
  experimental: { inlineCss: true },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') || '',
}

export default nextConfig
