import { Layers, Ruler } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useTerm } from '@/i18n/terms';
import { formatPrice, formatSize, productImage, type Product } from '@/lib/site';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function StockLabel({ stock, className }: { stock: number; className?: string }) {
  const t = useTranslations('product');
  const low = stock < 50;
  return (
    <p className={cn('flex items-center gap-2 font-medium', low ? 'text-warning' : 'text-success', className)}>
      <span aria-hidden="true" className="size-2 rounded-full bg-current" />
      {t(low ? 'lowStock' : 'inStock', { stock })}
    </p>
  );
}

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const t = useTranslations('product');
  const term = useTerm();
  const size = formatSize(p.size);
  return (
    <Card className="group gap-0 py-0 transition-shadow hover:shadow-[0_10px_30px_-12px_rgb(28_25_23/0.25)] hover:ring-foreground/20 rounded-t-none">
      <Link href={`/tile/${p.slug}/`} className="flex h-full flex-col outline-none" aria-label={t('title', { manufacturer: p.manufacturer, name: p.name, size })}>
        <div className="relative aspect-square overflow-hidden">
          {/* contain: 60×120 / 80×160 tiles are not square — show the whole tile */}
          <Image
            {...productImage(p)}
            placeholder="blur"
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
            alt={t('imageAlt', { name: p.name, size })}
            loading={priority ? 'eager' : 'lazy'}
            className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <Badge className="absolute top-2 left-2 h-auto rounded-md bg-sale px-2 py-1 text-xs font-bold text-white sm:top-3 sm:left-3 sm:text-sm">
            −{p.discount}%
          </Badge>
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <p className="mb-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
            {p.manufacturer} · {term(p.country)}
          </p>
          <h3 className="text-sm font-semibold tracking-wide sm:text-base">{p.name}</h3>
          <ul className="mt-2 mb-3 flex flex-wrap gap-x-3.5 gap-y-1 text-[11px] font-semibold text-foreground sm:mb-4 sm:text-[13px]">
            <li className="inline-flex items-center gap-1.5">
              <Ruler className="size-3.5 text-muted-foreground" aria-hidden="true" /> {t('cm', { size })}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Layers className="size-3.5 text-muted-foreground" aria-hidden="true" /> {term(p.finish)}
            </li>
          </ul>

          <div className="mt-auto border-t pt-3">
            <p className="flex flex-wrap items-baseline gap-x-2.5">
              <span className="text-base font-bold whitespace-nowrap text-sale sm:text-xl">
                {formatPrice(p.price)} <small className="text-xs font-medium">{t('perM2')}</small>
              </span>
              <s className="text-[11px] whitespace-nowrap text-muted-foreground sm:text-[13px]">
                {formatPrice(p.oldPrice)}
              </s>
            </p>
            <StockLabel stock={p.stock} className="mt-2 text-[11px] sm:text-[13px]" />
          </div>
        </div>
      </Link>
    </Card>
  );
}
