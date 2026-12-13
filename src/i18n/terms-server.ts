import { getTranslations } from 'next-intl/server';
import type { Locale } from './routing';

/** Translates a product value (design, finish, country) in async server code — see ./terms */
export async function getTerm(locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'terms' });
  return (value: string) => (t.has(value as never) ? t(value as never) : value);
}
