import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Keep the preview clean — hide the floating Next.js dev-tools indicator.
  devIndicators: false,
};

export default nextConfig;
