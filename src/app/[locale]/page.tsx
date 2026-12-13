import Image from 'next/image';
import { Package, Ruler, Tag } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Catalog } from '@/components/Catalog';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n/routing';
import { JsonLd, catalogSchema } from '@/lib/schema';
import { asset, formatPrice, maxDiscount, minDiscount, minPrice, products } from '@/lib/site';

const totalStock = products.reduce((n, p) => n + p.stock, 0);

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');

  const stats = [
    { icon: Tag, value: t('statDiscount', { max: maxDiscount }), text: t('statDiscountText') },
    { icon: Package, value: t('statStock', { stock: formatPrice(totalStock) }), text: t('statStockText') },
    { icon: Ruler, value: t('statCollections', { count: products.length }), text: t('statCollectionsText') },
  ];

  return (
    <main id="main">
      <section className="pt-3 sm:pt-6">
        <div className="container-page">
          <figure className="aspect-1815/867 overflow-hidden bg-muted">
            <Image
              src={asset('/banner.webp')}
              alt={t('bannerAlt', { max: maxDiscount })}
              width={1815}
              height={867}
              sizes="(max-width: 1280px) 100vw, 1280px"
              unoptimized
              preload
              fetchPriority="high"
              className="size-full object-cover"
            />
          </figure>
        </div>

        <div className="container-page grid items-end gap-8 pt-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:pt-12">
          <div>
            <p className="mb-2.5 text-xs font-semibold tracking-[0.14em] text-bronze uppercase">{t('eyebrow')}</p>
            <h1 className="font-heading text-[clamp(38px,5vw,64px)] leading-[1.02] font-semibold tracking-tight">
              {t.rich('heading', {
                max: maxDiscount,
                sale: (chunks) => <span className="text-sale">{chunks}</span>,
              })}
            </h1>
            <p className="mt-5 mb-7 max-w-[60ch] text-muted-foreground sm:text-[17px]">{t('lead', { max: maxDiscount })}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild className="h-12 rounded-full px-6 text-[15px]">
                <a href="#catalog">{t('cta')}</a>
              </Button>
              <span className="text-muted-foreground">
                {t.rich('fromPrice', {
                  price: formatPrice(minPrice),
                  strong: (chunks) => <strong className="text-xl text-foreground">{chunks}</strong>,
                })}
              </span>
            </div>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border">
            {stats.map(({ icon: Icon, value, text }) => (
              <li key={value} className="flex items-center gap-4 bg-card px-5 py-4 text-sm text-muted-foreground">
                <Icon className="size-6 text-bronze" aria-hidden="true" />
                <span>
                  <strong className="block text-lg text-foreground">{value}</strong>
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="catalog" aria-labelledby="catalog-title" className="container-page scroll-mt-20 pt-14 sm:pt-18">
        <div className="mb-7">
          <h2 id="catalog-title" className="font-heading text-[clamp(30px,3.4vw,44px)] leading-tight font-semibold">
            {t('catalogTitle')}
          </h2>
          <p className="mt-2 text-muted-foreground">{t('catalogText')}</p>
        </div>
        <Catalog products={products} />
      </section>

      <section aria-labelledby="about-title" className="container-page pt-14 sm:pt-18">
        <h2 id="about-title" className="font-heading text-[clamp(30px,3.4vw,44px)] leading-tight font-semibold">
          {t('aboutTitle')}
        </h2>
        <div className="mt-5 grid gap-8 text-muted-foreground md:grid-cols-2">
          <p>{t('about1', { min: minDiscount, max: maxDiscount })}</p>
          <p>{t('about2')}</p>
        </div>
      </section>

      <JsonLd data={await catalogSchema(locale)} />
    </main>
  );
}
