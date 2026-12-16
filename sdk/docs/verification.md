# Приёмка Shared SDK v1.0.0

## SDK 1.6.0 · Server cache aggregate

- Standard `pack:release` produced eight package archives, the typed subpath catalog, all guides/examples and a built starter in `dist/releases/v1.6.0`.
- `sha256sum -c SHA256SUMS` and the aggregate `.sha256` check passed. The cache package reuses SHA256 `e2eb5f36b18f4d9b671e84e6e93cca1a5ba9d75890007e32af1c2d2bd38f7e03`.
- The isolated 1.5.0 → 1.6.0 consumer upgrade installed archives, compiled shipped examples, matched root and typed-subpath catalog exports to real modules, built the browser bundle, checked SSR/storage and reopened the previous stored object. Evidence: `dist/evidence/v1.6.0/upgrade-results.json`.
- All files under the existing `dist/releases/v1.5.0` matched their pre-release SHA256 hashes. Tokens/UI and other existing package versions remain unchanged.
- A fresh 1.6.0 consumer installation also passed install, example typecheck, subpath-export comparison, browser build and SSR/storage checks. Evidence: `dist/evidence/v1.6.0/consumer-results.json`.
- Focused cache catalog test and the 16 cache SDK behavior tests passed.


3 декабря 2026 года проверен переносимый комплект из шести пакетов. В него входят UI 1.2.1 и Markdown-редактор 1.0.1. После установки в пустой проект и повторной установки по lockfile загрузились все шесть пакетов. При обновлении с 0.1.0 сохранились публичные экспорты и ранее записанный файл. [Архив](../dist/releases/sdk-portable-2026-12-03/yourworkspace-sdk-1.0.0.tar.gz) · [Чистая установка](../../engineering/docs/evidence/sdk-portable-install.log) · [Обновление](../../engineering/docs/evidence/sdk-current-upgrade.log)

Для приёмки хранилища владелец выбрал выделенную SMB-папку. Через SDK и rclone проверены запись, размер, точное чтение и удаление. Проверка внешнего облачного провайдера отложена. [Протокол](../../engineering/docs/evidence/sdk-smb-remote.log) · [Воспроизведение](../tests/storage/smb/README.md)

## Первоначальный комплект 1.0.0

| Проверка | Результат |
| --- | --- |
| Пять архивов 1.0.0 и сохранённый комплект 0.1.0 | SHA-256 всех десяти архивов совпадает. [Новый комплект](../dist/releases/v1.0.0/SHA256SUMS) · [Прежний комплект](../releases/v0.1.0/SHA256SUMS) · [Журнал публичного API](api-changelog.md) |
| Чистая установка из архивов | Потребитель собрал Vite и проверил React SSR, типы, публичные экспорты и локальное хранилище. [Результат](../dist/evidence/v1.0.0/consumer-results.json) |
| Обновление в каталоге потребителя | Сборки до и после обновления прошли. Прежние публичные JS-экспорты доступны. Версия 1.0.0 читает объект, записанный версией 0.1.0. [Отчёт](../dist/evidence/v1.0.0/upgrade-results.json) · [Журнал](../dist/evidence/v1.0.0/upgrade.log) |
| Контракт хранения и Basic GUI | 16 локальных тестов хранения с rclone 1.76.0 и 3 сценария Storybook в Chromium прошли. Облачный backend в этом прогоне не использован. |
| YourTask | Два прогона на 360 и 1440 px, синтетические владелец и другой участник. Клавиатурные действия, переход к тикету и обратно, 404 для чужой личной доски. [Журнал](../../engineering/docs/products/yourtask/evidence/sdk-board-final.log) · [Каталог и снимки](../../engineering/docs/products/yourtask/screens/review.md) |

Архивы собраны локально. Публикация в реестр и GitHub Release не запускалась.

# Приёмка Shared SDK v0.1.0

Проверки 2 декабря 2026 года выполнены в Ecosystem. Для сборки использованы Node.js 26.13.1 и pnpm 11.25.0. В CI закреплён Node.js 24.23.0. [Инструкция](../README.md) · [Лог локальных команд](../dist/evidence/sdk-verification.log)

| Результат | Статус | Доказательство |
| --- | --- | --- |
| Frozen lockfile, типы и сборка пяти пакетов | PASS | [Лог](../dist/evidence/sdk-verification.log) |
| Пять архивов, публичные exports, точные внутренние зависимости 0.1.0 | PASS | [Контрольные суммы](../dist/release/SHA256SUMS) · [Метаданные](../dist/release/release.json) |
| Чистая установка из архивов в отдельном каталоге | PASS | [Лог](../dist/evidence/consumer.log) · [Lockfile потребителя](../dist/evidence/consumer-package-lock.json) · [Результат](../dist/evidence/consumer-results.json) |
| Декларации UI и хранения, локальный round-trip, React SSR, CSS и фронтенд-сборка | PASS | [Тест потребителя](../tests/consumer/verify.mjs) · [Проверка типов серверного потребителя](../tests/consumer/server-types.ts) |
| Storybook и поведение Basic GUI | PASS | 11 примеров и 3 сценария в Chromium. Проверены четыре оболочки на 360/1440 px, фокус Dialog и мобильной навигации, клавиатура Tabs, состояния страниц. [Каталог](../dist/storybook/index.html) · [Снимки](../dist/evidence/browser/) |
| LocalStorage и RcloneStorage с локальным remote | PASS | 16/16 тестов на rclone v1.76.0, включая потоковую передачу, дедлайн и проверку доступа. [Лог](../dist/evidence/storage-contract.log) · [Официальный дистрибутив](https://rclone.org/downloads/) |
| Облачный remote rclone | NOT TESTED | Проверенная конфигурация облачного remote не передавалась. |
| Профиль YourDash `/profile` | PASS для кнопок и карточки | Два архива совпадают побайтово с комплектом. Сборка из архива в отдельной копии и 119 тестов прошли. Сценарий 390/1440 px записан. [Отчёт пилота](../../engineering/docs/products/yourdash/profile.md) · [Trace 390 px](../../engineering/docs/products/yourdash/evidence/pilot-390.zip) |
| Замена оболочки профиля на AppShell, задача 7 | PASS на SDK 1.0.0 | Профиль использует AppShell, Card и Button из переносимых архивов. В Chromium на 390 и 1440 px подтверждены единственные навигация и основной landmark, роль и переходы туда и обратно, доступный фокус и тема. [Отчёт и трассы](../../engineering/docs/products/yourdash/sdk-final.md) |
| Карта и загрузка доски YourTask | PASS для статического разбора | [Карта](../../engineering/docs/products/yourtask/overview.md) · [Сценарий](../../engineering/docs/products/yourtask/flows/board-loading.md) · [Проверяемый срез исходников](../../engineering/docs/products/yourtask/source-files.sha256). Браузерный прогон YourTask отдельно не выполнялся. |
| GitHub Actions и черновик Release | NOT RUN | [Workflow](../.github/workflows/sdk.yml) подготовлен локально. Пуш, тег и удалённый запуск не выполнялись. У локального SDK ещё нет первого commit, поле `commit` в локальном комплекте равно `null`. |

Для просмотра Storybook запустите `pnpm exec vite preview --outDir dist/storybook --host 127.0.0.1` из shared-sdk. Откройте trace пилота командой `pnpm exec playwright show-trace ../engineering/docs/products/yourdash/evidence/app-shell/pilot-390.zip`.
