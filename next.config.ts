// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ["content.app-sources.com"],
    unoptimized: true, // For external images
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

module.exports = nextConfig;
