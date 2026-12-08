'use client';

import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Toggle } from '@/components/ui/toggle';
import { FILTERS, formatSize, type FilterKey, type Product } from '@/lib/site';
import { ProductCard } from './ProductCard';

type Selected = Record<FilterKey, string[]>;
type Sort = 'stock' | 'discount' | 'price-asc' | 'price-desc';

const EMPTY: Selected = { brand: [], size: [], design: [] };
const KEYS = Object.keys(FILTERS) as FilterKey[];

const SORTS: { value: Sort; label: string }[] = [
  { value: 'stock', label: 'По наличию' },
  { value: 'discount', label: 'По скидке' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
];

const matches = (p: Product, sel: Selected, skip?: FilterKey) =>
  KEYS.every((k) => k === skip || sel[k].length === 0 || sel[k].includes(p[k]));

const plural = (n: number) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'позиция';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'позиции';
  return 'позиций';
};

const label = (k: FilterKey, v: string) => (k === 'size' ? formatSize(v) : v);

export function Catalog({ products }: { products: Product[] }) {
  const [sel, setSel] = useState<Selected>(EMPTY);
  const [sort, setSort] = useState<Sort>('stock');

  // Restore filters from the URL (?brand=Italon&size=60x120) so filtered views are shareable
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const next = { ...EMPTY };
    KEYS.forEach((k) => {
      const v = q.get(k);
      if (v) next[k] = v.split(',').filter((x) => (FILTERS[k].values as readonly string[]).includes(x));
    });
    const s = q.get('sort') as Sort | null;
    if (s && SORTS.some((o) => o.value === s)) setSort(s);
    setSel(next);
  }, []);

  useEffect(() => {
    const q = new URLSearchParams();
    KEYS.forEach((k) => sel[k].length && q.set(k, sel[k].join(',')));
    if (sort !== 'stock') q.set('sort', sort);
    const qs = q.toString();
    const { pathname, hash } = window.location;
    window.history.replaceState(null, '', qs ? `?${qs}${hash}` : pathname + hash);
  }, [sel, sort]);

  const visible = useMemo(() => {
    const by: Record<Sort, (a: Product, b: Product) => number> = {
      stock: (a, b) => b.stock - a.stock,
      discount: (a, b) => b.discount - a.discount || a.price - b.price,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
    };
    return products.filter((p) => matches(p, sel)).sort(by[sort]);
  }, [products, sel, sort]);

  const toggle = (k: FilterKey, v: string) =>
    setSel((s) => ({ ...s, [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v] }));
  const reset = () => setSel(EMPTY);
  const activeCount = KEYS.reduce((n, k) => n + sel[k].length, 0);

  const filterGroups = (
    <div className="grid gap-6">
      {KEYS.map((k) => (
        <fieldset key={k}>
          <legend className="mb-3 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            {FILTERS[k].label}
          </legend>
          <div className="flex flex-wrap gap-2">
            {FILTERS[k].values.map((v) => {
              const count = products.filter((p) => p[k] === v && matches(p, sel, k)).length;
              const on = sel[k].includes(v);
              return (
                <Toggle
                  key={v}
                  variant="outline"
                  pressed={on}
                  onPressedChange={() => toggle(k, v)}
                  disabled={!on && count === 0}
                  className="h-10 rounded-full border-input bg-card px-3.5 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground hover:border-primary hover:bg-card data-[state=on]:hover:bg-primary/90"
                >
                  {label(k, v)}
                  <span className="text-xs opacity-60">{count}</span>
                </Toggle>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="h-11 rounded-full px-4 lg:hidden">
              <SlidersHorizontal /> Фильтры
              {activeCount > 0 && <Badge className="rounded-full">{activeCount}</Badge>}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[88vw] max-w-sm gap-0">
            <SheetHeader>
              <SheetTitle>Фильтры</SheetTitle>
              <SheetDescription>
                {visible.length} {plural(visible.length)}
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto px-4 pb-4">{filterGroups}</div>
            {activeCount > 0 && (
              <SheetFooter>
                <Button variant="outline" className="h-11" onClick={reset}>
                  Сбросить фильтры
                </Button>
              </SheetFooter>
            )}
          </SheetContent>
        </Sheet>

        <p className="mr-auto text-sm text-muted-foreground" aria-live="polite">
          {visible.length} {plural(visible.length)}
        </p>

        <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
          <SelectTrigger className="h-11! min-w-44 rounded-full bg-card px-4" aria-label="Сортировка">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {SORTS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside aria-label="Фильтры каталога" className="sticky top-24 hidden lg:block">
          {filterGroups}
          {activeCount > 0 && (
            <Button variant="ghost" className="mt-4 h-10 px-0 text-muted-foreground hover:bg-transparent" onClick={reset}>
              <X /> Сбросить фильтры
            </Button>
          )}
        </aside>

        <div className="min-w-0">
          {activeCount > 0 && (
            <ul className="mb-5 flex flex-wrap gap-2" aria-label="Выбранные фильтры">
              {KEYS.flatMap((k) =>
                sel[k].map((v) => (
                  <li key={k + v}>
                    <Badge asChild variant="secondary" className="h-8 cursor-pointer rounded-full px-3 text-[13px]">
                      <button type="button" onClick={() => toggle(k, v)}>
                        {label(k, v)} <X />
                        <span className="sr-only">— убрать фильтр</span>
                      </button>
                    </Badge>
                  </li>
                )),
              )}
            </ul>
          )}

          {visible.length > 0 ? (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 lg:gap-6">
              {visible.map((p, i) => (
                <ProductCard key={p.slug} p={p} priority={i < 4} />
              ))}
            </div>
          ) : (
            <div className="grid justify-items-center gap-4 rounded-xl border border-dashed border-input px-6 py-16 text-center text-muted-foreground">
              <p>По выбранным фильтрам ничего не найдено.</p>
              <Button className="h-11 rounded-full px-6" onClick={reset}>
                Показать все товары
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
