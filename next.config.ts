import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Belt and braces with the <meta robots> tag in app/layout.tsx:
  // this header also covers images and any other file in /public.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
