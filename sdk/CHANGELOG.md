# Shared SDK

## Shell UI 1.1.1 · Task hostname

- The service switcher recognizes `task` as the Task sibling host for shared accent preferences. Existing `taska` links remain supported during migration.

## 1.9.0 · Shared product mechanisms (local release candidate)

Publishes the common API key form and submission rules, installation palette compiler, directory search, UI interaction helpers, error decoding and operations templates. Standalone product repositories verify their installed copies against the SDK snapshot. The release includes the mechanism catalog and runnable starter examples.

Tokens 1.5.1 exports the common theme resolver. UI 1.8.2 pins that token package for clean installs and upgrades. A shared error Banner warns about an SSO outage and shows the remaining session time.

## 1.8.0 · Product navigation and account menu

Adds `@yourworkspace/shell-ui` 1.0.0 with portable top bar, product switcher, profile menu, avatar and logout controls. Native disclosures support keyboard and touch, with mouse hover preview for the account menu. Product adapters supply destinations, signed-in identity and logout behavior.

## 1.7.0 · Standalone identity and invitation pages

Adds the server-rendered login and invitation forms in `@yourworkspace/auth-ui`. The integrated installation option provisions an identity database and a dedicated OIDC issuer for one product.

## 1.6.0 · Build-selected server cache

Adds @yourworkspace/cache 1.0.0 to the standard eight-package SDK release, with integrated and Redis-compatible entry points and a shared public-metadata lifecycle helper. The guide, typed subpath catalog and fail-soft read-through example explain provider selection, TTL, endpoint secrets, retry and shutdown. Redis client remains optional and absent from integrated installations. Existing tokens/UI/storage versions and the immutable 1.5.0 release are preserved.

## 1.5.0 · Build-selected installation profiles

Tokens 1.5.0 adds a strict build-stage materializer for blue, olive, orange and purple, with light, dark or adaptive mode. Generated runtime packages contain only the selected profile and singleton brand metadata. Developer sources are pruned from materialized packages. Raleway, glyphs, icons and motion remain unchanged. UI 1.7.0 updates the tokens dependency.

## 1.4.0 · Reference palette

Tokens 1.4.0 and UI 1.6.0 apply the shared ink (#11120D), olive (#565449), sand (#D8CFBC) and cream (#FFFBF4) palette to light/dark surfaces, controls and navigation. Public brand color slots support recoloring existing logo artwork. Auto themes follow the system preference. Raleway Cyrillic, IBM Latin/mono, status meanings, component APIs and motion remain unchanged.

## 1.3.3 · Cyrillic typography

Tokens 1.3.0 provides local normal and italic Raleway variable faces for U+0400–052F only. Original unmodified TTF binaries and the SIL OFL notice are packaged together. Existing IBM Latin and monospace fonts remain in use. UI 1.5.2 updates its tokens dependency; JavaScript APIs and all non-font tokens retain 1.3.1 behavior.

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

Banner accepts a HEX accent via `color`. The surface, text, controls and focus ring follow the surrounding theme.

## UI 1.1.0 · 2026-12-03

- Add accessible, theme-aware `Banner` with six tones, rich title and description, action composition and controlled dismissal.
- Independently version UI while retaining tokens 1.0.0 compatibility; preserve historical release archives.
- Verify keyboard interactions, mobile theme layouts, clean tarball installation and mixed-version consumer upgrades.


## 1.0.0

- Добавил компактный размер Button для панели инструментов. Поведение и размер по умолчанию сохраняются.
- Выпускаются пять согласованных версий. Архивы 0.1.0 хранятся отдельно, обновление проверяется в том же каталоге потребителя.
- Добавлен реальный пилот на доске Taska и каталог доступа к её действиям в Engineering.

## 0.1.0

- Токены и Basic GUI на основе визуального стандарта Taska.
- AppShell, десять компонентов и два шаблона страниц.
- Серверный контракт хранения и адаптеры LocalStorage и RcloneStorage.
- Независимая установка из пяти архивов и статический каталог Storybook.

## UI 1.2.1 / Markdown editor 1.0.1

Scrollbars are hidden while scrolling remains available. YourTask board canvases and ancestors preserve native scrolling UI. Standalone Markdown source and preview panes share the policy.
