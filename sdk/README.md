# YourWorkspace SDK

Общие интерфейсы и механизмы YourSpace, YourTask, YourWiki и YourDash. SDK находится в каталоге `sdk/` репозитория YourWorkspace. Продукты собираются независимо и используют подготовленные пакеты или синхронизированные исходники.

[Руководство конструктора](docs/sdk-guide.md) · [Примеры](examples/) · [Контракты механизмов](docs/mechanisms.md) · [UI API](docs/ui-api.md)

## Что входит

| Пакет | Назначение |
| --- | --- |
| `@yourworkspace/core` | Общие функции браузера и сервера, HTML-шаблоны и представление аккаунтов |
| `@yourworkspace/tokens` | Пять персональных акцентов, режимы яркости, CSS-токены и локальный Raleway для кириллицы |
| `@yourworkspace/ui` | Формы создания записей, диалоги, списки, хлебные крошки и баннеры |
| `@yourworkspace/markdown-editor` | Общий Markdown-редактор на CodeMirror |
| `@yourworkspace/auth-ui` | Интерфейс авторизации и состояния входа |
| `@yourworkspace/shell-ui` | Переключение продуктов, профиль и навигация |
| `@yourworkspace/api-keys` | Серверные операции выдачи и отзыва API-ключей |
| `@yourworkspace/cache` | Встроенный кэш и Redis-совместимый вариант |
| `@yourworkspace/storage-core` | Серверный контракт хранения и общие ошибки |
| `@yourworkspace/storage-local` | Потоковое локальное хранилище |
| `@yourworkspace/storage-rclone` | Работа с файловыми провайдерами через rclone |

В [starter/](starter/) находятся серверные и браузерные механизмы с примерами подключения. [updater/](updater/) содержит шаблон сервиса обновления. Публичный API каждого пакета определяется его `package.json` и документацией.

## Локальная разработка

Требуются Node.js 24+ и pnpm 11.25.0.

```sh
cd sdk
pnpm install --frozen-lockfile
pnpm run build
pnpm run typecheck
pnpm run test:tokens
pnpm run test:core
pnpm run test:ui
pnpm run test:auth-ui
pnpm run test:markdown-editor
```

Для браузерных тестов нужен Chromium. Обычная проверка использует `/usr/bin/chromium`. В CI установите браузер через Playwright и задайте `CHROMIUM_PATH=bundled`.

```sh
pnpm exec playwright install chromium
CHROMIUM_PATH=bundled pnpm run test:installations-browser
pnpm run storybook:build
```

Контрактные тесты storage-rclone требуют rclone. Тесты интеграций с внешними провайдерами используют собственные изолированные окружения.

## Подключение интерфейса

Подключайте стили токенов перед стилями UI. Для редактора добавьте его отдельную таблицу стилей.

```ts
import '@yourworkspace/tokens/styles.css';
import '@yourworkspace/ui/styles.css';
import '@yourworkspace/markdown-editor/styles.css';
import {restoreAccent, mountAccentPicker} from '@yourworkspace/tokens/accent';

restoreAccent('yourtask');
const host = document.getElementById('accent-preference');
if (host) {
  const cleanup = mountAccentPicker(host, 'yourtask', 'ru');
  // Вызовите cleanup() при размонтировании настроек.
}
```

[Пять цветов](docs/palette.md) входят в одну поставку продукта. Пользователь выбирает акцент в личных настройках. Цвет установки задаёт значение по умолчанию. Светлый, тёмный и системный режимы работают по правилам продукта.

Перед добавлением формы или механизма изучите [каталог компонентов](scripts/component-catalog.mjs), [примеры](examples/) и [контракты](docs/mechanisms.md). Форма создания записи, обработка ошибок и восстановление черновика уже имеют общую реализацию.

## Синхронизация с продуктами

Скрипты `scripts/sync-*.mjs` переносят общие исходники в самостоятельные репозитории продуктов. По умолчанию они находят структуру с соседними каталогами `YourWorkspace`, `YourSpace`, `YourTask`, `yourwiki` и `YourDash`. Для другого расположения задайте каталог с четырьмя продуктами.

```sh
YWS_PRODUCTS_ROOT=/path/to/products node scripts/sync-api-key-management.mjs --check
YWS_PRODUCTS_ROOT=/path/to/products node scripts/sync-api-key-management.mjs
```

Перед синхронизацией соберите SDK. `--check` проверяет совпадение исходников без записи. Полная проверка `scripts/mechanism-lock.mjs` требует всех четырёх репозиториев и собранных пакетов. Проверка только SDK запускается самостоятельно.

```sh
node scripts/mechanism-lock.mjs --sdk-only
```

Файлы из `contracts/` фиксируют проверенные версии общих исходников. Изменение контракта требует согласованного обновления потребителей и их тестов.

## Подготовка пакетов

```sh
pnpm run build
pnpm run pack:release dist/checked-release
pnpm run test:consumer dist/checked-release
```

Скрипт упаковки берёт версии из манифестов пакетов и создаёт архивы, контрольные суммы, документацию и starter. Выбирайте новый пустой каталог для нового выпуска. В `releases/v0.1.0/` сохранены небольшие контрольные пакеты для тестов совместимости.

[Порядок установки](docs/install-release.md) описывает подготовку runtime-зависимостей. Для кэша выбирается встроенный или Redis-совместимый бэкенд. Реализации БД, сессий и хранилищ включаются по контракту установки продукта.

Raleway поставляется локально и применяется к кириллице U+0400–052F. Лицензионные уведомления OFL входят в пакет токенов. Сторонние компоненты сохраняют свои уведомления о лицензиях.

Скрипт `scripts/generate-product-workflows.mjs` относится к ручной подготовке release-candidate. Автоматическая публикация продуктов после коммита задаётся отдельным `publish-release.yml` в их репозиториях.
