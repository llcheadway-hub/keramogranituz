import Link from 'next/link';
import { Layers, Ruler } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { formatPrice, formatSize, imageUrl, productTitle, type Product } from '@/lib/site';
import { cn } from '@/lib/utils';

export function StockLabel({ stock, className }: { stock: number; className?: string }) {
  const low = stock < 50;
  return (
    <p className={cn('flex items-center gap-2 font-medium', low ? 'text-warning' : 'text-success', className)}>
      <span aria-hidden="true" className="size-2 rounded-full bg-current" />
      {low ? `Осталось ${stock} м²` : `В наличии ${stock} м²`}
    </p>
  );
}

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <Card className="group gap-0 py-0 transition-shadow hover:shadow-[0_10px_30px_-12px_rgb(28_25_23/0.25)] hover:ring-foreground/20">
      <Link href={`/tile/${p.slug}/`} className="flex h-full flex-col outline-none" aria-label={productTitle(p)}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {/* contain: 60×120 / 80×160 tiles are not square — show the whole tile */}
          <img
            src={imageUrl(p, 600)}
            srcSet={`${imageUrl(p, 400)} 400w, ${imageUrl(p, 600)} 600w, ${imageUrl(p, 900)} 900w`}
            sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
            alt={`Керамогранит ${p.name} ${formatSize(p.size)}`}
            width={600}
            height={600}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <Badge className="absolute top-2 left-2 h-auto rounded-md bg-sale px-2 py-1 text-xs font-bold text-white sm:top-3 sm:left-3 sm:text-sm">
            −{p.discount}%
          </Badge>
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <p className="mb-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
            {p.manufacturer} · {p.country}
          </p>
          <h3 className="text-sm font-semibold tracking-wide sm:text-base">{p.name}</h3>
          <ul className="mt-2 mb-3 flex flex-wrap gap-x-3.5 gap-y-1 text-[11px] text-muted-foreground sm:mb-4 sm:text-[13px]">
            <li className="inline-flex items-center gap-1.5">
              <Ruler className="size-3.5" aria-hidden="true" /> {formatSize(p.size)} см
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Layers className="size-3.5" aria-hidden="true" /> {p.finish}
            </li>
          </ul>

          <div className="mt-auto border-t pt-3">
            <p className="flex flex-wrap items-baseline gap-x-2.5">
              <span className="text-base font-bold whitespace-nowrap text-sale sm:text-xl">
                {formatPrice(p.price)} <small className="text-xs font-medium">сум/м²</small>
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
