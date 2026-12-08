import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Страница не найдена', robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="container-page grid justify-items-center gap-4 pt-24 text-center">
      <h1 className="font-heading text-4xl font-semibold">Страница не найдена</h1>
      <p className="text-muted-foreground">Возможно, эта позиция уже распродана.</p>
      <Button asChild className="h-12 rounded-full px-6">
        <Link href="/">Перейти в каталог</Link>
      </Button>
    </main>
  );
}
