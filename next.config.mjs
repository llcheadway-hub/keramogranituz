/**
 * Static export for GitHub Pages.
 * The production site lives under /keramogranituz on llcheadway-hub.github.io;
 * in `bun run dev` there is no prefix, so the site opens at http://localhost:3000/.
 * With a custom domain: set NEXT_PUBLIC_BASE_PATH="" and NEXT_PUBLIC_SITE_URL to the domain.
 */
const isDev = process.env.NODE_ENV === 'development';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (isDev ? '' : '/keramogranituz');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
