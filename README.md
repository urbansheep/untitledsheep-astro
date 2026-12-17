# Untitled Sheep with AstroJS

-   Node.js - 24 LTS. Проверить версию: `node --version`
-   npm - идет в комплекте с Node 24. Проверить версию: `npm -v`
-   AstroJS v7 - https://docs.astro.build/. Проверить версию: написано в файле package.json
-   без библиотек стилей, самописный CSS

Для сборки на Vercel используется Node.js 24 из `package.json`. Локальные данные отбора из `var/data/` исключены из функции. Запись через Hot or Not доступна только в режиме разработки. Для работы в production потребуются авторизация и постоянное хранилище.

## 🚀 Project Structure

Структура папок и файлов:

```
/
├── .vscode/
│   └── *.json
├── public/
│   ├── rss/
│   │   └── styles.xsl
│   ├── favicon.png
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── media/
│   │   │   └── *.{jpg, png, gif}
│   ├── components/
│   │   └── *.astro
│   ├── content/
│   │   └── blog/
│   │   │   └── *.md
│   │   └── config.ts
│   ├── layouts/
│   │   ├── LayoutBase.astro
│   │   └── LayoutContent.astro
│   ├── og-templates/
│   │   ├── *.ttf
│   │   └── templates.ts
│   ├── pages/
│   │   └── *.{astro, mdx, ts, js}
│   ├── styles/
│   │   └── *.css
│   ├── utils/
│   │   └── *.{js, ts}
│   └── config.ts
└── package.json
```

**Статичные файлы**:
-   картинки для статичных страниц - в папке `/src/assets/*` (оптимизируются средствами AstroJS),
-   остальные файлы - для обычных страниц будут в папке `/public/static/*`,
-   картинки - для постов - в папке `/src/assets/media/*` (оптимизируются средствами AstroJS),
-   остальные файлы можно складывать `public/*`.

**Страницы**:
-   Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

**Компоненты для шаблонов**:
-   There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

## Commands

All commands are run from the root of the project, from a terminal:

| Command                | Action                                            |
| :--------------------- | :------------------------------------------------ |
| `npm install`          | Installs dependencies                             |
| `npm run dev`          | Starts local dev server at `localhost:3000`       |
| `npm run dev:host`     | Starts local dev server in local network (mobile) |
| `npm run check`        | Run Astro checks                                  |
| `npm run test`         | Run linting and Astro checks before build         |
| `npm run build`        | Build your production site to `./dist/`           |
| `npm run preview`      | Preview your build locally, before deploying      |
| `npm run astro ...`    | Run CLI commands like `astro add`, `astro check`  |
| `npm run astro --help` | Get help using the Astro CLI                      |

### Как сайт выбирает заголовки

В поле `title` хранится авторский заголовок. Если его нет или всё поле совпадает с номером исходного твита, карточка начинается с текста или изображения. На странице записи навигационное название доступно программам чтения с экрана.

Для вкладки браузера, Open Graph, RSS и поля `label` в `/api/posts.json` используется [общее правило](src/utils/postTitles.js). После авторского названия приоритет имеет редакторская подпись из `labels`, затем короткий фрагмент текста или тип записи с датой. Для серии твитов без редакторского названия выводится дата серии. В избранном после «⋅» стоит ID единственного твита, в остальных случаях — ID блога. Ссылка на запись строится по slug. Редакторские подписи не меняют Markdown и поле `title` в API.

Случайная запись на главной берётся из готовой страницы архива. При недоступном архиве или отключённом JavaScript остаётся карточка, выбранная при сборке.

### Как проверить сохранность архива

Для записей формата `photo` проверка требует локальный файл в `src/assets`, указанный в поле `photo`. Исторический адрес `photo_original_url` сохраняется. Копии внешних файлов из HTML хранятся в `public/media`. В `scripts/archive/media.json` записаны ID публикаций, исходные адреса, пути к копиям, SHA-256 и адреса получения, если они отличались от исходных. Проверка сверяет замену ссылки с записью и контрольной суммой. Доступность оставшихся внешних адресов она не проверяет.

Из корня проекта запустите `npm run archive:check`. Проверка читает все Markdown-посты из локального `origin/main` и рабочей папки, включая новые и незакоммиченные файлы. Она не обращается к сети. Для сравнения с конкретным коммитом используйте `npm run archive:check -- --base d9525d9`. Перед массовой правкой убедитесь, что выбранная версия содержит нужные оригиналы. Git не хранит несохранённые в коммите правки.

- `npm run archive:test` проверяет правила на примерах в памяти и во временных папках.
- `npm run archive:verify` запускает эти тесты, собирает сайт и сравнивает архив с Git и готовыми страницами Vercel. Команда обновляет результаты сборки. Обычный `npm run build` и отправка в GitHub не запускают эту проверку автоматически.
- `npm run --silent archive:check -- --built --json` выводит весь отчёт для уже собранной версии. Без `--built` проверяются только исходники. Храните отчёт вне репозитория, в нём есть фрагменты текстов.

