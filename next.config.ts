import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false, // do not generate AGENTS.md

  // Plain files for Firebase Hosting: "npm run build" writes the whole website to out/.
  output: 'export',
  // there is no image server, so pictures are sent as they are in public/images
  images: { unoptimized: true },
  // redirects for old addresses are in firebase.json
};

export default nextConfig;
