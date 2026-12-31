import type { NextConfig } from "next";

// Addresses from the old site, so bookmarks and search results still work.
const oldPages = {
  "/index.html": "/",
  "/services/default.html": "/coverage",
  "/testimonials/default.html": "/reviews",
  "/meet_the_team/default.html": "/about",
  "/contact/default.html": "/contact",
  "/privacy/default.html": "/privacy",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  redirects() {
    return Object.entries(oldPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
