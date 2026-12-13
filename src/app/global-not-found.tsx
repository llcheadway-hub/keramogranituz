import type { Metadata } from 'next';
import { Cormorant, Montserrat } from 'next/font/google';
import { asset } from '@/lib/site';
import { cn } from '@/lib/utils';
import './globals.css';

/*
 * 404 for any unknown URL (becomes out/404.html, which Cloudflare Pages serves for missing paths).
 * The locale is unknown here, so the page is bilingual. It bypasses the [locale] layout: fonts and styles are imported again.
 */

const display = Cormorant({ subsets: ['latin', 'cyrillic'], weight: ['600'], variable: '--font-display', display: 'swap' });
const sans = Montserrat({ subsets: ['latin', 'cyrillic'], weight: ['400', '600'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'Страница не найдена · Sahifa topilmadi',
  robots: { index: false },
};

const VERSIONS = [
  { locale: 'ru', title: 'Страница не найдена', text: 'Возможно, эта позиция уже распродана.', link: 'Перейти в каталог' },
  { locale: 'uz', title: 'Sahifa topilmadi', text: 'Ehtimol, bu mahsulot allaqachon sotib bo‘lingan.', link: 'Katalogga o‘tish' },
] as const;

export default function GlobalNotFound() {
  return (
    <html lang="ru" className={cn(display.variable, sans.variable)}>
      <body className="min-h-dvh text-[15px] leading-relaxed sm:text-base">
        <main id="main" className="container-page grid justify-items-center gap-14 pt-24 text-center">
          {VERSIONS.map((v) => (
            <section key={v.locale} lang={v.locale} className="grid justify-items-center gap-4">
              <h1 className="font-heading text-4xl font-semibold">{v.title}</h1>
              <p className="text-muted-foreground">{v.text}</p>
              <a
                href={asset(`/${v.locale}/`)}
                className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
              >
                {v.link}
              </a>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
