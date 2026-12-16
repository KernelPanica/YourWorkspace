<p align="center">
  <img src=".github/assets/yourworkspace.svg" alt="YourWorkspace — независимые сервисы и общий SDK" width="100%">
</p>

<p align="center">
  <a href="https://kernelpanica.github.io/YourWorkspace/">Документация</a> ·
  <a href="https://kernelpanica.github.io/YourWorkspace/atlas.html">Атлас экранов</a> ·
  <a href="https://kernelpanica.github.io/YourWorkspace/engineering/">Архитектура и C4</a> ·
  <a href="sdk/">Исходники SDK</a>
</p>

# Рабочее пространство под вашу команду

**YourWorkspace объединяет людей, задачи, знания и аналитику.** Четыре сервиса устанавливаются отдельно и подключаются друг к другу через API и единый вход. Выберите нужные продукты и настройте их под свою инфраструктуру.

<table>
<tr>
<td width="50%" valign="top">
<img src=".github/assets/yourspace.svg" width="36" alt="YourSpace">
<h3>YourSpace</h3>
<p>Аккаунты, справочник коллег и единый вход. Профили людей, настройки доступа и общая точка авторизации для подключённых продуктов.</p>
<a href="https://github.com/KernelPanica/YourSpace">Репозиторий</a> · <a href="https://kernelpanica.github.io/YourWorkspace/products/yourspace.html">Обзор</a>
</td>
<td width="50%" valign="top">
<img src=".github/assets/yourtask.svg" width="36" alt="YourTask">
<h3>YourTask</h3>
<p>Задачи, пространства и доски. Настраиваемые рабочие процессы, схемы статусов, спринты и сохранённые фильтры TQL помогают организовать работу команды.</p>
<a href="https://github.com/KernelPanica/YourTask">Репозиторий</a> · <a href="https://kernelpanica.github.io/YourWorkspace/products/yourtask.html">Обзор</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src=".github/assets/yourwiki.svg" width="36" alt="YourWiki">
<h3>YourWiki</h3>
<p>Документы и файлы с историей изменений и правами доступа. Markdown, офисные документы и подключаемые хранилища позволяют собрать знания команды в одном месте.</p>
<a href="https://github.com/KernelPanica/yourwiki">Репозиторий</a> · <a href="https://kernelpanica.github.io/YourWorkspace/products/yourwiki.html">Обзор</a>
</td>
<td width="50%" valign="top">
<img src=".github/assets/yourdash.svg" width="36" alt="YourDash">
<h3>YourDash</h3>
<p>Панели, отчёты и представления данных. Подключайте источники и смотрите на работу команды через показатели, загрузку и временные шкалы.</p>
<a href="https://github.com/KernelPanica/YourDash">Репозиторий</a> · <a href="https://kernelpanica.github.io/YourWorkspace/products/yourdash.html">Обзор</a>
</td>
</tr>
</table>

## Соберите нужную установку

У каждого продукта свой образ, конфигурация и постоянные данные. Для запуска используется Docker Compose v2. Готовые образы позволяют эксплуатировать сервисы без исходников на сервере.

| Вариант | Когда выбрать |
| --- | --- |
| `standalone` | Нужен один продукт. В Task, Wiki и Dash способ входа задаётся в Compose. |
| `space-dependant` | У команды уже есть YourSpace. Подключите к нему отдельное приложение. |
| `full-workspace` | Нужна вся экосистема. [Общий Compose](deploy/) запускает четыре приложения с PostgreSQL и Redis. |

