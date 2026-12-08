'use client';

import { ZoomIn } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

/** Product photo that opens full-size in a shadcn Dialog. */
export function Zoomable({ src, full, alt }: { src: string; full: string; alt: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Увеличить фото"
          className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/10"
        >
          <img
            src={src}
            alt={alt}
            width={1200}
            height={1200}
            fetchPriority="high"
            referrerPolicy="no-referrer"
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
        <img
          src={full}
          alt={alt}
          referrerPolicy="no-referrer"
          className="max-h-[94dvh] max-w-[94vw] rounded-lg object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}
