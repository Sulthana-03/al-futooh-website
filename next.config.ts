import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false, // do not generate AGENTS.md

  // Pictures: send the smallest format the browser understands, and keep each resized copy for 31 days.
  images: { formats: ['image/avif', 'image/webp'], minimumCacheTTL: 2678400 },

  // Addresses from the earlier HTML version keep working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: false },
      { source: '/:brand(castrol|varta|nova|firestone).html', destination: '/products/:brand', permanent: false },
      { source: '/:page(about|products|subsidiaries|news|partners|contact).html', destination: '/:page', permanent: false },
      // the Arabic pages were removed: old links go to the English page
      { source: '/ar', destination: '/', permanent: false },
      { source: '/ar/:path*', destination: '/:path*', permanent: false },
    ];
  },
};

export default nextConfig;
