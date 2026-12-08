/**
 * Static export. Works on two hosts:
 * - Cloudflare Pages (CF_PAGES=1 is set by its build): site at the domain root.
 *   Set NEXT_PUBLIC_SITE_URL in the Pages project to the production address (https://<project>.pages.dev
 *   or a custom domain); without it, preview builds use their own deployment URL.
 * - GitHub Pages: site under /keramogranituz on llcheadway-hub.github.io.
 * In `bun run dev` there is no prefix, so the site opens at http://localhost:3000/.
 */
import { IMAGE_WIDTHS } from './src/lib/image-widths.mjs';

const isDev = process.env.NODE_ENV === 'development';
const onCloudflare = Boolean(process.env.CF_PAGES);
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (isDev || onCloudflare ? '' : '/keramogranituz');
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (onCloudflare ? process.env.CF_PAGES_URL : `https://llcheadway-hub.github.io${basePath}`);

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
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
};

export default nextConfig;
