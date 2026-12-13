import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, Phone } from 'lucide-react';
import { ProductCard, StockLabel } from '@/components/ProductCard';
import { TelegramLogo } from '@/components/TelegramLogo';
import { Zoomable } from '@/components/Zoomable';
import { Badge } from '@/components/ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Link } from '@/i18n/navigation';
import { OG_LOCALE, routing, type Locale } from '@/i18n/routing';
import { getTerm } from '@/i18n/terms-server';
import { JsonLd, productSchema } from '@/lib/schema';
import {
  SITE,
  formatPrice,
  formatSize,
  getProduct,
  imageFile,
  imageUrl,
  languageAlternates,
  localeUrl,
  productImage,
  products,
} from '@/lib/site';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const t = await getTranslations({ locale, namespace: 'product' });
  const term = await getTerm(locale);
  const size = formatSize(p.size);
  const title = t('metaTitle', { name: p.name, size, price: formatPrice(p.price), discount: p.discount });
  const description = t('metaDescription', {
    manufacturer: p.manufacturer,
    name: p.name,
    size,
    finish: term(p.finish).toLowerCase(),
    design: term(p.design),
    price: formatPrice(p.price),
    oldPrice: formatPrice(p.oldPrice),
    stock: p.stock,
  });
  const path = `/tile/${p.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: localeUrl(locale, path), languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      title,
      description,
      url: localeUrl(locale, path),
      siteName: (await getTranslations({ locale, namespace: 'site' }))('name'),
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [{ ...imageFile(p), alt: t('title', { manufacturer: p.manufacturer, name: p.name, size }) }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [imageUrl(p)] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = getProduct(slug);
  if (!p) notFound();
  const t = await getTranslations('product');
  const catalog = (await getTranslations('layout'))('catalog');
  const term = await getTerm(locale);
  const size = formatSize(p.size);
  const title = t('title', { manufacturer: p.manufacturer, name: p.name, size });

  const similar = products
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({
      x,
      score: (x.design === p.design ? 2 : 0) + (x.size === p.size ? 1 : 0) + (x.brand === p.brand ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.x.stock - a.x.stock)
    .slice(0, 4)
    .map(({ x }) => x);

  const specs: [string, string][] = [
    [t('manufacturer'), `${p.manufacturer} (${term(p.country)})`],
    [t('collection'), p.name],
    [t('format'), t('cm', { size })],
    [t('finish'), term(p.finish)],
    [t('design'), term(p.design)],
    [t('stock'), t('stockValue', { stock: p.stock })],
  ];
  const { phone, telegram } = SITE.contacts;

  return (
    <main id="main" className="container-page pt-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">{catalog}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{p.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid items-start gap-6 md:grid-cols-[1.1fr_1fr] lg:gap-14">
        <Zoomable image={productImage(p)} alt={title} />

        <div>
          <p className="mb-2.5 text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
            {p.manufacturer} · {term(p.country)}
          </p>
          <h1 className="font-heading text-[clamp(32px,3.6vw,48px)] leading-[1.1] font-semibold">{title}</h1>

          <div className="mt-7 rounded-xl bg-sale-soft p-6">
            <Badge className="mb-3 h-auto rounded-md bg-sale px-2.5 py-1 text-sm font-bold text-white">
              −{p.discount}%
            </Badge>
            <p className="flex flex-wrap items-baseline gap-x-3">
              <span className="text-[28px] font-bold whitespace-nowrap text-sale sm:text-[34px]">
                {formatPrice(p.price)} <small className="text-[15px] font-medium">{t('perM2')}</small>
              </span>
              <s className="whitespace-nowrap text-muted-foreground">{t('sum', { price: formatPrice(p.oldPrice) })}</s>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {t('saving', { amount: formatPrice(p.oldPrice - p.price) })}
            </p>
          </div>

          <StockLabel stock={p.stock} className="mt-4 text-[15px]" />

          {(phone || telegram) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {phone && (
                <Button asChild className="group h-12 gap-2.5 rounded-full px-6">
                  <a href={`tel:${phone}`}>
                    <Phone className="group-hover:animate-ring motion-reduce:group-hover:animate-none" aria-hidden="true" />
                    {t('call')}
                  </a>
                </Button>
              )}
              {telegram && (
                <Button asChild variant="outline" className="group h-12 gap-2.5 rounded-full px-6">
                  <a href={telegram}>
                    {t.rich('telegram', {
                      logo: () => (
                        <TelegramLogo className="size-7 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0" />
                      ),
                    })}
                  </a>
                </Button>
              )}
            </div>
          )}

          <h2 className="mt-9 mb-2 text-lg font-semibold">{t('specs')}</h2>
          <dl>
            {specs.map(([k, v]) => (
              <div key={k}>
                <div className="grid grid-cols-2 gap-4 py-3 text-[15px] sm:grid-cols-[180px_1fr]">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
                <Separator />
              </div>
            ))}
          </dl>

          <Button asChild variant="ghost" className="mt-4 h-11 px-0 text-muted-foreground hover:bg-transparent">
            <Link href="/#catalog">
              <ArrowLeft /> {t('back')}
            </Link>
          </Button>
        </div>
      </div>

      <section aria-labelledby="similar-title" className="pt-14 sm:pt-18">
        <h2 id="similar-title" className="mb-6 font-heading text-[clamp(30px,3.4vw,44px)] leading-tight font-semibold">
          {t('similar')}
        </h2>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {similar.map((x) => (
            <ProductCard key={x.slug} p={x} />
          ))}
        </div>
      </section>

      <JsonLd data={await productSchema(p, locale)} />
    </main>
  );
}
