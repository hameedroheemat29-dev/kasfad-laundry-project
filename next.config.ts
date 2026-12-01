import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows the sandbox preview proxy (and common tunnels) to load dev assets.
  allowedDevOrigins: ["*.e2b.app", "*.arena.ai", "localhost", "127.0.0.1"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
