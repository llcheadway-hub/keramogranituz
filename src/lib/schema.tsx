import {
  SITE,
  SITE_URL,
  abs,
  formatSize,
  imageUrl,
  products,
  productTitle,
  type Product,
} from './site';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export function siteSchema() {
  const { phone, telegram, address } = SITE.contacts;
  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: abs('/'),
    logo: abs('/banner.webp'),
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
        '@id': SITE_ID,
        url: abs('/'),
        name: SITE.name,
        description: SITE.description,
        inLanguage: 'ru',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export function catalogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${abs('/')}#catalog`,
    url: abs('/'),
    name: SITE.name,
    description: SITE.description,
    inLanguage: 'ru',
    isPartOf: { '@id': SITE_ID },
    primaryImageOfPage: abs('/banner.webp'),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: abs(`/tile/${p.slug}/`),
        name: productTitle(p),
      })),
    },
  };
}

export function productSchema(p: Product) {
  const url = abs(`/tile/${p.slug}/`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: productTitle(p),
        sku: p.slug.toUpperCase(),
        mpn: p.name,
        url,
        image: [imageUrl(p, 2000), imageUrl(p, 1200)],
        description: `Керамогранит ${p.name} от ${p.manufacturer} (${p.country}), формат ${formatSize(
          p.size,
        )} см, поверхность — ${p.finish.toLowerCase()}, дизайн «${p.design}». Скидка ${p.discount}%, в наличии ${p.stock} м².`,
        brand: { '@type': 'Brand', name: p.manufacturer },
        category: 'Керамогранит',
        material: 'Керамогранит',
        countryOfOrigin: p.country,
        width: { '@type': 'QuantitativeValue', value: Number(p.size.split('x')[0]), unitCode: 'CMT' },
        depth: { '@type': 'QuantitativeValue', value: Number(p.size.split('x')[1]), unitCode: 'CMT' },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Формат', value: `${formatSize(p.size)} см` },
          { '@type': 'PropertyValue', name: 'Поверхность', value: p.finish },
          { '@type': 'PropertyValue', name: 'Дизайн', value: p.design },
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
          { '@type': 'ListItem', position: 1, name: 'Каталог', item: abs('/') },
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

