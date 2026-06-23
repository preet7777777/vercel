import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Allow loading images from the public directory without strict dimension checks */
  images: {
    unoptimized: false,
  },
};

export default nextConfig;
