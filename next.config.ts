import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fixed at build time. Fetches that include it are not reused from an earlier deploy's cache.
  env: { BUILD_TIME: String(Date.now()) },
};

export default createMDX()(nextConfig);
