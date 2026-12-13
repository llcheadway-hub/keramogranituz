import { defineRouting } from 'next-intl/routing';

/**
 * Static export: no proxy/middleware, so every page lives under its locale prefix (/ru/…, /uz/…).
 * The bare root and old unprefixed links are redirected to /ru/ by public/_redirects (Cloudflare Pages).
 */
export const routing = defineRouting({
  locales: ['ru', 'uz'],
  defaultLocale: 'ru',
  localePrefix: 'always',
  // The cookie is only read by the middleware, which a static export does not have
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];

/** OpenGraph locale per site locale */
export const OG_LOCALE: Record<Locale, string> = { ru: 'ru_RU', uz: 'uz_UZ' };
