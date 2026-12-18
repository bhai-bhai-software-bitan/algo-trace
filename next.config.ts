import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: "security",
  },
  allowedDevOrigins: ["127.0.0.1"],
  // This create-next-app version compiles Tailwind through the Turbopack CSS loader.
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
