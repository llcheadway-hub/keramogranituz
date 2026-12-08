/**
 * Downloads product photos from Google Drive once and saves them as WebP in several widths
 * to public/tiles/, so the site serves them from Cloudflare Pages instead of Drive.
 * Drive thumbnails are slow (~1 s, redirect, `no-store`), self-hosted files are cached by the CDN.
 *
 * Also writes src/data/image-meta.json: original size and a tiny blurred preview for each photo.
 * Widths larger than the original are not generated (the loader caps at the original size).
 * Already processed photos are skipped; files of removed products are deleted.
 *
 *   bun run images          — process new products
 *   bun run images --force  — re-download everything (e.g. after a photo changed on Drive)
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import products from '../src/data/products.json' with { type: 'json' };
import { IMAGE_WIDTHS, widthsFor } from '../src/lib/image-widths.mjs';

const OUT_DIR = join(import.meta.dirname, '../public/tiles');
const META_FILE = join(import.meta.dirname, '../src/data/image-meta.json');
const force = process.argv.includes('--force');

type Meta = Record<string, { width: number; height: number; blur: string }>;

mkdirSync(OUT_DIR, { recursive: true });
const meta: Meta = existsSync(META_FILE) ? JSON.parse(readFileSync(META_FILE, 'utf8')) : {};
const file = (slug: string, w: number) => join(OUT_DIR, `${slug}-${w}.webp`);

let processed = 0;
for (const p of products) {
  const m = meta[p.slug];
  const done = m && widthsFor(m.width).every((w) => existsSync(file(p.slug, w)));
  if (done && !force) continue;

  const res = await fetch(`https://lh3.googleusercontent.com/d/${p.driveId}=w${Math.max(...IMAGE_WIDTHS)}`);
  if (!res.ok) throw new Error(`${p.slug}: Drive responded ${res.status}`);
  const source = Buffer.from(await res.arrayBuffer());
  const { width = 0, height = 0 } = await sharp(source).metadata();

  for (const name of readdirSync(OUT_DIR)) if (name.replace(/-\d+\.webp$/, '') === p.slug) rmSync(join(OUT_DIR, name));
  for (const w of widthsFor(width)) {
    await sharp(source).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(file(p.slug, w));
  }
  const blur = await sharp(source).resize(16).webp({ quality: 40 }).toBuffer();
  meta[p.slug] = { width, height, blur: `data:image/webp;base64,${blur.toString('base64')}` };
  processed++;
  console.log(`✓ ${p.slug} (${width}×${height})`);
}

// Remove photos and metadata of products that are no longer in the catalog
const slugs = new Set(products.map((p) => p.slug));
for (const name of readdirSync(OUT_DIR)) {
  if (!slugs.has(name.replace(/-\d+\.webp$/, ''))) rmSync(join(OUT_DIR, name));
}
for (const slug of Object.keys(meta)) if (!slugs.has(slug)) delete meta[slug];

writeFileSync(META_FILE, JSON.stringify(meta, null, 2) + '\n');
console.log(processed ? `Images: ${processed} processed` : 'Images: up to date');
