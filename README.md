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

## Свой домен

Добавить `public/CNAME` с доменом, в workflow задать `NEXT_PUBLIC_BASE_PATH=""` и `NEXT_PUBLIC_SITE_URL=https://домен`.
