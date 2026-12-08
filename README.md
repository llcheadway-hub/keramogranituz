# Распродажа керамогранита

Каталог на Next.js со статическим экспортом (SSG): каждая страница — готовый HTML, видимый поисковикам.
UI: [shadcn/ui](https://ui.shadcn.com) (Radix, пресет Nova) + Tailwind CSS v4, иконки lucide-react. Пакетный менеджер и рантайм — [bun](https://bun.sh).

- Тема (цвета, радиусы, шрифты): `src/app/globals.css`; компоненты shadcn — `src/components/ui/`.
- Данные товаров: `src/data/products.json` (добавить/изменить позицию — правка этого файла).
- Фото товаров лежат в `public/tiles/` (WebP в нескольких ширинах), их делает `bun run images` из Google Drive по `driveId`. Перед `bun run build` скрипт запускается сам и докачивает только новые позиции. Если фото на Drive заменили — `bun run images --force`. Сгенерированные файлы и `src/data/image-meta.json` коммитятся.
- Адрес сайта, контакты: `src/lib/site.ts` (`SITE.contacts` — телефон и Telegram появятся на сайте, если заполнить).
- Деплой: GitHub Actions → GitHub Pages при пуше в `main` (`.github/workflows/deploy.yml`).
  В настройках репозитория: Settings → Pages → Source: **GitHub Actions**.

## Разработка

```bash
bun install
bun run dev      # http://localhost:3000/
bun run build    # статический сайт в папке out/
bunx shadcn@latest add <component>   # добавить компонент shadcn/ui
```

## Хостинг: Cloudflare Pages

Проект подключён к Cloudflare Pages через GitHub: каждый пуш в `main` публикует сайт, остальные ветки получают превью-адрес (он закрыт от индексации в `public/_headers`).

Настройки проекта в Cloudflare (Workers & Pages → проект → Settings → Build):

- Build command: `bun install --frozen-lockfile && bun run build`
- Build output directory: `out`
- Переменные окружения (Production): `BUN_VERSION` = `1.4.5`, `NEXT_PUBLIC_SITE_URL` = адрес сайта, например `https://keramogranituz.pages.dev`

На Cloudflare сайт открывается из корня домена — сборка сама это определяет по переменной `CF_PAGES`.

## Свой домен

Добавить `public/CNAME` с доменом, в workflow задать `NEXT_PUBLIC_BASE_PATH=""` и `NEXT_PUBLIC_SITE_URL=https://домен`.
