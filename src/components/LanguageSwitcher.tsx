'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const LABELS = { ru: { short: 'RU', name: 'Русский' }, uz: { short: 'UZ', name: 'O‘zbekcha' } } as const;

/** RU | UZ in the header: links to the same page in the other language */
export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('language');

  return (
    <ul aria-label={t('switch')} className={cn('flex items-center rounded-full bg-muted p-0.5 text-xs font-semibold', className)}>
      {routing.locales.map((l) => (
        <li key={l}>
          <Link
            href={pathname}
            locale={l}
            hrefLang={l}
            lang={l}
            aria-label={LABELS[l].name}
            aria-current={l === locale ? 'true' : undefined}
            className={cn(
              'grid h-8 min-w-9 place-items-center rounded-full px-2 transition-colors',
              l === locale ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {LABELS[l].short}
          </Link>
        </li>
      ))}
    </ul>
  );
}
