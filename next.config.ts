import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // "Write With Us" is now labeled Arranging (Dec 28, 2026). The page keeps
  // its /write-with-us URL so legacy links and anchors keep working;
  // /arranging is the clean alias.
  async redirects() {
    return [
      {
        source: "/arranging",
        destination: "/write-with-us",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
