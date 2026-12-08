import type { Metadata, Viewport } from 'next';
import { Cormorant, Montserrat } from 'next/font/google';
import Link from 'next/link';
import { Phone, Send } from 'lucide-react';
import { LogoMark } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { JsonLd, siteSchema } from '@/lib/schema';
import { SITE, SITE_URL, formatPhone, maxDiscount } from '@/lib/site';
import { cn } from '@/lib/utils';
import './globals.css';
import Image from 'next/image';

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

const title = `Распродажа керамогранита со скидкой до ${maxDiscount}% — складские остатки`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: title, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: SITE.name,
    title,
    description: SITE.description,
    url: './',
    images: [{ url: 'banner.webp', alt: SITE.name }],
  },
  twitter: { card: 'summary_large_image', title, description: SITE.description, images: ['banner.webp'] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#FAFAF9',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { phone, telegram } = SITE.contacts;
  return (
    <html lang="ru" className={cn(display.variable, sans.variable)}>
      {/* suppressHydrationWarning: browser extensions (Grammarly etc.) add attributes to <body> before
          React hydrates. It only silences attribute diffs on <body> itself, not on its children. */}
      <body className="min-h-dvh text-[15px] leading-relaxed sm:text-base" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Перейти к каталогу
        </a>

        <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md backdrop-saturate-150">
          <div className="container-page flex h-16 items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name} — на главную`}>
              <LogoMark />
              <span className="leading-none">
                <span className="block font-heading text-2xl font-bold">Керамогранит</span>
                <span className="mt-1 hidden text-[11px] tracking-[0.12em] text-muted-foreground uppercase sm:block">
                  склад · распродажа
                </span>
              </span>
            </Link>
            <nav aria-label="Основная навигация" className="flex items-center gap-1 sm:gap-2">
              {/* On phones: catalog link hidden, Telegram and phone as icons — otherwise the header overflows */}
              <Button asChild variant="ghost" className="hidden h-10 px-3 sm:inline-flex">
                <Link href="/#catalog">Каталог</Link>
              </Button>
              {telegram && (
                <Link href={telegram} aria-label="Написать в Telegram" className="rounded-full transition-transform duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <Image src="/tg-logo.png" alt="Telegram" width={64} height={64} className='size-9' />
                </Link>
              )}
              {phone && (
                <Button asChild className="group size-10 rounded-full sm:w-auto sm:px-4">
                  <Link href={`tel:${phone}`} aria-label={`Позвонить: ${formatPhone(phone)}`}>
                    <Phone className="sm:hidden group-hover:animate-ring motion-reduce:group-hover:animate-none" aria-hidden="true" />
                    <span className="hidden sm:flex items-center gap-2.5">
                      <Phone className="group-hover:animate-ring motion-reduce:group-hover:animate-none" aria-hidden="true" />
                      {formatPhone(phone)}
                    </span>
                  </Link>
                </Button>
              )}
            </nav>
          </div>
        </header>

        {children}

        <footer className="mt-24 border-t py-8 text-[13px] text-muted-foreground">
          <div className="container-page flex flex-wrap justify-between gap-x-6 gap-y-2">
            <p>
              © {new Date().getFullYear()} {SITE.name}. Цены указаны в сумах за м² и действуют, пока товар есть на
              складе.
            </p>
            <p>Italon · Kerranova · Zerde Tile · Steppe Ceramics</p>
          </div>
        </footer>
        <JsonLd data={siteSchema()} />
      </body>
    </html>
  );
}
