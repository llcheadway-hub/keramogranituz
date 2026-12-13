import { useTranslations } from 'next-intl';

/*
 * products.json stores design, finish and country in Russian; those values are also the filter values in the URL.
 * They are translated for display through the "terms" messages; an unknown value is shown as is.
 * For generateMetadata and JSON-LD use getTerm from ./terms-server.
 */

/** For components (server or client): const term = useTerm(); term(p.design) */
export function useTerm() {
  const t = useTranslations('terms');
  return (value: string) => (t.has(value as never) ? t(value as never) : value);
}
