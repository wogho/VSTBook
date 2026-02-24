import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  transpilePackages: ["@muing/ui", "@muing/auth"],
};

export default nextConfig;
