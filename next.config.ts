import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingIncludes: { "/*": ["./src/locales/**/*.json"] },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
