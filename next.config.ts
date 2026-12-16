import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Müşteri taslakları: /taslak/<slug> → public/taslak/<slug>/index.html (arama motorlarına kapalı)
  async rewrites() {
    return [{ source: "/taslak/:slug", destination: "/taslak/:slug/index.html" }];
  },
  async headers() {
    return [{ source: "/taslak/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
