import rawProducts from '@/data/products.json';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Public origin + base path, no trailing slash. Change when a custom domain is connected. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://llcheadway-hub.github.io${BASE_PATH}`
).replace(/\/$/, '');

export const SITE = {
  name: 'Распродажа керамогранита',
  shortName: 'Керамогранит',
  description:
    'Распродажа складских остатков керамогранита Italon, Kerranova, Zerde, Steppe со скидкой до 65%. Форматы 30×60, 60×60, 60×120, 45×90, 80×160. Цены в сумах за м².',
  locale: 'ru_RU',
  currency: 'UZS',
  /** Fill in to show contact buttons and enrich Organization schema. Empty = hidden. */
  contacts: {
    phone: '', // e.g. '+998901234567'
    telegram: '', // e.g. 'https://t.me/username'
    address: '', // e.g. 'г. Ташкент, ул. ...'
  },
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  manufacturer: string;
  country: string;
  size: string;
  design: string;
  finish: string;
  stock: number;
  price: number;
  oldPrice: number;
  discount: number;
  driveId: string;
};

export const products = rawProducts as Product[];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Absolute URL for a site path, e.g. abs('/tile/x/') */
export const abs = (path = '/') => `${SITE_URL}${path}`;

/** Path to a file in /public that respects basePath */
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const imageUrl = (p: Product, width = 1200) =>
  `https://drive.google.com/thumbnail?id=${p.driveId}&sz=w${width}`;

export const formatSize = (size: string) => size.replace('x', '×');

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('ru-RU').format(n).replace(/ /g, ' ');

export const productTitle = (p: Product) =>
  `Керамогранит ${p.manufacturer} ${p.name} ${formatSize(p.size)} см`;

export const FILTERS = {
  brand: { label: 'Бренд', values: ['Zerde', 'Steppe', 'Italon', 'Kerranova'] },
  size: { label: 'Размер', values: ['30x60', '60x60', '45x90', '60x120', '80x160'] },
  design: { label: 'Дизайн', values: ['Мрамор', 'Натуральный камень', 'Бетон'] },
} as const;

export type FilterKey = keyof typeof FILTERS;

export const maxDiscount = Math.max(...products.map((p) => p.discount));
export const minPrice = Math.min(...products.map((p) => p.price));
