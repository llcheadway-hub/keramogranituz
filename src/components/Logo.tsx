import { cn } from '@/lib/utils';

/** Logo mark «Срез»: a tile cut diagonally — dark half follows text color, the other half is bronze. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn('size-8 shrink-0', className)}>
      <path d="M0 40V5l35 35z" fill="currentColor" />
      <path d="M5 0h35v35z" className="fill-bronze" />
    </svg>
  );
}
