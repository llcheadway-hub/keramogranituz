'use client';

import { ZoomIn } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Image from 'next/image';

type ImageProps = { src: string; width: number; height: number; blurDataURL: string };

/** Product photo that opens full-size in a shadcn Dialog. */
export function Zoomable({ image, alt }: { image: ImageProps; alt: string }) {
  const t = useTranslations('product');
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={t('zoom')}
          className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden"
        >
          <Image
            {...image}
            alt={alt}
            placeholder="blur"
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 768px) 100vw, 55vw"
            loading="eager"
            fetchPriority="high"
            className="size-full object-contain"
          />
          <span
            aria-hidden="true"
            className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-white/90 shadow-sm transition-transform group-hover:scale-105"
          >
            <ZoomIn className="size-5" />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[94dvh] w-auto max-w-[94vw] place-items-center bg-transparent p-0 ring-0 sm:max-w-[94vw] [&>button]:bg-white/90">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          sizes="94vw"
          className="max-h-[94dvh] max-w-[94vw] object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}
