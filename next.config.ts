import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  metadataBase: new URL('https://vahidgoudini.ir'),
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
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
      {
        source: "/cases/project",
        has: [{ type: "query", key: "slug", value: "*?" }],
        headers: [
          {
            key: "Location",
            value: "/cases/:slug*",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=302, s-maxage=302",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
