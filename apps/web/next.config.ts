import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingIncludes: {
    "/*": ["./prisma/**/*"],
  },
  transpilePackages: [
    "@t3-oss/env-nextjs",
    "@t3-oss/env-core",
  ],
};

export default nextConfig;
