import Image from 'next/image';
import { Package, Ruler, Tag } from 'lucide-react';
import { Catalog } from '@/components/Catalog';
import { Button } from '@/components/ui/button';
import { JsonLd, catalogSchema } from '@/lib/schema';
import { asset, formatPrice, maxDiscount, minPrice, products } from '@/lib/site';

const totalStock = products.reduce((n, p) => n + p.stock, 0);

const stats = [
  { icon: Tag, value: `до ${maxDiscount}%`, text: 'скидка от прежней цены' },
  { icon: Package, value: `${formatPrice(totalStock)} м²`, text: 'на складе' },
  { icon: Ruler, value: `${products.length} коллекций`, text: '5 форматов' },
];

export default function HomePage() {
  return (
    <main id="main">
      <section className="pt-3 sm:pt-6">
        <div className="container-page">
          <figure className="aspect-1815/867 overflow-hidden rounded-xl bg-muted sm:rounded-2xl">
            <Image
              src={asset('/banner.webp')}
              alt={`Распродажа складских остатков керамогранита — скидки до ${maxDiscount}%`}
              width={1815}
              height={867}
              sizes="(max-width: 1280px) 100vw, 1280px"
              unoptimized
              preload
              fetchPriority="high"
              className="size-full object-cover"
            />
          </figure>
        </div>

        <div className="container-page grid items-end gap-8 pt-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:pt-12">
          <div>
            <p className="mb-2.5 text-xs font-semibold tracking-[0.14em] text-bronze uppercase">Складские остатки</p>
            <h1 className="font-heading text-[clamp(38px,5vw,64px)] leading-[1.02] font-semibold tracking-tight">
              Распродажа керамогранита <span className="text-sale">до −{maxDiscount}%</span>
            </h1>
            <p className="mt-5 mb-7 max-w-[60ch] text-muted-foreground sm:text-[17px]">
              Italon, Kerranova, Zerde Tile и Steppe Ceramics со скидкой до {maxDiscount}%. Мрамор, натуральный камень и
              бетон в форматах от 30×60 до 80×160 см — количество ограничено остатком на складе.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild className="h-12 rounded-full px-6 text-[15px]">
                <a href="#catalog">Смотреть каталог</a>
              </Button>
              <span className="text-muted-foreground">
                от <strong className="text-xl text-foreground">{formatPrice(minPrice)}</strong> сум/м²
              </span>
            </div>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border">
            {stats.map(({ icon: Icon, value, text }) => (
              <li key={value} className="flex items-center gap-4 bg-card px-5 py-4 text-sm text-muted-foreground">
                <Icon className="size-6 text-bronze" aria-hidden="true" />
                <span>
                  <strong className="block text-lg text-foreground">{value}</strong>
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="catalog" aria-labelledby="catalog-title" className="container-page scroll-mt-20 pt-14 sm:pt-18">
        <div className="mb-7">
          <h2 id="catalog-title" className="font-heading text-[clamp(30px,3.4vw,44px)] leading-tight font-semibold">
            Каталог керамогранита
          </h2>
          <p className="mt-2 text-muted-foreground">
            Цена указана за 1 м². Нажмите на плитку, чтобы открыть фото и характеристики.
          </p>
        </div>
        <Catalog products={products} />
      </section>

      <section aria-labelledby="about-title" className="container-page pt-14 sm:pt-18">
        <h2 id="about-title" className="font-heading text-[clamp(30px,3.4vw,44px)] leading-tight font-semibold">
          Керамогранит со склада по сниженным ценам
        </h2>
        <div className="mt-5 grid gap-8 text-muted-foreground md:grid-cols-2">
          <p>
            В распродаже — складские остатки керамогранита российских (Italon, Kerranova) и казахстанских (Zerde
            Tile, Steppe Ceramics) производителей. Скидка на каждую позицию — от 40 до {maxDiscount}% от прежней
            цены, количество ограничено остатком на складе.
          </p>
          <p>
            Подберите плитку по дизайну — под мрамор, натуральный камень или бетон — и по формату: 60×60 для
            классических полов, крупный 60×120 и 80×160 для бесшовных интерьеров, 30×60 и 45×90 для стен и санузлов.
            Остаток по каждой позиции указан в карточке товара.
          </p>
        </div>
      </section>

      <JsonLd data={catalogSchema()} />
    </main>
  );
}
