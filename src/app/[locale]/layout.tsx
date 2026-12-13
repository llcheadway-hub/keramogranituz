import type { Metadata, Viewport } from 'next';
import { Cormorant, Montserrat } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Phone } from 'lucide-react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { LogoMark } from '@/components/Logo';
import { TelegramLogo } from '@/components/TelegramLogo';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { OG_LOCALE, routing } from '@/i18n/routing';
import { JsonLd, siteSchema } from '@/lib/schema';
import { SITE, SITE_URL, formatPhone, languageAlternates, localeUrl, maxDiscount } from '@/lib/site';
import { cn } from '@/lib/utils';
import '../globals.css';

// Both fonts include Cyrillic (Geist from the shadcn preset does not)
const display = Cormorant({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'site' });
  const title = t('title', { max: maxDiscount });
  const description = t('description', { max: maxDiscount });
  const url = localeUrl(locale);
  return {
    metadataBase: new URL(`${SITE_URL}/`),
    title: { default: title, template: `%s | ${t('shortName')}` },
    description,
    alternates: { canonical: url, languages: languageAlternates('/') },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: t('name'),
      title,
      description,
      url,
      images: [{ url: 'banner.webp', alt: t('name') }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['banner.webp'] },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: '#FAFAF9',
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  // Static rendering: tells next-intl the locale without reading request headers
  setRequestLocale(locale);

  const t = await getTranslations('layout');
  const siteName = (await getTranslations('site'))('name');
  const { phone, telegram } = SITE.contacts;

  return (
    <html lang={locale} className={cn(display.variable, sans.variable)}>
      {/* suppressHydrationWarning: browser extensions (Grammarly etc.) add attributes to <body> before
          React hydrates. It only silences attribute diffs on <body> itself, not on its children. */}
      <body className="min-h-dvh text-[15px] leading-relaxed sm:text-base" suppressHydrationWarning>
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            {t('skipLink')}
          </a>

          <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md backdrop-saturate-150">
            <div className="container-page flex h-16 items-center justify-between gap-3">
              <Link href="/" className="flex items-center gap-3" aria-label={t('home', { name: siteName })}>
                <LogoMark />
                <span className="leading-none">
                  <span className="block font-heading text-2xl font-bold">{t('brand')}</span>
                  <span className="mt-1 hidden text-[11px] tracking-[0.12em] text-muted-foreground uppercase sm:block">
                    {t('tagline')}
                  </span>
                </span>
              </Link>
              <nav aria-label={t('nav')} className="flex items-center gap-1 sm:gap-2">
                {/* On phones: catalog link hidden, Telegram and phone as icons — otherwise the header overflows */}
                <Button asChild variant="ghost" className="hidden h-10 px-3 sm:inline-flex">
                  <Link href="/#catalog">{t('catalog')}</Link>
                </Button>
                <LanguageSwitcher className="mr-1" />
                {telegram && (
                  <a
                    href={telegram}
                    aria-label={t('telegram')}
                    className="rounded-full transition-transform duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <TelegramLogo alt="" />
                  </a>
                )}
                {phone && (
                  <Button asChild className="group size-10 rounded-full sm:w-auto sm:px-4">
                    <a href={`tel:${phone}`} aria-label={t('call', { phone: formatPhone(phone) })}>
                      <Phone className="sm:hidden group-hover:animate-ring motion-reduce:group-hover:animate-none" aria-hidden="true" />
                      <span className="hidden items-center gap-2.5 sm:flex">
                        <Phone className="group-hover:animate-ring motion-reduce:group-hover:animate-none" aria-hidden="true" />
                        {formatPhone(phone)}
                      </span>
                    </a>
                  </Button>
                )}
              </nav>
            </div>
          </header>

          {children}

          <footer className="mt-24 border-t py-8 text-[13px] text-muted-foreground">
            <div className="container-page flex flex-wrap justify-between gap-x-6 gap-y-2">
              <p>{t('footer', { year: new Date().getFullYear(), name: siteName })}</p>
              <p>Italon · Kerranova · Zerde Tile · Steppe Ceramics</p>
            </div>
          </footer>
          <JsonLd data={await siteSchema(locale)} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
