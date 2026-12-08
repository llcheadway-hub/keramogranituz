/**
 * Static export for GitHub Pages.
 * The production site lives under /keramogranituz on llcheadway-hub.github.io;
 * in `bun run dev` there is no prefix, so the site opens at http://localhost:3000/.
 * With a custom domain: set NEXT_PUBLIC_BASE_PATH="" and NEXT_PUBLIC_SITE_URL to the domain.
 */
import { IMAGE_WIDTHS } from './src/lib/image-widths.mjs';

const isDev = process.env.NODE_ENV === 'development';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (isDev ? '' : '/keramogranituz');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  // No Image Optimization API in a static export: the loader picks pre-generated /tiles/*.webp widths
  images: {
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
    deviceSizes: IMAGE_WIDTHS,
    imageSizes: [],
  },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
