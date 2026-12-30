import type { NextConfig } from "next";
import { RELEASED } from "./src/lib/release";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
