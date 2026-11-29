import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false, // do not generate AGENTS.md

  // English has no prefix in the address: "/about" is served by app/[lang]/about with lang = "en".
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: '/', destination: '/en' },
        { source: '/:path((?!ar$|ar/|_next/).*)', destination: '/en/:path' },
      ],
      fallback: [],
    };
  },

  // Addresses from the earlier HTML version keep working.
  async redirects() {
    return ['', '/ar'].flatMap((prefix) => [
      { source: `${prefix}/index.html`, destination: prefix || '/', permanent: false },
      { source: `${prefix}/:brand(castrol|varta|nova|firestone).html`, destination: `${prefix}/products/:brand`, permanent: false },
      { source: `${prefix}/:page(about|products|subsidiaries|news|partners|contact).html`, destination: `${prefix}/:page`, permanent: false },
    ]);
  },
};

export default nextConfig;
