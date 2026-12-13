import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

/** Locale-aware Link and helpers: <Link href="/tile/x/"> renders /ru/tile/x/ or /uz/tile/x/ */
export const { Link, usePathname, getPathname } = createNavigation(routing);
