import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/cases/project",
        has: [{ type: "query", key: "slug", value: "(?<slug>.+)" }],
        destination: "/cases/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
          { key: "X-LiteSpeed-Cache-Control", value: "no-cache" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
          { key: "X-LiteSpeed-Cache-Control", value: "no-cache" },
        ],
      },
    ];
  },
};

export default nextConfig;
