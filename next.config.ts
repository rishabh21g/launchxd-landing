import type { NextConfig } from "next";
import { RELEASED } from "./src/lib/release";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  output: "standalone",
  // no other site may show these in a frame, where a press could be tricked out of somebody, or learn a sign-in link from them
  headers: async () =>
    ["/sign-in/:path*", "/device", "/account"].map((source) => ({
      source,
      headers: [
        { key: "content-security-policy", value: "frame-ancestors 'none'" },
        { key: "x-frame-options", value: "DENY" },
        { key: "referrer-policy", value: "same-origin" },
        { key: "x-robots-tag", value: "noindex" },
      ],
    })),
  // these had pages while they were free to try. They are back when LaunchXd Pro is out
  redirects: async () =>
    RELEASED
      ? []
      : [
          { source: "/features/what-to-post", destination: "/features", permanent: false },
          { source: "/guides/competitor-content-research", destination: "/guides", permanent: false },
        ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
