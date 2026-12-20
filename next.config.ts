import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // The whole stylesheet is 6 KB compressed, so it travels with the HTML and saves a round trip.
  experimental: { inlineCss: true },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') || '',
}

export default nextConfig