Код выхода 0 означает, что проверка прошла, 1 означает расхождения, 2 означает, что скрипту проверки не удалось завершить работу. При расхождениях сравните `file`, `kind` и `detail` с исходником. Например, `tag` обозначает снятие одного тега с записи, `rubric` означает исчезновение последней опубликованной записи с тегом. Префикс `built-` относится к готовому HTML. Одно изменение может дать несколько замечаний.

Сравнение проверяет порядок и повторы слов, допускает вставки, игнорирует регистр и пунктуацию. Заголовок может перейти в текст, номер твита — в адрес источника. Учитываются ссылки и медиа из Markdown и HTML, наличие локальных файлов, страниц и ссылок на рубрики. В JSON раздел `migrations` показывает согласованные изменения отдельно от замечаний `findings`. Видимый URL можно сократить при неизменном адресе ссылки. Правила для времени твита, перехода с Formspring на /ask и оригиналы адресов двух изображений хранятся в `scripts/archive/migrations.mjs`. Для файлов записей 450191 и 59025737961 проверяется SHA-256. Доступность внешних сайтов, смысл текста, оформление и содержимое остальных бинарных файлов проверяйте отдельно.

Перед обработкой твитов используйте `node scripts/transform-tweets.mjs --dry-run --id=24278413`. Предпросмотр печатает отчёт в терминал. Скрипт проверяет весь план и повторный проход в памяти до записи. Ошибка проверки отменяет весь пакет. Запись файлов не транзакционная, поэтому после неё повторите проверку архива. Остальные инструменты и ручные правки требуют отдельного запуска проверки.

**Линтеры для этапа разработки**:

-   JS
-   CSS
-   editor-config
-   local from Astro

## Блог

_Настройки блога_ - `/src/config.ts`

Пример:
-   name: 'untitled',
-   title: '_Безымянная овца_',
-   description: 'Untitled Urbansheep',
-   url: 'https://untitled.urbansheep.com',
-   postsPerPage: 10, // Posts per page (pagination) on website
-   postsPerFeed: 10, // Posts per feed on RSS

## Пост

_Настройки постов_ - `/src/content.config.ts`

[Шаблон для блог-поста](TEMPLATE.md)

Возможный формат постов: ['regular', 'link', 'quote', 'photo', 'photogallery', 'video', 'audio', 'chat']

Название файла для поста: `src/content/blog` + NNN.md
NNN - любое отсутствующее в папке постов.
То же самое число указывать в качестве ID поста в самом файле.
Сортировка постов в архиве идет по дате.

## Фичи блога

- посты из markdown (Content Collections - AstroJS)
- черновики постов (draft) не публикуются нигде
- картинки автоматически оптимизируются: из jpg/png становятся webp или avif
- динамическая генерация og:image для постов
- локальные кастомные шрифты
- RSS
- sitemap


## TODO

- [ ] Critical: твиттер-посты были в Тумблере, но пропали. Твиты в виде урлов видны в скачанном XML фиде.
Пример: https://before-untitled.urbansheep.com/post/4563589 - тут был твит https://twitter.com/urbansheep/status/126529662. Сейчас только ручками добавить.
-   https://astro-tweet-demo.vercel.app/

добавить CSP (content secutiry policy) для постов с твитами и youtube iframe.
проверить на посте https://untitled.urbansheep.com/post/49167864117/

создать пост - он не должен появиться в списках (по тегу, весь архив, RSS, sitemap) и на главной странице через рендом, нельзя на него зайти по прямому урлу
-   если пост isDraft: true
-   если дата поста больше текущей (случайно, в будущем)
-   проверить: блок с тегами выводится только в случае, если теги есть в посте - на странице поста и в карточке поста

страница "задать вопрос" - сделала статичной страницей, пока нет ответа, куда отправлять тексты сообщений

-   форма сообщения: получение, валидация, отправка

- [ ] динамическая генерация картинок для og:image - сделано, но на Vercel хостинге не работает
- https://egghead.io/lessons/astro-implement-dynamic-og-image-generation-with-astro-api-routes-and-satori

темная тема оформления + переключатель темы
- https://www.youtube.com/watch?v=I6ynSVZdX04

- [ ] добавить микроразметку постов

поиск
-   PageFind https://www.youtube.com/watch?v=v79VRrfVau8 или
-   FuseJS - https://www.youtube.com/watch?v=XnV_2MWqAhQ

- [ ] добавить типограф постов
- [ ] добавить aria-label везде
- [ ] перейти с компонента Image на компонент Picture (AstroJS)
- [ ] счетчики аналитики через partytown: настройка код счетчика в конфиге


https://www.npmjs.com/package/astro-embed - для ембедов

https://github.com/delucis/astro-auto-import - для автоимпорта компонентов в mdx
