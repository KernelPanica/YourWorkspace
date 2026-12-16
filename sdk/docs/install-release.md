# Установка SDK 1.8.0

Для первой сборки нужны Node.js 24+, npm и архивы **одного** выпуска. React и прочие внешние зависимости устанавливаются из реестра npm или локального кэша. Версии текущего комплекта: tokens 1.5.0, UI 1.7.0; остальные точные версии перечислены в `release.json`.

## 1. Проверить и установить исходную поставку

Проверьте соседнюю с агрегатным архивом сумму, затем распакуйте SDK в пустой каталог:

```sh
sha256sum -c yourworkspace-sdk-1.8.0.tar.gz.sha256
tar -xzf yourworkspace-sdk-1.8.0.tar.gz
sha256sum -c SHA256SUMS
```

`SHA256SUMS` фиксирует пакетные архивы; файл `.tar.gz.sha256` фиксирует агрегатный комплект с руководствами. Не смешивайте несколько версий одного пакета в команде установки.

В проекте поместите архивы и их `SHA256SUMS` в отдельную папку `vendor/sdk/`. Для нового проекта сначала выполните `npm init -y`.

```sh
(cd vendor/sdk && sha256sum -c SHA256SUMS)
npm install --save-exact react@19.3.1 react-dom@19.3.1 ./vendor/sdk/yourworkspace-*.tgz
npm ci
```

Можно установить только нужные пакеты с зависимостями: для UI — UI и tokens; для хранилища — storage-core и выбранный адаптер. Сервер, использующий профиль первого HTML/SVG, также явно устанавливает tokens. Сохраните исходные архивы и lockfile в проекте разработчика.

## Кэш: выбрать провайдер при сборке

Пакет `yourworkspace-cache-1.0.0.tgz` входит в этот комплект и устанавливается отдельно от UI/storage:

```sh
npm install --save-exact ./vendor/sdk/yourworkspace-cache-1.0.0.tgz
```

Для integrated импортируйте `createCache` из `@yourworkspace/cache/integrated`; Redis-клиент не нужен. Для Redis-compatible сборки отдельно установите `npm install --save-exact @redis/client@6.4.0` и импортируйте `createCache` из `@yourworkspace/cache/redis-compatible`. Поставляемый optional peer не устанавливается в integrated-варианте. В готовом образе должен быть только выбранный клиент; нельзя переключать провайдера через окружение уже собранного сервиса.

Обе точки входа предоставляют async `get(key): string|null`, `set(key,value,ttlSeconds)`, `delete(key)` и `close()`. TTL — целое число секунд от 1 до 2147483647; значения — строки. Пример `examples/public-metadata-cache.ts` связывает выбранную фабрику с общим `@yourworkspace/cache/public-cache`. Helper принимает `YWS_CACHE_URL` или `YWS_CACHE_URL_FILE` для Redis (оба одновременно запрещены), проверяет `YWS_CACHE_TYPE`, ограничивает ожидание, повторяет подключение после cooldown и закрывает клиент при shutdown. Ошибки кэша перехватываются приложением, чтобы чтение продолжалось из авторитетного источника. Проверка доступа выполняется до обращения к кэшу; сессии требуют отдельного хранилища без eviction.

Подробные options, границы памяти и ошибок описаны в `node_modules/@yourworkspace/cache/README.md`. `sdk-catalog.json` перечисляет экспорты каждой типизированной точки входа в `entryPointExports`; root-экспорты сохранены отдельно в `exports`.

## 2. Выбрать профиль до сборки

```sh
node node_modules/@yourworkspace/tokens/dist/materialize.mjs --palette "${YWS_PALETTE:-olive}" --color-mode "${YWS_COLOR_MODE:-adaptive}"
```

Все пять цветов (`blue`, `olive`, `orange`, `purple`, `green`) входят в одну поставку продукта. По умолчанию выбраны `olive` и `adaptive`. Поддерживаются также закреплённые `light` и `dark`. Неизвестные значения останавливают сборку.

Команда перезаписывает одну установленную копию tokens и удаляет реестр исходных палитр и сам материализатор. Повторный запуск требует нетронутого пакета. Для нескольких целей используйте исходный пакет и `--output /empty/target-package` для каждой независимой копии. Материализуйте все копии tokens, используемые web/server. Выполняйте `npm ci` **до** материализации: переустановка восстанавливает исходную developer-поставку и требует нового запуска материализатора.

В runtime `@yourworkspace/tokens/palettes` экспортирует только выбранные `installationProfile`, `brandPalette`, `selectedPalette`, `selectedColorMode`, `paletteAttribute` и `resolvePalette()`. Формируйте первое HTML и SVG из этих значений. Личный выбор акцента в браузере имеет приоритет над цветом установки.

## 3. Собрать продукт и проверить содержимое

Импортируйте `@yourworkspace/tokens/styles.css`, затем `@yourworkspace/ui/styles.css`; для Markdown — `@yourworkspace/markdown-editor/styles.css`. В сервере импортируйте нужные storage-пакеты отдельно. Примеры находятся в `examples/`, перечень API — в `sdk-catalog.json`, сценарии — в `SDK-GUIDE.md`. Демонстрация `starter/dist` уже собрана как olive/adaptive; при собственной сборке из `starter/README.md` вставьте этап материализации после `npm ci`.

Закреплённый light/dark-профиль содержит только выбранные определения; adaptive сохраняет обычное переключение темы. Сборщик приложения должен удалить противоположные определения из собственных CSS, ненужные fallback-цвета UI, исходные архивы/vendor-реестры, карты исходников и альтернативные `.gz`/`.br` из runtime-образа. Не копируйте в него нетронутую developer-поставку или исходники других продуктов. Проверяйте и браузерные файлы, и серверные node_modules.

## Локальные шрифты

Tokens поставляет исходные неизменённые TTF Raleway normal/italic (100–900) под SIL OFL, с CSS `unicode-range: U+0400-052F`. Имена `raleway-cyrillic*.ttf` обозначают область использования CSS; бинарные файлы сохраняют полный исходный набор глифов. Оставьте существующие IBM Latin и моноширинные импорты.

SSR может разрешить `@yourworkspace/tokens/fonts/raleway-cyrillic.ttf` и `@yourworkspace/tokens/fonts/raleway-cyrillic-italic.ttf`; обслуживайте их как `font/ttf` в `fonts/` рядом с CSS. Включайте `dist/fonts/raleway-OFL.txt` при распространении. Версионируйте CSS и шрифты вместе для неизменяемого кэша.

The `integrated-auth/` directory contains the dedicated deployment templates
and runbook for reusing the existing YourSpace authorization provider. It ships
only the Dockerfile, start/install/build scripts and README. Configure secrets
and persistent identity data at the deployment site; release archives do not
include runtime state. Public login and invitation templates are available in
the `@yourworkspace/auth-ui` archive alongside `@yourworkspace/core`.
