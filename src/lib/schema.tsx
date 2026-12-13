import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getTerm } from '@/i18n/terms-server';
import { SITE, SITE_URL, abs, formatSize, imageUrl, localeUrl, maxDiscount, products, type Product } from './site';

const ORG_ID = `${SITE_URL}/#organization`;
/** One WebSite node per language version */
const siteId = (locale: Locale) => `${localeUrl(locale)}#website`;

export async function siteSchema(locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'site' });
  const { phone, telegram, address } = SITE.contacts;
  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: t('name'),
    url: localeUrl(locale),
    logo: abs('/logo.png'),
  };
  if (phone) org.telephone = phone;
  if (telegram) org.sameAs = [telegram];
  if (address) org.address = { '@type': 'PostalAddress', streetAddress: address, addressCountry: 'UZ' };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': siteId(locale),
        url: localeUrl(locale),
        name: t('name'),
        description: t('description', { max: maxDiscount }),
        inLanguage: locale,
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export async function catalogSchema(locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'site' });
  const tp = await getTranslations({ locale, namespace: 'product' });
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${localeUrl(locale)}#catalog`,
    url: localeUrl(locale),
    name: t('name'),
    description: t('description', { max: maxDiscount }),
    inLanguage: locale,
    isPartOf: { '@id': siteId(locale) },
    primaryImageOfPage: abs('/banner.webp'),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: localeUrl(locale, `/tile/${p.slug}/`),
        name: tp('title', { manufacturer: p.manufacturer, name: p.name, size: formatSize(p.size) }),
      })),
    },
  };
}

export async function productSchema(p: Product, locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'product' });
  const catalog = (await getTranslations({ locale, namespace: 'layout' }))('catalog');
  const term = await getTerm(locale);
  const size = formatSize(p.size);
  const url = localeUrl(locale, `/tile/${p.slug}/`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: t('title', { manufacturer: p.manufacturer, name: p.name, size }),
        sku: p.slug.toUpperCase(),
        mpn: p.name,
        url,
        image: [imageUrl(p)],
        description: t('schemaDescription', {
          name: p.name,
          manufacturer: p.manufacturer,
          country: term(p.country),
          size,
          finish: term(p.finish).toLowerCase(),
          design: term(p.design),
          discount: p.discount,
          stock: p.stock,
        }),
        inLanguage: locale,
        brand: { '@type': 'Brand', name: p.manufacturer },
        category: t('category'),
        material: t('category'),
        countryOfOrigin: term(p.country),
        width: { '@type': 'QuantitativeValue', value: Number(p.size.split('x')[0]), unitCode: 'CMT' },
        depth: { '@type': 'QuantitativeValue', value: Number(p.size.split('x')[1]), unitCode: 'CMT' },
        additionalProperty: [
          { '@type': 'PropertyValue', name: t('format'), value: t('cm', { size }) },
          { '@type': 'PropertyValue', name: t('finish'), value: term(p.finish) },
          { '@type': 'PropertyValue', name: t('design'), value: term(p.design) },
        ],
        offers: {
          '@type': 'Offer',
          url,
          price: p.price,
          priceCurrency: SITE.currency,
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          inventoryLevel: { '@type': 'QuantitativeValue', value: p.stock, unitCode: 'MTK' },
          priceSpecification: [
            {
              '@type': 'UnitPriceSpecification',
              price: p.price,
              priceCurrency: SITE.currency,
              referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MTK' },
            },
            {
              '@type': 'UnitPriceSpecification',
              priceType: 'https://schema.org/StrikethroughPrice',
              price: p.oldPrice,
              priceCurrency: SITE.currency,
              referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MTK' },
            },
          ],
          seller: { '@id': ORG_ID },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: catalog, item: localeUrl(locale) },
          { '@type': 'ListItem', position: 2, name: p.name, item: url },
        ],
      },
    ],
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify + escaping "<" prevents breaking out of the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

