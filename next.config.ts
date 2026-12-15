import type { NextConfig } from 'next';

// Legacy redirects and Research case-alias rewrites live in `public/_redirects`
// because Cloudflare Pages serves the static export (`out/`) directly.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
