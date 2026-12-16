# Публичный API Shared SDK

## 1.7.0 · Формы входа и приглашений

Пакет `@yourworkspace/auth-ui` экспортирует SSR-компоненты `loginCard`, `invitationCard` и `invitationCreateForm`. Текст, язык, адреса действий, ошибки и данные формы передаёт сервер. Контракт OIDC существующих продуктов сохранён.

## 1.6.0 · Server cache

Added @yourworkspace/cache 1.0.0 with `/integrated`, `/redis-compatible` and `/public-cache` subpaths. Providers share async string get/set/delete/close with mandatory validated TTL; the helper injects the build-selected factory and handles lazy connection, sanitized URL/file settings, retry and shutdown. The release catalog adds `entryPointExports` for typed subpaths while retaining root `exports`.

## 1.5.0 · Build-selected profiles

Added developer-only `@yourworkspace/tokens/materialize` and singleton `@yourworkspace/tokens/palettes` exports. The materializer rewrites installation metadata, removes developer sources and itself, and omits the opposite mode in locked builds. Runtime code reads `installationProfile`, `selectedPalette`, `selectedColorMode` and `brandPalette`; no browser palette registry is shipped.

## 1.4.0 · Reference palette

Added CSS brand color slots `--yws-brand-ink`, `--yws-brand-olive`, `--yws-brand-sand`, `--yws-brand-cream`, `--yws-brand-mark` and `--yws-brand-surface`. Shared neutral colors and component fallback colors use the reference palette. Existing public JavaScript exports and font asset subpaths remain compatible with 1.3.3.

## 1.3.3 · Cyrillic typography

Added font asset subpaths `@yourworkspace/tokens/fonts/raleway-cyrillic.ttf` and `@yourworkspace/tokens/fonts/raleway-cyrillic-italic.ttf`. `styles.css` limits Raleway to U+0400–052F. Existing JavaScript and CSS entry points remain compatible.

## 1.3.1 · Поставка

Руководство использует версию установленного комплекта при синхронизации примеров. Версии библиотек совпадают с 1.3.0.

## 1.3.0 · Рабочие экраны

UI 1.5.0 добавляет ObjectHeader, токены 1.1.0 предоставляют ту же иерархию для серверного HTML. Новая версия сохраняет публичные API 1.2.1.


## Комплект 1.2.1 · 2026-12-04

Отдельный выпуск приложения-примера и его руководства. Публичный API и версии семи библиотек совпадают с комплектом 1.2.0; повторная установка библиотек для этого обновления не требуется. Комплект 1.2.0 и его контрольные суммы сохраняются без изменений. Новый starter, документация и отчёты проверки упаковываются в отдельный каталог `dist/releases/v1.2.1`.


## Комплект 1.2.0

UI 1.4.0 добавляет поиск с фильтрами, подтверждение действия и общий цикл асинхронного сохранения записи. В комплекте есть исходники приложения-примера, его автономная сборка и каталог сценариев для ИИ.


## Комплект 1.1.0

UI 1.3.0 добавляет `CreateRecordForm` и `OptionPicker`. Новый пакет `@yourworkspace/core` поставляет общие функции браузера и сервера. Комплект содержит каталог публичных экспортов и проверяемые примеры интеграции.


## UI 1.2.0 · 2026-12-03

Параметр `Banner.color` принимает `#RGB` и `#RRGGBB`. Цвет всей палитры меняется независимо от смысла уведомления. [Примеры](banner.md)

## UI 1.1.0 · 3 декабря 2026 года

Добавлен `Banner` / `BannerProps` / `BannerTone`: заголовок, описание, действия, шесть тонов, управляемое закрытие и доступные уведомления. Отдельный выпуск UI совместим с токенами 1.0.0. См. [Banner](banner.md). Исторический выпуск 1.0.0 не изменяется.

## 1.0.0 · 2 декабря 2026 года

| Пакет | Публичный контракт при обновлении с 0.1.0 |
| --- | --- |
| `@yourworkspace/ui` | `Button` принимает необязательный `size="sm" \| "md"`. Размер по умолчанию — `md`. Существующие импорты и использование Button сохраняются. Стили компактного размера входят в `@yourworkspace/ui/styles.css`. |
| `@yourworkspace/tokens` | Точка входа токенов, CSS и выбор светлой и тёмной тем сохраняются. |
| `@yourworkspace/storage-core` | Общий интерфейс `put/get/stat/delete` и типы ошибок доступны по прежнему имени пакета. |
| `@yourworkspace/storage-local` | Локальный адаптер сохраняет интерфейс и читает объект, записанный версией 0.1.0. |
| `@yourworkspace/storage-rclone` | Адаптер сохраняет интерфейс операций. В тесте 1.0.0 использован rclone с локальным backend. |

Устанавливайте архивы UI и токенов одной версии. Для серверных пакетов совместно обновляйте нужные адаптеры и `storage-core`. В поставляемых манифестах внутренние зависимости закреплены на 1.0.0.

`pnpm run test:consumer` устанавливает пять архивов в чистом каталоге. `pnpm run test:upgrade` проверяет сборку фронтенда и типы серверного потребителя до и после обновления в одном каталоге, наличие прежних публичных JS-экспортов и чтение ранее записанного объекта. Это проверка сценария из каталога тестов потребителя. Выделенный облачный backend остаётся вне этого прогона.
