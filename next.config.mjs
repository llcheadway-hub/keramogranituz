/**
 * Static export for Cloudflare Pages (site at the domain root).
 * NEXT_PUBLIC_SITE_URL is set in the Pages project to the production address; preview builds
 * fall back to their own deployment URL (CF_PAGES_URL), local builds to the production address.
 * NEXT_PUBLIC_BASE_PATH is only needed if the site is ever hosted in a subfolder.
 */
import createNextIntlPlugin from 'next-intl/plugin';
import { IMAGE_WIDTHS } from './src/lib/image-widths.mjs';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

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
  // Bilingual 404 for any unknown URL: the root layout sits under app/[locale]/
  experimental: { globalNotFound: true },
};

// Redirects do not work in a static export: production uses public/_redirects. This only helps `next dev`.
if (process.env.NODE_ENV === 'development') {
  nextConfig.redirects = async () => [
    { source: '/', destination: '/ru/', permanent: false },
    { source: '/tile/:slug/', destination: '/ru/tile/:slug/', permanent: true },
  ];
}

export default withNextIntl(nextConfig);
