import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  experimental: {
    optimizePackageImports: ["lucide-react", "@react-three/drei"],
  },
  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;
