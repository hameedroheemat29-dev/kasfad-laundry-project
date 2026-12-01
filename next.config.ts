import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` emits plain HTML/CSS/JS into ./out
  output: "export",
  trailingSlash: true,
  // Static export can't run the image optimiser at request time
  images: { unoptimized: true },
  // Allows the sandbox preview proxy (and common tunnels) to load dev assets.
  allowedDevOrigins: ["*.e2b.app", "*.arena.ai", "localhost", "127.0.0.1"],
};

export default nextConfig;
