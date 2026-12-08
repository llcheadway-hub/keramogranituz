/**
 * Static export for Cloudflare Pages (site at the domain root).
 * NEXT_PUBLIC_SITE_URL is set in the Pages project to the production address; preview builds
 * fall back to their own deployment URL (CF_PAGES_URL), local builds to the production address.
 * NEXT_PUBLIC_BASE_PATH is only needed if the site is ever hosted in a subfolder.
 */
import { IMAGE_WIDTHS } from './src/lib/image-widths.mjs';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.CF_PAGES_URL ?? 'https://keramogranituz.pages.dev';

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
