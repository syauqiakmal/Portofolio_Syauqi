import type { NextConfig } from "next";

// DEPLOY_TARGET=github-pages builds a plain static site that can live in a sub-folder (https://<user>.github.io/<repo>/).
// Every other build (local, Netlify, Vercel) is unchanged.
const pages = process.env.DEPLOY_TARGET === "github-pages";
const base = pages ? "/Portofolio_Syauqi" : "";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.100.43", // IP device lain
    "localhost",      // default local
  ],
  env: { NEXT_PUBLIC_BASE_PATH: base },
  // its own build folder, so building for GitHub Pages never touches a running `npm run dev`
  ...(pages ? { output: "export", distDir: ".next-pages", basePath: base, trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
