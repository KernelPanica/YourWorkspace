# Basic GUI v0.1

Публичный импорт `@yourworkspace/ui`, стили импортируются один раз в точке входа.

```tsx
import { AppShell, Button, Card, ListPage, SettingsPage } from "@yourworkspace/ui";
import "@yourworkspace/tokens/styles.css";
import "@yourworkspace/ui/styles.css";
```

| Экспорт | Стабильный контракт |
| --- | --- |
| `AppShell` | `productName: string`, `navigation: readonly NavigationItem[]`, `children: ReactNode`. Опционально `brand`, `headerActions`, `navigationLabel`, `menuLabel`, `skipLabel`. |
| `NavigationItem` | `id: string`, `label: string`, опционально `href: string`, `active: boolean`, `icon: ReactNode`, `onSelect: () => void`. Потребитель управляет адресами и состоянием навигации. |
| `Button` | Нативные свойства кнопки, `variant?: "primary" \| "secondary" \| "ghost" \| "danger"`, `loading?: boolean`. По умолчанию `type="button"`. |
| `Card` | Нативные свойства `section`, `title?: string`, `children?: ReactNode`, `actions?: ReactNode`. |
| `ListPage`, `SettingsPage` | `title: string`, опциональные `description`, `actions`, `children`, `state?: PageState`. |
| `PageState` | `{ kind: "empty" \| "loading" \| "error" \| "forbidden"; title: string; description?: string; action?: ReactNode }`. Готовая страница опускает `state`. |

Пример оболочки

```tsx
<AppShell productName="YourDash" navigation={[{ id: "home", label: "Обзор", href: "/", active: true }]}>
  <ListPage title="Обзор">
    <Card title="Текущая работа"><Button variant="secondary">Открыть</Button></Card>
  </ListPage>
</AppShell>
```

Оболочка и шаблоны принимают данные продукта через свойства. Приложение сохраняет собственную маршрутизацию, проверки доступа и API. React и React DOM остаются peer-зависимостями. Пространство имён CSS компонентов — `yws-`, переменных — `--yws-`. Пакеты предназначены для браузерной сборки и поддерживают серверный рендер начальной разметки.

Публичные импорты строятся из файлов `dist`. Архивы v0.1.0 используются при независимой установке. Этот контракт опубликован до завершения реализации, чтобы пилот мог подготовить интеграцию.

## Установка в пилот

Архивы для интеграции уже лежат в `shared-sdk/dist/release/`. Скопируйте
`yourworkspace-tokens-0.1.0.tgz` и `yourworkspace-ui-0.1.0.tgz` в
`vendor/sdk/` потребителя и установите их одной командой из его checkout.

```sh
npm install --save-exact ./vendor/sdk/yourworkspace-tokens-0.1.0.tgz ./vendor/sdk/yourworkspace-ui-0.1.0.tgz
```

В lockfile сохраняются ссылки на локальные архивы относительно потребителя.
Для состояния темы на поддереве можно задать `data-yws-theme="light"` или
`data-yws-theme="dark"`. Без атрибута применяется светлая тема, а `data-theme="dark"` на корневом элементе
также поддерживается для YourTask-подобного переключателя. IBM Plex Sans нужно
подключить в приложении для латиницы, если этого ещё не сделано. Для кириллицы
`@yourworkspace/tokens/styles.css` поставляет локальный Raleway. При отсутствии шрифта
используется системный fallback.

## Компоненты форм и состояний

| Экспорт | Публичные свойства и поведение |
| --- | --- |
| `TextField`, `Select` | Нативные свойства поля, `label`, `hint?`, `error?`. Ошибка связана с полем через ARIA. У Select варианты задаются нативными `option`. |
| `Checkbox` | Нативные свойства checkbox и видимая `label`. |
| `Dialog` | `open`, `onClose`, `title`, `children?`, `actions?`, `closeLabel?`, `className?`. Событие Escape вызывает `onClose`, закрытие возвращает фокус к открывшему элементу. |
| `Tabs` | Управляемые `value`, `onChange`, `label`, `items` с полями `id`, `label`, `content`, `disabled?`. Стрелки, Home и End перемещают фокус. |
| `Menu` | `label`, `items` с полями `id`, `label`, `href?`, `onSelect?`, `disabled?`. Использует нативное раскрытие. |
| `Badge` | Нативные свойства span и `tone?: "neutral" \| "info" \| "success" \| "warning" \| "danger"`. |
| `Table` | Нативные свойства таблицы, обязательный `caption` и нативная разбивка на строки и ячейки. |

Сборка и пилот проверены с React 19.3.1. React 18.3 допускается диапазоном peer-зависимостей, отдельный прогон с ним не проводился.
