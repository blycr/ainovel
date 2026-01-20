import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'export',
  // GitHub Pages basePath (must match repository name)
  basePath: '/ainovel',
  env: {
    NEXT_PUBLIC_BASE_PATH: '/ainovel',
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
