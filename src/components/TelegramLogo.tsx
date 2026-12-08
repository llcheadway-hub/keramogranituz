import { asset } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * Telegram logo: a 144px WebP (~3 KB, sharp up to 48px on 3x screens) served as is.
 * A plain <img> rather than next/image: there is no optimizer in the static export,
 * and the logo sits in the first screen, so it loads eagerly.
 */
export function TelegramLogo({ className, alt = 'Telegram' }: { className?: string; alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset('/tg-logo.webp')}
      alt={alt}
      width={144}
      height={144}
      decoding="async"
      className={cn('size-9 shrink-0', className)}
    />
  );
}