[Релизы Space](https://github.com/KernelPanica/YourSpace/releases/latest) · [Task](https://github.com/KernelPanica/YourTask/releases/latest) · [Wiki](https://github.com/KernelPanica/yourwiki/releases/latest) · [Dash](https://github.com/KernelPanica/YourDash/releases/latest)

Каждый релиз содержит `images.json` с адресами образов в GHCR и точными SHA-256. Для доступа к закрытым пакетам Space и Dash понадобятся права на чтение. В комплекте полной установки образ обновляемого приложения привязан к конкретному выпуску. Версии остальных сервисов задаются отдельно. Цвет интерфейса пользователь выбирает в личных настройках.

Продукты подключаются к YourSpace для единого входа. Для самостоятельной установки используйте поддерживаемый продуктом режим авторизации или совместимый внешний SSO. Настройки БД, сессий, кэша и хранилищ описаны в комплекте конкретной версии продукта.

```mermaid
flowchart LR
  People["YourSpace<br/>Люди и единый вход"]
  Tasks["YourTask<br/>Задачи и процессы"]
  Knowledge["YourWiki<br/>Документы и знания"]
  Insights["YourDash<br/>Панели и отчёты"]
  SDK["YourWorkspace SDK<br/>Общие интерфейсы и механизмы"]
  People -.-> Tasks
  People -.-> Knowledge
  People -.-> Insights
  Tasks -.-> Insights
  SDK --> People
  SDK --> Tasks
  SDK --> Knowledge
  SDK --> Insights
```

Пунктирные связи включаются конфигурацией установки. Для первого запуска откройте README выбранного продукта и используйте его `.env.example` и Compose-файл из одного выпуска. Укажите публичный HTTPS-адрес, создайте собственные секреты и проверьте резервное копирование до обновления рабочей установки.

## Один SDK для четырёх продуктов

В каталоге [sdk/](sdk/) находится общий конструктор YourWorkspace. Здесь живут повторно используемые компоненты, функции, контракты и рабочие примеры. Исправление общей формы, баннера или механизма входа можно перенести во все использующие его продукты.

| Часть SDK | Что уже можно использовать |
| --- | --- |
| [UI](sdk/packages/ui/) | Оболочка приложения, формы создания записей, диалоги, списки, хлебные крошки и баннеры |
| [Markdown](sdk/packages/markdown-editor/) | Общий редактор для описаний, документов и профилей |
| [Вход](sdk/packages/auth-ui/) и [навигация](sdk/packages/shell-ui/) | Страница авторизации, переключение сервисов, профиль и выход |
| [Цвета](sdk/docs/palette.md) | Пять акцентов в личных настройках, светлый и тёмный режимы, общие токены |
| [Серверные механизмы](sdk/docs/mechanisms.md) | Правила сессий, API-ключи, PostgreSQL, обслуживание и обработка ошибок |
| [Хранение](sdk/docs/storage-contract.md) | Потоковое чтение и запись, локальные файлы и rclone |
| [Кэш](sdk/packages/cache/) | Встроенное хранилище или Redis-совместимый сервис |
| [Updater](sdk/updater/) | Общий шаблон обновления с просмотром изменений и подтверждением администратора |

**Начните с [руководства конструктора](sdk/docs/sdk-guide.md) и [примеров](sdk/examples/).** Перед добавлением новой общей функции проверьте [каталог компонентов](sdk/scripts/component-catalog.mjs) и [контракты механизмов](sdk/docs/mechanisms.md).

Для разработки SDK нужны Node.js 24+ и pnpm 11.25.0.

```sh
cd sdk
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm run build
pnpm run test:tokens
pnpm run test:ui
```

Исходники SDK находятся в этом репозитории. Готовые продукты хранят свои зависимости и собираются в собственных репозиториях. Уведомления о лицензиях шрифтов и сторонних компонентов входят в соответствующие пакеты SDK.

## Документация, которую можно читать с телефона

- [Сайт YourWorkspace](https://kernelpanica.github.io/YourWorkspace/) с обзорами продуктов.
- [Атлас экранов](https://kernelpanica.github.io/YourWorkspace/atlas.html) для знакомства с интерфейсом.
- [Инженерный справочник](https://kernelpanica.github.io/YourWorkspace/engineering/) с картами C4 и документацией общих механизмов.
- [Исходники документации продуктов](products/) для предложений и исправлений.

GitHub Pages публикует подготовленную документацию из разрешённого набора файлов. Исходники SDK, зависимости, тестовые прогоны и рабочие данные в сайт документации не включаются.
