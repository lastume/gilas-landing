import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /**
   * The landing page is fully static: no server runtime is required, which keeps
   * hosting trivial and gives crawlers real HTML (good for SEO and LCP).
   */
  output: 'export',
  reactStrictMode: true,
  // `output: export` cannot use the on-demand image optimizer.
  images: { unoptimized: true },
  // Static hosts serve /path/ more reliably than extension-less /path.
  trailingSlash: true,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
