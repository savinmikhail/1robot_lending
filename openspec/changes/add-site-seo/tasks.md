## 1. SEO Data Model

- [x] 1.1 Добавить в `src/data/site.ts` централизованные SEO-поля для canonical URL, social preview и structured data источников
- [x] 1.2 Убедиться, что `index.astro` получает из site data все обязательные значения для `BaseLayout`

## 2. Metadata And Structured Data

- [x] 2.1 Обновить `src/pages/index.astro` и/или `src/layouts/BaseLayout.astro`, чтобы главная страница стабильно рендерила canonical, description, Open Graph и Twitter metadata
- [x] 2.2 Сформировать JSON-LD для организации и FAQ на основе существующих данных сайта и передать его в layout

## 3. Crawlability

- [x] 3.1 Настроить `astro.config.mjs` и/или добавить маршруты/файлы для публикации `robots.txt` и sitemap с боевым доменом
- [x] 3.2 Проверить, что `robots.txt` ссылается на sitemap, а sitemap содержит URL главной страницы

## 4. Verification

- [x] 4.1 Выполнить локальную сборку и проверить итоговый HTML head главной страницы
- [x] 4.2 Проверить, что structured data и SEO-файлы соответствуют требованиям change и не ломают текущий лендинг
