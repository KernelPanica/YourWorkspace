var e=e=>{switch(e){case`index`:return`---
title: "Экосистема четырёх подтверждённых продуктов"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  Yourdash@{ shape: rectangle, label: "YourDash" }
  Yourspace@{ shape: rectangle, label: "YourSpace" }
  Yourtask@{ shape: rectangle, label: "YourTask" }
  Smtp@{ shape: rectangle, label: "SMTP доставки писем" }
  Yourwiki@{ shape: rectangle, label: "YourWiki" }
  Google@{ shape: rectangle, label: "Google Identity / Drive" }
  OfficeEngine@{ shape: rectangle, label: "Офисный движок" }
  Rclone@{ shape: rectangle, label: "rclone / файловый backend" }
  Colleague -. "\`[...]\`" .-> Yourspace
  Colleague -. "\`Работает с задачами и пространствами\`" .-> Yourtask
  Yourspace -. "\`profile-org:read, viewer и target\`" .-> Yourtask
  Yourtask -. "\`[...]\`" .-> Yourspace
  Colleague -. "\`Открывает документы\`" .-> Yourwiki
  Yourtask -. "\`Приватные метаданные от имени участника\`" .-> Yourwiki
  Yourwiki -. "\`[...]\`" .-> Yourspace
  Colleague -. "\`[...]\`" .-> Yourdash
  Yourdash -. "\`[...]\`" .-> Yourspace
  Yourdash -. "\`[...]\`" .-> Yourtask
  Yourdash -. "\`Переключатель сервиса: YourWiki\`" .-> Yourwiki
  Yourspace -. "\`[...]\`" .-> Google
  Yourwiki -. "\`Drive API и права исходника\`" .-> Google
  Yourspace -. "\`[...]\`" .-> Smtp
  Yourwiki -. "\`Сессия редактирования\`" .-> OfficeEngine
  Yourwiki -. "\`Обмен с файловым провайдером\`" .-> Rclone
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,Yourdash,Yourspace,Yourtask,Smtp,Yourwiki,Google,OfficeEngine,Rclone primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourspace`:return`---
title: "YourSpace — аккаунт и профиль"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  Yourwiki@{ shape: rectangle, label: "YourWiki" }
  Yourdash@{ shape: rectangle, label: "YourDash" }
  YourtaskPageMap@{ shape: rectangle, label: "YourTask · пользовательские страницы" }
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.App@{ shape: rectangle, label: "Fastify и серверные страницы" }
    Yourspace.Backup@{ shape: rectangle, label: "Резервное копирование" }
    Yourspace.Assets@{ shape: rectangle, label: "Локальные CSS и JS" }
    Yourspace.Database@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  end
  Google@{ shape: rectangle, label: "Google Identity / Drive" }
  Smtp@{ shape: rectangle, label: "SMTP доставки писем" }
  AccessSdk@{ shape: rectangle, label: "Шаблоны SDK в сборке продукта" }
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.ApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  end
  Colleague -. "\`Входит и открывает профиль\`" .-> Yourspace.App
  Yourwiki -. "\`[...]\`" .-> Yourspace.App
  Yourdash -. "\`[...]\`" .-> Yourspace.App
  YourtaskPageMap -. "\`Переход к YourSpace и обмен кода OIDC\`" .-> Yourspace.App
  Yourspace.App -. "\`[...]\`" .-> Yourspace.Database
  Yourspace.App -. "\`Выдача /static\`" .-> Yourspace.Assets
  Yourspace.Backup -. "\`Снимок и восстановление\`" .-> Yourspace.Database
  Yourspace.App -. "\`[...]\`" .-> Google
  Yourspace.App -. "\`[...]\`" .-> Smtp
  Yourspace.App -. "\`Использует на /API\`" .-> AccessSdk
  Yourspace.App -. "\`profile-org:read, viewer и target\`" .-> Yourtask.ApiIntegration
  Yourdash -. "\`Подписанные directory/work запросы\`" .-> Yourtask.ApiIntegration
  Yourtask.ApiIntegration -. "\`Обмен токена на audience yourwiki\`" .-> Yourspace.App
  Yourtask.ApiIntegration -. "\`Приватные метаданные от имени участника\`" .-> Yourwiki
  Yourwiki -. "\`Drive API и права исходника\`" .-> Google
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,Yourwiki,Yourdash,YourtaskPageMap,Yourspace.App,Yourspace.Backup,Yourspace.Assets,Google,Smtp,AccessSdk,Yourspace.Database,Yourtask.ApiIntegration primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourspace_profile`:return`---
title: "YourSpace — открытие профиля"
---
graph LR
  YourspaceAppProfile@{ shape: rectangle, label: "Профиль человека" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  YourspaceAppTaskOrg@{ shape: rectangle, label: "Клиент оргданных YourTask" }
  YourspaceAppHtml@{ shape: rectangle, label: "HTML, локализация и навигация" }
  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  YourtaskApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  YourspaceAppProfile -. "\`Context.require на каждом запросе\`" .-> YourspaceAppAccounts
  YourspaceAppProfile -. "\`Загрузка и маскирование профиля\`" .-> YourspaceAppDirectory
  YourspaceAppProfile -. "\`Опциональные оргданные\`" .-> YourspaceAppTaskOrg
  YourspaceAppProfile -. "\`Серверный HTML\`" .-> YourspaceAppHtml
  YourspaceAppAccounts -. "\`Пользователь, версия доступа и сессия\`" .-> YourspaceDatabase
  YourspaceAppDirectory -. "\`Профили и журнал просмотра\`" .-> YourspaceDatabase
  YourspaceAppTaskOrg -. "\`profile-org:read, viewer и target\`" .-> YourtaskApiIntegration
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourspaceAppProfile,YourspaceAppAccounts,YourspaceAppDirectory,YourspaceAppTaskOrg,YourspaceAppHtml,YourspaceDatabase,YourtaskApiIntegration primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask`:return`---
title: "YourTask — пространства и задачи"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  Yourdash@{ shape: rectangle, label: "YourDash" }
  YourtaskPageMap@{ shape: rectangle, label: "YourTask · пользовательские страницы" }
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.Web@{ shape: rectangle, label: "React SPA" }
    Yourtask.Api@{ shape: rectangle, label: "Fastify API" }
    Yourtask.Database@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
    Yourtask.Attachments@{ shape: rectangle, label: "Хранилище вложений" }
  end
  AccessSdk@{ shape: rectangle, label: "Шаблоны SDK в сборке продукта" }
  subgraph Yourwiki["\`YourWiki\`"]
    Yourwiki.ServerLinked@{ shape: rectangle, label: "Метаданные для внешних продуктов" }
  end
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.AppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
    Yourspace.AppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  end
  Colleague -. "\`Работает с задачами и пространствами\`" .-> Yourtask.Web
  Yourdash -. "\`Переключатель сервиса: YourTask\`" .-> Yourtask.Web
  Yourdash -. "\`Подписанные directory/work запросы\`" .-> Yourtask.Api
  YourtaskPageMap -. "\`Использует продуктовые данные YourTask\`" .-> Yourtask.Database
  YourtaskPageMap -. "\`Читает и сохраняет содержимое вложений по правам\`" .-> Yourtask.Attachments
  Yourtask.Web -. "\`[...]\`" .-> Yourtask.Api
  Yourtask.Api -. "\`[...]\`" .-> Yourtask.Database
  Yourtask.Api -. "\`Вложения через API\`" .-> Yourtask.Attachments
  Yourtask.Api -. "\`Использует на /API\`" .-> AccessSdk
  Yourtask.Api -. "\`[...]\`" .-> Yourspace.AppOidc
  Yourdash -. "\`[...]\`" .-> Yourspace.AppOidc
  YourtaskPageMap -. "\`Переход к YourSpace и обмен кода OIDC\`" .-> Yourspace.AppOidc
  Yourtask.Api -. "\`Общий справочник и события\`" .-> Yourspace.AppDirectory
  Yourdash -. "\`[...]\`" .-> Yourspace.AppDirectory
  Yourtask.Api -. "\`Приватные метаданные от имени участника\`" .-> Yourwiki.ServerLinked
  Yourwiki.ServerLinked -. "\`Приватная introspection для токена YourTask\`" .-> Yourspace.AppOidc
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,Yourdash,YourtaskPageMap,Yourtask.Web,Yourtask.Api,Yourtask.Database,Yourtask.Attachments,AccessSdk,Yourwiki.ServerLinked,Yourspace.AppOidc,Yourspace.AppDirectory primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_role_assignment`:return`---
title: "YourTask · Назначение ролей"
---
graph LR
  subgraph YourtaskWeb["\`React SPA\`"]
    YourtaskWeb.Roles@{ shape: rectangle, label: "Люди и роли" }
  end
  subgraph YourtaskApi["\`Fastify API\`"]
    YourtaskApi.Roles@{ shape: rectangle, label: "Назначение ролей" }
    YourtaskApi.Auth@{ shape: rectangle, label: "OIDC, cookie-сессия и права" }
    YourtaskApi.Checks@{ shape: rectangle, label: "Эффективные права" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskWeb.Roles -. "\`GET и PUT /api/v1/access/roles\`" .-> YourtaskApi.Roles
  YourtaskApi.Roles -. "\`Кто меняет назначения\`" .-> YourtaskApi.Auth
  YourtaskApi.Roles -. "\`Кем и где можно управлять\`" .-> YourtaskApi.Checks
  YourtaskApi.Roles -. "\`Атомарная запись изменений\`" .-> YourtaskDatabase
  YourtaskApi.Checks -. "\`Политика пространства и действующие роли\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskWeb.Roles,YourtaskApi.Roles,YourtaskApi.Auth,YourtaskApi.Checks,YourtaskDatabase primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_lane_creation`:return`---
title: "YourTask · От ячейки доски до карточки"
---
graph LR
  subgraph YourtaskWeb["\`React SPA\`"]
    YourtaskWeb.Board@{ shape: rectangle, label: "Страница доски" }
    YourtaskWeb.Lane@{ shape: rectangle, label: "Создание в дорожке" }
    YourtaskWeb.Drawer@{ shape: rectangle, label: "Карточка поверх доски" }
  end
  subgraph YourtaskApi["\`Fastify API\`"]
    YourtaskApi.Boards@{ shape: rectangle, label: "Загрузка доски и фильтр тикетов" }
    YourtaskApi.Tickets@{ shape: rectangle, label: "Тикеты, дерево, доски и TQL" }
    YourtaskApi.Checks@{ shape: rectangle, label: "Эффективные права" }
  end
  YourtaskWeb.Board -. "\`Место создания\`" .-> YourtaskWeb.Lane
  YourtaskWeb.Board -. "\`Открытие карточки\`" .-> YourtaskWeb.Drawer
  YourtaskWeb.Lane -. "\`POST /api/v1/boards/:id/tickets\`" .-> YourtaskApi.Boards
  YourtaskWeb.Drawer -. "\`Содержимое, статус, связи и комментарии\`" .-> YourtaskApi.Tickets
  YourtaskApi.Boards -. "\`TQL и full-доступ на карточки\`" .-> YourtaskApi.Tickets
  YourtaskApi.Boards -. "\`Условия видимости и перемещения\`" .-> YourtaskApi.Checks
  YourtaskApi.Tickets -. "\`Доступ к карточке и отдельным действиям\`" .-> YourtaskApi.Checks
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskWeb.Board,YourtaskWeb.Lane,YourtaskWeb.Drawer,YourtaskApi.Boards,YourtaskApi.Tickets,YourtaskApi.Checks primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_access_upgrade`:return`---
title: "YourTask · Первый запуск и последующие изменения прав"
---
graph LR
  subgraph YourtaskApi["\`Fastify API\`"]
    YourtaskApi.Roles@{ shape: rectangle, label: "Назначение ролей" }
    YourtaskApi.Bootstrap@{ shape: rectangle, label: "Обновление данных при запуске" }
    YourtaskApi.Checks@{ shape: rectangle, label: "Эффективные права" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskApi.Roles -. "\`Кем и где можно управлять\`" .-> YourtaskApi.Checks
  YourtaskApi.Bootstrap -. "\`Изменения схемы и отметки переноса\`" .-> YourtaskDatabase
  YourtaskApi.Roles -. "\`Атомарная запись изменений\`" .-> YourtaskDatabase
  YourtaskApi.Checks -. "\`Политика пространства и действующие роли\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskApi.Roles,YourtaskApi.Bootstrap,YourtaskApi.Checks,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_spaces`:return`---
title: "YourTask — загрузка пространств"
---
graph LR
  subgraph YourtaskWeb["\`React SPA\`"]
    YourtaskWeb.Board@{ shape: rectangle, label: "Страница доски" }
    YourtaskWeb.Spaces@{ shape: rectangle, label: "Страница пространств" }
    YourtaskWeb.Lane@{ shape: rectangle, label: "Создание в дорожке" }
    YourtaskWeb.Drawer@{ shape: rectangle, label: "Карточка поверх доски" }
    YourtaskWeb.Hooks@{ shape: rectangle, label: "API hooks и обработка загрузки" }
    YourtaskWeb.Roles@{ shape: rectangle, label: "Люди и роли" }
  end
  subgraph YourtaskApi["\`Fastify API\`"]
    YourtaskApi.Spaces@{ shape: rectangle, label: "Пространства и шаблоны" }
    YourtaskApi.Auth@{ shape: rectangle, label: "OIDC, cookie-сессия и права" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskWeb.Board -. "\`Место создания\`" .-> YourtaskWeb.Lane
  YourtaskWeb.Board -. "\`Открытие карточки\`" .-> YourtaskWeb.Drawer
  YourtaskWeb.Board -. "\`useMe и useBoard\`" .-> YourtaskWeb.Hooks
  YourtaskWeb.Spaces -. "\`useSpaces и mutation\`" .-> YourtaskWeb.Hooks
  YourtaskWeb.Hooks -. "\`HTTP /api/v1/spaces\`" .-> YourtaskApi.Spaces
  YourtaskApi.Spaces -. "\`Доступ к пространству и роль\`" .-> YourtaskApi.Auth
  YourtaskApi.Spaces -. "\`Настройки пространства\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskWeb.Board,YourtaskWeb.Spaces,YourtaskWeb.Lane,YourtaskWeb.Drawer,YourtaskWeb.Hooks,YourtaskWeb.Roles,YourtaskApi.Spaces,YourtaskApi.Auth,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_board`:return`---
title: "YourTask — загрузка доски"
---
graph LR
  YourtaskWebBoard@{ shape: rectangle, label: "Страница доски" }
  YourtaskWebHooks@{ shape: rectangle, label: "API hooks и обработка загрузки" }
  YourtaskApiBoards@{ shape: rectangle, label: "Загрузка доски и фильтр тикетов" }
  YourtaskApiAuth@{ shape: rectangle, label: "OIDC, cookie-сессия и права" }
  YourtaskApiTickets@{ shape: rectangle, label: "Тикеты, дерево, доски и TQL" }
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskWebBoard -. "\`useMe и useBoard\`" .-> YourtaskWebHooks
  YourtaskWebHooks -. "\`HTTP /api/v1/boards/:id\`" .-> YourtaskApiBoards
  YourtaskApiBoards -. "\`requireAuth и объектные права\`" .-> YourtaskApiAuth
  YourtaskApiBoards -. "\`TQL и full-доступ на карточки\`" .-> YourtaskApiTickets
  YourtaskApiBoards -. "\`Настройки доски, WIP и prefs\`" .-> YourtaskDatabase
  YourtaskApiTickets -. "\`Тикеты, права и история\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskWebBoard,YourtaskWebHooks,YourtaskApiBoards,YourtaskApiAuth,YourtaskApiTickets,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourwiki`:return`---
title: "YourWiki — документы, ACL и интеграции"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  Yourtask@{ shape: rectangle, label: "YourTask" }
  Yourdash@{ shape: rectangle, label: "YourDash" }
  subgraph Yourwiki["\`YourWiki\`"]
    Yourwiki.Web@{ shape: rectangle, label: "React web и редакторы" }
    Yourwiki.Server@{ shape: rectangle, label: "Fastify API" }
    Yourwiki.Database@{ shape: rectangle, label: "БД метаданных и ACL · SQLite или PostgreSQL" }
    Yourwiki.Blobs@{ shape: rectangle, label: "Локальные blobs" }
  end
  Google@{ shape: rectangle, label: "Google Identity / Drive" }
  OfficeEngine@{ shape: rectangle, label: "Офисный движок" }
  Rclone@{ shape: rectangle, label: "rclone / файловый backend" }
  AccessSdk@{ shape: rectangle, label: "Шаблоны SDK в сборке продукта" }
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.AppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
    Yourspace.AppApiTokens@{ shape: rectangle, label: "Внешний API-токен суперадмина" }
  end
  Colleague -. "\`Открывает документы\`" .-> Yourwiki.Web
  Yourtask -. "\`Приватные метаданные от имени участника\`" .-> Yourwiki.Server
  Yourdash -. "\`Переключатель сервиса: YourWiki\`" .-> Yourwiki.Web
  Yourwiki.Web -. "\`HTTP чтение и изменение документа\`" .-> Yourwiki.Server
  Yourwiki.Server -. "\`[...]\`" .-> Yourwiki.Database
  Yourwiki.Server -. "\`Контент по разрешениям\`" .-> Yourwiki.Blobs
  Yourwiki.Server -. "\`Drive API и права исходника\`" .-> Google
  Yourwiki.Server -. "\`Сессия редактирования\`" .-> OfficeEngine
  Yourwiki.Server -. "\`Обмен с файловым провайдером\`" .-> Rclone
  Yourwiki.Server -. "\`Использует на /API\`" .-> AccessSdk
  Yourtask -. "\`[...]\`" .-> Yourspace.AppOidc
  Yourwiki.Server -. "\`[...]\`" .-> Yourspace.AppOidc
  Yourdash -. "\`[...]\`" .-> Yourspace.AppOidc
  Yourwiki.Server -. "\`Проверка внешнего токена по операции\`" .-> Yourspace.AppApiTokens
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,Yourtask,Yourdash,Yourwiki.Web,Yourwiki.Server,Yourwiki.Database,Yourwiki.Blobs,Google,OfficeEngine,Rclone,AccessSdk,Yourspace.AppOidc,Yourspace.AppApiTokens primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourwiki_document`:return`---
title: "YourWiki — чтение документа"
---
graph LR
  YourwikiWebApiClient@{ shape: rectangle, label: "Клиент HTTP и session fence" }
  YourwikiServerLinked@{ shape: rectangle, label: "Метаданные для внешних продуктов" }
  YourwikiServerAuth@{ shape: rectangle, label: "Вход через YourSpace или внешний OIDC" }
  YourwikiServerDocuments@{ shape: rectangle, label: "Документы и проверка доступа" }
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  YourwikiDatabase@{ shape: rectangle, label: "БД метаданных и ACL · SQLite или PostgreSQL" }
  YourwikiBlobs@{ shape: rectangle, label: "Локальные blobs" }
  YourwikiWebApiClient -. "\`HTTP чтение и изменение документа\`" .-> YourwikiServerDocuments
  YourwikiServerDocuments -. "\`Метаданные и ACL\`" .-> YourwikiDatabase
  YourwikiServerLinked -. "\`Identity mapping и ACL\`" .-> YourwikiDatabase
  YourwikiServerDocuments -. "\`Контент по разрешениям\`" .-> YourwikiBlobs
  YourwikiServerAuth -. "\`OIDC, UserInfo и обновление\`" .-> YourspaceAppOidc
  YourwikiServerLinked -. "\`Приватная introspection для токена YourTask\`" .-> YourspaceAppOidc
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourwikiWebApiClient,YourwikiServerLinked,YourwikiServerAuth,YourwikiServerDocuments,YourspaceAppOidc,YourwikiDatabase,YourwikiBlobs primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash`:return`---
title: "YourDash — шлюз каталога и аналитики"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph Yourdash["\`YourDash\`"]
    Yourdash.Frontend@{ shape: rectangle, label: "Страницы портала и аналитики" }
    Yourdash.Gateway@{ shape: rectangle, label: "Fastify gateway" }
    Yourdash.Preferences@{ shape: rectangle, label: "Параметры вкладки и браузера" }
    Yourdash.Sessions@{ shape: rectangle, label: "Хранилище сессий установки" }
  end
  AccessSdk@{ shape: rectangle, label: "Шаблоны SDK в сборке продукта" }
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.ApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  end
  Yourwiki@{ shape: rectangle, label: "YourWiki" }
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.AppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
    Yourspace.AppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  end
  Colleague -. "\`Смотрит каталог и аналитику\`" .-> Yourdash.Frontend
  Yourdash.Frontend -. "\`[...]\`" .-> Yourdash.Gateway
  Yourdash.Frontend -. "\`[...]\`" .-> Yourdash.Preferences
  Yourdash.Gateway -. "\`[...]\`" .-> Yourdash.Frontend
  Yourdash.Gateway -. "\`[...]\`" .-> Yourdash.Sessions
  Yourdash.Frontend -. "\`Переключатель сервиса: YourWiki\`" .-> Yourwiki
  Yourdash.Gateway -. "\`Использует на /API\`" .-> AccessSdk
  Yourdash.Gateway -. "\`[...]\`" .-> Yourspace.AppOidc
  Yourwiki -. "\`[...]\`" .-> Yourspace.AppOidc
  Yourdash.Gateway -. "\`Данные каталога в разрешённой области\`" .-> Yourspace.AppDirectory
  Yourdash.Gateway -. "\`Подписанные directory/work запросы\`" .-> Yourtask.ApiIntegration
  Yourtask.ApiIntegration -. "\`Приватные метаданные от имени участника\`" .-> Yourwiki
  Yourtask.ApiIntegration -. "\`Обмен токена на audience yourwiki\`" .-> Yourspace.AppOidc
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,Yourdash.Frontend,Yourdash.Gateway,Yourdash.Preferences,Yourdash.Sessions,AccessSdk,Yourtask.ApiIntegration,Yourwiki,Yourspace.AppOidc,Yourspace.AppDirectory primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_profile`:return`---
title: "YourDash — профиль и сеансы"
---
graph LR
  YourdashFrontendProfile@{ shape: rectangle, label: "Настройки профиля и сеансов" }
  subgraph YourdashGateway["\`Fastify gateway\`"]
    YourdashGateway.Rendering@{ shape: rectangle, label: "Выдача и адаптация HTML" }
    YourdashGateway.Auth@{ shape: rectangle, label: "OIDC и текущая сессия" }
  end
  YourdashPreferences@{ shape: rectangle, label: "Параметры вкладки и браузера" }
  YourdashSessions@{ shape: rectangle, label: "Хранилище сессий установки" }
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  YourdashGateway.Auth -. "\`Capability cookie и зашифрованный токен\`" .-> YourdashSessions
  YourdashFrontendProfile -. "\`Настройки интерфейса и подсказок\`" .-> YourdashPreferences
  YourdashGateway.Auth -. "\`OIDC, UserInfo и обновление\`" .-> YourspaceAppOidc
  YourdashFrontendProfile -. "\`GET sessions и POST revoke с CSRF\`" .-> YourdashGateway
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendProfile,YourdashGateway.Rendering,YourdashPreferences,YourdashGateway.Auth,YourdashSessions,YourspaceAppOidc primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_directory`:return`---
title: "YourDash — загрузка справочника"
---
graph LR
  YourdashGatewayAuth@{ shape: rectangle, label: "OIDC и текущая сессия" }
  YourdashGatewayDelegation@{ shape: rectangle, label: "Подписанные запросы в YourTask" }
  YourdashGatewayRendering@{ shape: rectangle, label: "Выдача и адаптация HTML" }
  YourdashFrontendDirectory@{ shape: rectangle, label: "Живой справочник" }
  YourdashSessions@{ shape: rectangle, label: "Хранилище сессий установки" }
  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  YourtaskApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  YourdashGatewayAuth -. "\`Capability cookie и зашифрованный токен\`" .-> YourdashSessions
  YourdashGatewayDelegation -. "\`Подписанные directory/work запросы\`" .-> YourtaskApiIntegration
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashGatewayAuth,YourdashGatewayDelegation,YourdashGatewayRendering,YourdashFrontendDirectory,YourdashSessions,YourspaceAppDirectory,YourtaskApiIntegration primary
  linkStyle 0,1 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`integrated_identity_ui`:return`---
title: "Встроенный вход и приглашения отдельной установки"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph IntegratedIdentity["\`Локальные аккаунты установки\`"]
    IntegratedIdentity.Login@{ shape: rectangle, label: "Вход и вторая проверка" }
    IntegratedIdentity.Registration@{ shape: rectangle, label: "Регистрация по приглашению" }
    IntegratedIdentity.Invitations@{ shape: rectangle, label: "Локальные аккаунты · /identity/admin" }
    IntegratedIdentity.Account@{ shape: rectangle, label: "Аккаунт и безопасность" }
    IntegratedIdentity.IdentityData@{ shape: rectangle, label: "База аккаунтов установки" }
  end
  Colleague -. "\`Войти в установленный продукт\`" .-> IntegratedIdentity.Login
  Colleague -. "\`Открыть ссылку-приглашение\`" .-> IntegratedIdentity.Registration
  IntegratedIdentity.Login -. "\`Администратор провайдера\`" .-> IntegratedIdentity.Invitations
  IntegratedIdentity.Invitations -. "\`Создать или отозвать приглашение\`" .-> IntegratedIdentity.IdentityData
  IntegratedIdentity.Registration -. "\`Открыть свой аккаунт\`" .-> IntegratedIdentity.Account
  IntegratedIdentity.Registration -. "\`Проверить приглашение и создать аккаунт\`" .-> IntegratedIdentity.IdentityData
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,IntegratedIdentity.Login,IntegratedIdentity.Registration,IntegratedIdentity.Invitations,IntegratedIdentity.Account,IntegratedIdentity.IdentityData primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wiki_sso_outage`:return`---
title: "YourWiki · сбой SSO при открытом редакторе"
---
graph LR
  YourwikiWebApiClient@{ shape: rectangle, label: "Клиент HTTP и session fence" }
  YourwikiServer@{ shape: rectangle, label: "Fastify API" }
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  AccessSdkWarning@{ shape: rectangle, label: "Проверка сеанса и плашка ошибки" }
  Colleague@{ shape: rectangle, label: "Участник команды" }
  YourwikiWebDocument@{ shape: rectangle, label: "Экран документа" }
  YourwikiWebApiClient -. "\`GET /api/session/heartbeat\`" .-> YourwikiServer
  YourwikiServer -. "\`Проверяет доступность провайдера\`" .-> YourspaceAppOidc
  YourwikiServer -. "\`503 и время окончания сеанса\`" .-> YourwikiWebApiClient
  YourwikiWebApiClient -. "\`Показывает Banner ошибки и оставшееся время\`" .-> AccessSdkWarning
  Colleague -. "\`До истечения срока может сохранить при доступной Wiki\`" .-> YourwikiWebDocument
  AccessSdkWarning -. "\`Срок истёк: останавливает запись, оставляет текст для копирования\`" .-> YourwikiWebDocument
  Colleague -. "\`После перезагрузки требуется новый вход\`" .-> YourwikiServer
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourwikiWebApiClient,YourwikiServer,YourspaceAppOidc,AccessSdkWarning,Colleague,YourwikiWebDocument primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_entry`:return`---
title: "YourDash — вход, доступ и выбор оболочки"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Entry@{ shape: rectangle, label: "Вход в маршруты YourDash" }
        Yourdash.Frontend.Screens.Nav@{ shape: rectangle, label: "Портал и продуктовая навигация" }
        Yourdash.Frontend.Screens.Waiting@{ shape: rectangle, label: "Ожидание интеграции YourTask" }
      end
      subgraph Yourdash.Frontend.DemoPages["\`Демо и автономный YourDash\`"]
        Yourdash.Frontend.DemoPages.Shell@{ shape: rectangle, label: "Переключение демо-экранов" }
      end
    end
    subgraph Yourdash.Gateway["\`Fastify gateway\`"]
      Yourdash.Gateway.PageAccess@{ shape: rectangle, label: "Маршрут и допуск страницы" }
      Yourdash.Gateway.Auth@{ shape: rectangle, label: "OIDC и текущая сессия" }
      Yourdash.Gateway.PageAuth@{ shape: rectangle, label: "Переход на вход и callback" }
    end
  end
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.AppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  end
  Colleague -. "\`Открывает / или один из шести адресов\`" .-> Yourdash.Frontend.Screens.Entry
  Yourdash.Frontend.Screens.Entry -. "\`GET /gant или целевой маршрут после 303\`" .-> Yourdash.Gateway.PageAccess
  Yourdash.Gateway.PageAccess -. "\`Проверяет локальный сеанс и активный статус в YourSpace\`" .-> Yourdash.Gateway.Auth
  Yourdash.Gateway.PageAccess -. "\`Без сеанса: 303 с returnTo\`" .-> Yourdash.Gateway.PageAuth
  Yourdash.Gateway.PageAuth -. "\`Callback: cookie и переход на проверенный returnTo\`" .-> Yourdash.Frontend.Screens.Entry
  Yourdash.Gateway.Auth -. "\`OIDC, UserInfo и обновление\`" .-> Yourspace.AppOidc
  Yourdash.Gateway.PageAuth -. "\`OIDC Authorization Code + PKCE, обмен кода и UserInfo\`" .-> Yourspace.AppOidc
  Yourdash.Gateway.PageAccess -. "\`Portal HTML и атрибуты роли и интеграции\`" .-> Yourdash.Frontend.Screens.Nav
  Yourdash.Frontend.Screens.Nav -. "\`Без work: показывает ожидание обычному зрителю\`" .-> Yourdash.Frontend.Screens.Waiting
  Yourdash.Gateway.PageAccess -. "\`superadmin без work: прежняя оболочка, только для workspacePaths\`" .-> Yourdash.Frontend.DemoPages.Shell
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,Yourdash.Frontend.Screens.Entry,Yourdash.Gateway.PageAccess,Yourdash.Gateway.Auth,Yourdash.Gateway.PageAuth,Yourdash.Frontend.Screens.Nav,Yourdash.Frontend.Screens.Waiting,Yourdash.Frontend.DemoPages.Shell,Yourspace.AppOidc primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_gantt`:return`---
title: "YourDash — демо-Гант"
---
graph LR
  YourdashFrontendDemoPagesShell@{ shape: rectangle, label: "Переключение демо-экранов" }
  YourdashFrontendDemoPagesGantt@{ shape: rectangle, label: "Демо-Гант" }
  YourdashFrontendDemoPagesFixtures@{ shape: rectangle, label: "Встроенные данные и локальный ODS" }
  YourdashFrontendDemoPagesOverlays@{ shape: rectangle, label: "Демо-карточки и панели планирования" }
  YourdashFrontendDemoPagesBrowserStore@{ shape: rectangle, label: "Демо-состояние в браузере" }
  YourdashFrontendDemoPagesShell -. "\`Гант: вкладка или /gant в защищённом демо\`" .-> YourdashFrontendDemoPagesGantt
  YourdashFrontendDemoPagesGantt -. "\`Читает локальные задачи и выборки\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesGantt -. "\`Сохраняет правки, снимки, настройки и позицию шкалы\`" .-> YourdashFrontendDemoPagesBrowserStore
  YourdashFrontendDemoPagesGantt -. "\`Открывает карточку, риск, историю, снимок или предпросмотр\`" .-> YourdashFrontendDemoPagesOverlays
  YourdashFrontendDemoPagesOverlays -. "\`Допустимые правки и локальная история\`" .-> YourdashFrontendDemoPagesBrowserStore
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesShell,YourdashFrontendDemoPagesGantt,YourdashFrontendDemoPagesFixtures,YourdashFrontendDemoPagesOverlays,YourdashFrontendDemoPagesBrowserStore primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_board`:return`---
title: "YourDash — демо-доска"
---
graph LR
  YourdashFrontendDemoPagesShell@{ shape: rectangle, label: "Переключение демо-экранов" }
  YourdashFrontendDemoPagesBoard@{ shape: rectangle, label: "Демо-доска" }
  YourdashFrontendDemoPagesFixtures@{ shape: rectangle, label: "Встроенные данные и локальный ODS" }
  YourdashFrontendDemoPagesOverlays@{ shape: rectangle, label: "Демо-карточки и панели планирования" }
  YourdashFrontendDemoPagesShell -. "\`Доска: вкладка или /board в защищённом демо\`" .-> YourdashFrontendDemoPagesBoard
  YourdashFrontendDemoPagesBoard -. "\`Читает ту же выборку демо-тикетов\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesBoard -. "\`Открывает демо-карточку\`" .-> YourdashFrontendDemoPagesOverlays
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesShell,YourdashFrontendDemoPagesBoard,YourdashFrontendDemoPagesFixtures,YourdashFrontendDemoPagesOverlays primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_transition`:return`---
title: "YourDash — автономный переход с таблицы"
---
graph LR
  YourdashFrontendDemoPagesShell@{ shape: rectangle, label: "Переключение демо-экранов" }
  YourdashFrontendDemoPagesTransition@{ shape: rectangle, label: "Переход с таблицы · автономная вкладка" }
  YourdashFrontendDemoPagesGantt@{ shape: rectangle, label: "Демо-Гант" }
  YourdashFrontendDemoPagesSourceSheet@{ shape: rectangle, label: "Исходная Google-таблица" }
  YourdashFrontendDemoPagesFixtures@{ shape: rectangle, label: "Встроенные данные и локальный ODS" }
  YourdashFrontendDemoPagesShell -. "\`Переход: только автономная вкладка\`" .-> YourdashFrontendDemoPagesTransition
  YourdashFrontendDemoPagesTransition -. "\`Сравнивает локальный ODS с тикетами\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesShell -. "\`Гант: вкладка или /gant в защищённом демо\`" .-> YourdashFrontendDemoPagesGantt
  YourdashFrontendDemoPagesTransition -. "\`Открыть roadmap-2026 на Ганте\`" .-> YourdashFrontendDemoPagesGantt
  YourdashFrontendDemoPagesGantt -. "\`Читает локальные задачи и выборки\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesTransition -. "\`Ссылка в новой вкладке\`" .-> YourdashFrontendDemoPagesSourceSheet
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesShell,YourdashFrontendDemoPagesTransition,YourdashFrontendDemoPagesGantt,YourdashFrontendDemoPagesSourceSheet,YourdashFrontendDemoPagesFixtures primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_overlays`:return`---
title: "YourDash — карточки и панели демо-плана"
---
graph LR
  YourdashFrontendDemoPagesGantt@{ shape: rectangle, label: "Демо-Гант" }
  YourdashFrontendDemoPagesBoard@{ shape: rectangle, label: "Демо-доска" }
  YourdashFrontendDemoPagesHeatmap@{ shape: rectangle, label: "Демо-карта активности" }
  YourdashFrontendDemoPagesOverlays@{ shape: rectangle, label: "Демо-карточки и панели планирования" }
  YourdashFrontendDemoPagesBrowserStore@{ shape: rectangle, label: "Демо-состояние в браузере" }
  YourdashFrontendDemoPagesGantt -. "\`Открывает карточку, риск, историю, снимок или предпросмотр\`" .-> YourdashFrontendDemoPagesOverlays
  YourdashFrontendDemoPagesBoard -. "\`Открывает демо-карточку\`" .-> YourdashFrontendDemoPagesOverlays
  YourdashFrontendDemoPagesHeatmap -. "\`Из детали клетки открывает видимый демо-тикет\`" .-> YourdashFrontendDemoPagesOverlays
  YourdashFrontendDemoPagesGantt -. "\`Сохраняет правки, снимки, настройки и позицию шкалы\`" .-> YourdashFrontendDemoPagesBrowserStore
  YourdashFrontendDemoPagesOverlays -. "\`Допустимые правки и локальная история\`" .-> YourdashFrontendDemoPagesBrowserStore
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesGantt,YourdashFrontendDemoPagesBoard,YourdashFrontendDemoPagesHeatmap,YourdashFrontendDemoPagesOverlays,YourdashFrontendDemoPagesBrowserStore primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_dashboard`:return`---
title: "YourDash — демо-дашборды"
---
graph LR
  YourdashFrontendDemoPagesShell@{ shape: rectangle, label: "Переключение демо-экранов" }
  YourdashFrontendDemoPagesDashboard@{ shape: rectangle, label: "Демо-дашборды" }
  YourdashFrontendDemoPagesBrowserStore@{ shape: rectangle, label: "Демо-состояние в браузере" }
  YourdashFrontendDemoPagesFlow@{ shape: rectangle, label: "Демо-метрики потока" }
  YourdashFrontendDemoPagesFixtures@{ shape: rectangle, label: "Встроенные данные и локальный ODS" }
  YourdashFrontendDemoPagesShell -. "\`Дашборды: вкладка или /dash в защищённом демо\`" .-> YourdashFrontendDemoPagesDashboard
  YourdashFrontendDemoPagesDashboard -. "\`Локальная выборка и показатели виджетов\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesDashboard -. "\`Настройки виджетов, активный дашборд\`" .-> YourdashFrontendDemoPagesBrowserStore
  YourdashFrontendDemoPagesDashboard -. "\`Показывает встроенный виджет метрик\`" .-> YourdashFrontendDemoPagesFlow
  YourdashFrontendDemoPagesFlow -. "\`Синтетические события и настройки расчёта\`" .-> YourdashFrontendDemoPagesFixtures
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesShell,YourdashFrontendDemoPagesDashboard,YourdashFrontendDemoPagesBrowserStore,YourdashFrontendDemoPagesFlow,YourdashFrontendDemoPagesFixtures primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_flow`:return`---
title: "YourDash — демо-метрики потока"
---
graph LR
  YourdashFrontendDemoPagesDashboard@{ shape: rectangle, label: "Демо-дашборды" }
  YourdashFrontendDemoPagesFlow@{ shape: rectangle, label: "Демо-метрики потока" }
  YourdashFrontendDemoPagesFixtures@{ shape: rectangle, label: "Встроенные данные и локальный ODS" }
  YourdashFrontendDemoPagesDashboard -. "\`Показывает встроенный виджет метрик\`" .-> YourdashFrontendDemoPagesFlow
  YourdashFrontendDemoPagesDashboard -. "\`Локальная выборка и показатели виджетов\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesFlow -. "\`Синтетические события и настройки расчёта\`" .-> YourdashFrontendDemoPagesFixtures
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesDashboard,YourdashFrontendDemoPagesFlow,YourdashFrontendDemoPagesFixtures primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_activity`:return`---
title: "YourDash — демо-карта активности"
---
graph LR
  YourdashFrontendDemoPagesShell@{ shape: rectangle, label: "Переключение демо-экранов" }
  YourdashFrontendDemoPagesHeatmap@{ shape: rectangle, label: "Демо-карта активности" }
  YourdashFrontendDemoPagesFixtures@{ shape: rectangle, label: "Встроенные данные и локальный ODS" }
  YourdashFrontendDemoPagesOverlays@{ shape: rectangle, label: "Демо-карточки и панели планирования" }
  YourdashFrontendDemoPagesShell -. "\`Активность: вкладка или /activity в защищённом демо\`" .-> YourdashFrontendDemoPagesHeatmap
  YourdashFrontendDemoPagesHeatmap -. "\`Люди и модельная история\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesHeatmap -. "\`Из детали клетки открывает видимый демо-тикет\`" .-> YourdashFrontendDemoPagesOverlays
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesShell,YourdashFrontendDemoPagesHeatmap,YourdashFrontendDemoPagesFixtures,YourdashFrontendDemoPagesOverlays primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_directory`:return`---
title: "YourDash — автономный справочник"
---
graph LR
  YourdashFrontendDemoPagesShell@{ shape: rectangle, label: "Переключение демо-экранов" }
  YourdashFrontendDemoPagesDirectory@{ shape: rectangle, label: "Автономный справочник" }
  YourdashFrontendDemoPagesFixtures@{ shape: rectangle, label: "Встроенные данные и локальный ODS" }
  YourdashFrontendDemoPagesDirectoryTarget@{ shape: rectangle, label: "Настроенная ссылка на профиль" }
  YourdashFrontendDemoPagesShell -. "\`Справочник: только автономная вкладка\`" .-> YourdashFrontendDemoPagesDirectory
  YourdashFrontendDemoPagesDirectory -. "\`Демонстрационные люди, задачи и отсутствия\`" .-> YourdashFrontendDemoPagesFixtures
  YourdashFrontendDemoPagesDirectory -. "\`Из строки открывает ссылку на профиль\`" .-> YourdashFrontendDemoPagesDirectoryTarget
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesShell,YourdashFrontendDemoPagesDirectory,YourdashFrontendDemoPagesFixtures,YourdashFrontendDemoPagesDirectoryTarget primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_onboarding`:return`---
title: "YourDash — подсказки и процессные панели"
---
graph LR
  YourdashFrontendDemoPagesShell@{ shape: rectangle, label: "Переключение демо-экранов" }
  YourdashFrontendDemoPagesHints@{ shape: rectangle, label: "Подсказки и Как у нас" }
  YourdashFrontendDemoPagesBrowserStore@{ shape: rectangle, label: "Демо-состояние в браузере" }
  YourdashFrontendDemoPagesShell -. "\`Подсказки и процессные панели по текущему режиму\`" .-> YourdashFrontendDemoPagesHints
  YourdashFrontendDemoPagesHints -. "\`Локальные настройки, завершение шагов, процессные заметки\`" .-> YourdashFrontendDemoPagesBrowserStore
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourdashFrontendDemoPagesShell,YourdashFrontendDemoPagesHints,YourdashFrontendDemoPagesBrowserStore primary
  linkStyle 0,1 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_demo_appearance`:return`---
title: "YourDash — локальное меню аватара и настройки"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.DemoPages["\`Демо и автономный YourDash\`"]
        Yourdash.Frontend.DemoPages.Shell@{ shape: rectangle, label: "Переключение демо-экранов" }
        Yourdash.Frontend.DemoPages.Appearance@{ shape: rectangle, label: "Меню локального профиля и оформления" }
      end
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Account@{ shape: rectangle, label: "Профиль · /profile" }
      end
    end
    Yourdash.Preferences@{ shape: rectangle, label: "Параметры вкладки и браузера" }
  end
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.AppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  end
  Yourdash.Frontend.DemoPages.Shell -. "\`Меню аватара\`" .-> Yourdash.Frontend.DemoPages.Appearance
  Yourdash.Frontend.DemoPages.Appearance -. "\`Применяет настройки устройства и сохраняет локальный выбор\`" .-> Yourdash.Preferences
  Yourdash.Frontend.DemoPages.Appearance -. "\`Из защищённого демо: Мой профиль → /profile\`" .-> Yourdash.Frontend.Screens.Account
  Yourdash.Frontend.Screens.Account -. "\`Язык, тема, движение, подсказки\`" .-> Yourdash.Preferences
  Yourdash.Frontend.DemoPages.Appearance -. "\`Ссылка Аккаунт YourSpace\`" .-> Yourspace.AppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Frontend.DemoPages.Shell,Yourdash.Frontend.DemoPages.Appearance,Yourdash.Frontend.Screens.Account,Yourspace.AppAccounts,Yourdash.Preferences primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_shell`:return'---\ntitle: "YourSpace — Общая навигация"\n---\ngraph LR\n  Colleague@{ shape: rectangle, label: "Участник команды" }\n  subgraph YourspaceAppPages["`Пользовательские страницы`"]\n    YourspaceAppPages.Shell@{ shape: rectangle, label: "Общая навигация" }\n    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }\n    YourspaceAppPages.Profile@{ shape: rectangle, label: "Профиль человека" }\n    YourspaceAppPages.People@{ shape: rectangle, label: "Справочник людей" }\n    YourspaceAppPages.Account@{ shape: rectangle, label: "Настройки и аккаунт" }\n    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }\n  end\n  YourspaceAppHtml@{ shape: rectangle, label: "HTML, локализация и навигация" }\n  YourspaceAssets@{ shape: rectangle, label: "Локальные CSS и JS" }\n  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }\n  Colleague -. "`GET /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Shell -. "`GET / читает сессию; POST /logout прекращает текущий сеанс`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Shell -. "`page, productBar: локаль, подключённые продукты и меню`" .-> YourspaceAppHtml\n  YourspaceAppPages.Shell -. "`Локальные CSS и JS ведут тему, движение и взаимодействие`" .-> YourspaceAssets\n  Colleague -. "`GET /login`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Shell -. "`303 из / без сессии или после POST /logout`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Login -. "`303 на безопасный локальный return; по умолчанию /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Login -. "`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит`" .-> YourspaceAppAccounts\n  Colleague -. "`GET /people/:id`" .-> YourspaceAppPages.Profile\n  YourspaceAppPages.Shell -. "`303 из / с сессией; «Мой профиль» ведёт прямо к /people/:id`" .-> YourspaceAppPages.Profile\n  YourspaceAppPages.Profile -. "`Context.require; изменение Google, пароля и MFA по доступным действиям`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Profile -. "`profilePage + page; подключает локальный CSS SDK`" .-> YourspaceAppHtml\n  Colleague -. "`GET /people`" .-> YourspaceAppPages.People\n  YourspaceAppPages.Shell -. "`Ссылка «Люди»`" .-> YourspaceAppPages.People\n  YourspaceAppPages.Profile -. "`Хлебная крошка «Люди»`" .-> YourspaceAppPages.People\n  YourspaceAppPages.People -. "`Context.require читает сессию`" .-> YourspaceAppAccounts\n  YourspaceAppPages.People -. "`Без сессии → /login с return`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.People -. "`Щелчок по строке → /people/:id`" .-> YourspaceAppPages.Profile\n  Colleague -. "`GET /account`" .-> YourspaceAppPages.Account\n  YourspaceAppPages.Shell -. "`Ссылка «Настройки и аккаунт»`" .-> YourspaceAppPages.Account\n  YourspaceAppPages.Profile -. "`Устройства в своём профиле → /account#sessions`" .-> YourspaceAppPages.Account\n  YourspaceAppPages.Account -. "`POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Account -. "`Тема и движение читаются и сохраняются локально`" .-> YourspaceAssets\n  YourspaceAppPages.Account -. "`Выход со всех устройств или завершение текущего → 303 /login`" .-> YourspaceAppPages.Login\n  Colleague -. "`GET /admin?tab=unlinked`" .-> YourspaceAppPages.Admin_unlinked\n  YourspaceAppPages.Shell -. "`Ссылка «Управление» для суперадмина`" .-> YourspaceAppPages.Admin_unlinked\n  YourspaceAppPages.Admin_unlinked -. "`[...]`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Admin_unlinked -. "`Профиль человека или ответ формы выдачи ссылки`" .-> YourspaceAppPages.Profile\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class Colleague,YourspaceAppPages.Shell,YourspaceAppPages.Admin_unlinked,YourspaceAppPages.Profile,YourspaceAppHtml,YourspaceAppPages.People,YourspaceAppPages.Account,YourspaceAssets,YourspaceAppPages.Login,YourspaceAppAccounts primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`ys_page_login`:return'---\ntitle: "YourSpace — Вход"\n---\ngraph LR\n  Colleague@{ shape: rectangle, label: "Участник команды" }\n  subgraph YourspaceAppPages["`Пользовательские страницы`"]\n    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }\n    YourspaceAppPages.Forgot_password@{ shape: rectangle, label: "Восстановление по почте" }\n    YourspaceAppPages.Second_factor@{ shape: rectangle, label: "Вторая проверка и коды восстановления" }\n    YourspaceAppPages.Shell@{ shape: rectangle, label: "Общая навигация" }\n  end\n  Google@{ shape: rectangle, label: "Google Identity / Drive" }\n  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }\n  Colleague -. "`GET /login`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Login -. "`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Login -. "`GET /google/start?purpose=login: при настройке; callback обменивает код`" .-> Google\n  Colleague -. "`GET /forgot-password`" .-> YourspaceAppPages.Forgot_password\n  YourspaceAppPages.Login -. "`Ссылка «Забыли пароль?»`" .-> YourspaceAppPages.Forgot_password\n  YourspaceAppPages.Forgot_password -. "`«Вернуться ко входу»`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Forgot_password -. "`POST /forgot-password: Origin, requestEmailLink, лимит`" .-> YourspaceAppAccounts\n  Colleague -. "`GET /login/second-factor`" .-> YourspaceAppPages.Second_factor\n  YourspaceAppPages.Login -. "`303, когда нужен отдельный код`" .-> YourspaceAppPages.Second_factor\n  YourspaceAppPages.Second_factor -. "`Истёкший challenge, исчерпаны попытки или «Войти заново»`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Second_factor -. "`GET challengeState, POST verifySecondFactor: попытки, TOTP, recovery, создание сессии`" .-> YourspaceAppAccounts\n  Colleague -. "`GET /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Login -. "`303 на безопасный локальный return; по умолчанию /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Second_factor -. "`Успех без новых кодов → локальный return; по умолчанию /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Shell -. "`303 из / без сессии или после POST /logout`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Shell -. "`GET / читает сессию; POST /logout прекращает текущий сеанс`" .-> YourspaceAppAccounts\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class Colleague,YourspaceAppPages.Login,Google,YourspaceAppPages.Forgot_password,YourspaceAppPages.Second_factor,YourspaceAppPages.Shell,YourspaceAppAccounts primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`ys_page_second_factor`:return'---\ntitle: "YourSpace — Вторая проверка и коды восстановления"\n---\ngraph LR\n  Colleague@{ shape: rectangle, label: "Участник команды" }\n  subgraph YourspaceAppPages["`Пользовательские страницы`"]\n    YourspaceAppPages.Second_factor@{ shape: rectangle, label: "Вторая проверка и коды восстановления" }\n    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }\n    YourspaceAppPages.Recovery_codes@{ shape: rectangle, label: "Коды восстановления после настройки" }\n    YourspaceAppPages.Shell@{ shape: rectangle, label: "Общая навигация" }\n  end\n  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }\n  Colleague -. "`GET /login/second-factor`" .-> YourspaceAppPages.Second_factor\n  YourspaceAppPages.Second_factor -. "`GET challengeState, POST verifySecondFactor: попытки, TOTP, recovery, создание сессии`" .-> YourspaceAppAccounts\n  Colleague -. "`GET /login`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Second_factor -. "`Истёкший challenge, исчерпаны попытки или «Войти заново»`" .-> YourspaceAppPages.Login\n  YourspaceAppPages.Login -. "`303, когда нужен отдельный код`" .-> YourspaceAppPages.Second_factor\n  YourspaceAppPages.Login -. "`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит`" .-> YourspaceAppAccounts\n  Colleague -. "`POST /login/second-factor`" .-> YourspaceAppPages.Recovery_codes\n  YourspaceAppPages.Second_factor -. "`POST возвращает экран кодов при первичной настройке`" .-> YourspaceAppPages.Recovery_codes\n  YourspaceAppPages.Recovery_codes -. "`verifySecondFactor возвращает recoveryCodes; HTML-ответ содержит их один раз`" .-> YourspaceAppAccounts\n  Colleague -. "`GET /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Second_factor -. "`Успех без новых кодов → локальный return; по умолчанию /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Login -. "`303 на безопасный локальный return; по умолчанию /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Recovery_codes -. "`«Я сохранил коды» → локальный return; по умолчанию /`" .-> YourspaceAppPages.Shell\n  YourspaceAppPages.Shell -. "`GET / читает сессию; POST /logout прекращает текущий сеанс`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Shell -. "`303 из / без сессии или после POST /logout`" .-> YourspaceAppPages.Login\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class Colleague,YourspaceAppPages.Second_factor,YourspaceAppPages.Login,YourspaceAppPages.Recovery_codes,YourspaceAppPages.Shell,YourspaceAppAccounts primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`ys_page_recovery_codes`:return`---
title: "YourSpace — Коды восстановления после настройки"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Recovery_codes@{ shape: rectangle, label: "Коды восстановления после настройки" }
    YourspaceAppPages.Shell@{ shape: rectangle, label: "Общая навигация" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Colleague -. "\`POST /login/second-factor\`" .-> YourspaceAppPages.Recovery_codes
  YourspaceAppPages.Recovery_codes -. "\`verifySecondFactor возвращает recoveryCodes; HTML-ответ содержит их один раз\`" .-> YourspaceAppAccounts
  Colleague -. "\`GET /\`" .-> YourspaceAppPages.Shell
  YourspaceAppPages.Recovery_codes -. "\`«Я сохранил коды» → локальный return; по умолчанию /\`" .-> YourspaceAppPages.Shell
  YourspaceAppPages.Shell -. "\`GET / читает сессию; POST /logout прекращает текущий сеанс\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Recovery_codes,YourspaceAppPages.Shell,YourspaceAppAccounts primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_forgot_password`:return`---
title: "YourSpace — Восстановление по почте"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Forgot_password@{ shape: rectangle, label: "Восстановление по почте" }
    YourspaceAppPages.Reset_password@{ shape: rectangle, label: "Новый пароль по ссылке" }
    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Smtp@{ shape: rectangle, label: "SMTP доставки писем" }
  Colleague -. "\`GET /forgot-password\`" .-> YourspaceAppPages.Forgot_password
  YourspaceAppPages.Forgot_password -. "\`POST /forgot-password: Origin, requestEmailLink, лимит\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Forgot_password -. "\`Письмо с одноразовой ссылкой, если доступно\`" .-> Smtp
  YourspaceAppAccounts -. "\`Опциональные письма\`" .-> Smtp
  Colleague -. "\`GET /reset-password\`" .-> YourspaceAppPages.Reset_password
  YourspaceAppPages.Forgot_password -. "\`Переход по ссылке из письма\`" .-> YourspaceAppPages.Reset_password
  YourspaceAppPages.Reset_password -. "\`POST /reset-password: Origin, redeemLink, пароль, отзыв сессий\`" .-> YourspaceAppAccounts
  Colleague -. "\`GET /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Forgot_password -. "\`«Вернуться ко входу»\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Reset_password -. "\`После успеха — «Войти»; из формы — «Вернуться ко входу»\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Login -. "\`Ссылка «Забыли пароль?»\`" .-> YourspaceAppPages.Forgot_password
  YourspaceAppPages.Login -. "\`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Forgot_password,YourspaceAppPages.Reset_password,YourspaceAppPages.Login,YourspaceAppAccounts,Smtp primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_reset_password`:return`---
title: "YourSpace — Новый пароль по ссылке"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Reset_password@{ shape: rectangle, label: "Новый пароль по ссылке" }
    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }
  end
  YourspaceAssets@{ shape: rectangle, label: "Локальные CSS и JS" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Colleague -. "\`GET /reset-password\`" .-> YourspaceAppPages.Reset_password
  YourspaceAppPages.Reset_password -. "\`reset.js переносит токен из URL fragment в форму и очищает адрес\`" .-> YourspaceAssets
  YourspaceAppPages.Reset_password -. "\`POST /reset-password: Origin, redeemLink, пароль, отзыв сессий\`" .-> YourspaceAppAccounts
  Colleague -. "\`GET /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Reset_password -. "\`После успеха — «Войти»; из формы — «Вернуться ко входу»\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Login -. "\`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Reset_password,YourspaceAssets,YourspaceAppPages.Login,YourspaceAppAccounts primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_invite`:return`---
title: "YourSpace — Регистрация по приглашению"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Invite@{ shape: rectangle, label: "Регистрация по приглашению" }
    YourspaceAppPages.Account@{ shape: rectangle, label: "Настройки и аккаунт" }
    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Colleague -. "\`GET /invite/:token\`" .-> YourspaceAppPages.Invite
  YourspaceAppPages.Invite -. "\`GET проверяет приглашение; POST проверяет Origin, создаёт аккаунт и сессию\`" .-> YourspaceAppAccounts
  Colleague -. "\`GET /account\`" .-> YourspaceAppPages.Account
  YourspaceAppPages.Invite -. "\`303 /account?welcome=1 после регистрации\`" .-> YourspaceAppPages.Account
  YourspaceAppPages.Account -. "\`POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery\`" .-> YourspaceAppAccounts
  Colleague -. "\`GET /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Invite -. "\`Ссылка со страницы недействительного приглашения\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Account -. "\`Выход со всех устройств или завершение текущего → 303 /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Login -. "\`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Invite,YourspaceAppPages.Account,YourspaceAppPages.Login,YourspaceAppAccounts primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_people`:return`---
title: "YourSpace — Справочник людей"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.People@{ shape: rectangle, label: "Справочник людей" }
    YourspaceAppPages.Profile@{ shape: rectangle, label: "Профиль человека" }
    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }
  end
  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Colleague -. "\`GET /people\`" .-> YourspaceAppPages.People
  YourspaceAppPages.People -. "\`Context.require читает сессию\`" .-> YourspaceAppAccounts
  YourspaceAppPages.People -. "\`Profiles.people и фильтры q/status в GET /people\`" .-> YourspaceAppDirectory
  Colleague -. "\`GET /people/:id\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.People -. "\`Щелчок по строке → /people/:id\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.Profile -. "\`Хлебная крошка «Люди»\`" .-> YourspaceAppPages.People
  YourspaceAppPages.Profile -. "\`Context.require; изменение Google, пароля и MFA по доступным действиям\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Profile -. "\`Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания\`" .-> YourspaceAppDirectory
  Colleague -. "\`GET /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.People -. "\`Без сессии → /login с return\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Login -. "\`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.People,YourspaceAppPages.Profile,YourspaceAppPages.Login,YourspaceAppDirectory,YourspaceAppAccounts primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_profile`:return'---\ntitle: "YourSpace — Профиль человека"\n---\ngraph LR\n  Colleague@{ shape: rectangle, label: "Участник команды" }\n  subgraph YourspaceAppPages["`Пользовательские страницы`"]\n    YourspaceAppPages.Profile@{ shape: rectangle, label: "Профиль человека" }\n    YourspaceAppPages.People@{ shape: rectangle, label: "Справочник людей" }\n    YourspaceAppPages.Edit_contacts@{ shape: rectangle, label: "Контакты и работа — редактирование" }\n    YourspaceAppPages.Edit_participation@{ shape: rectangle, label: "Участие — редактирование" }\n    YourspaceAppPages.Account@{ shape: rectangle, label: "Настройки и аккаунт" }\n  end\n  YourspaceAppTaskOrg@{ shape: rectangle, label: "Клиент оргданных YourTask" }\n  YourtaskApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }\n  YourspaceAppHtml@{ shape: rectangle, label: "HTML, локализация и навигация" }\n  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }\n  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }\n  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }\n  Colleague -. "`GET /people/:id`" .-> YourspaceAppPages.Profile\n  YourspaceAppPages.Profile -. "`Context.require; изменение Google, пароля и MFA по доступным действиям`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Profile -. "`Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания`" .-> YourspaceAppDirectory\n  YourspaceAppPages.Profile -. "`loadProfile запрашивает оргданные со связанными viewer и target`" .-> YourspaceAppTaskOrg\n  YourspaceAppPages.Profile -. "`profilePage + page; подключает локальный CSS SDK`" .-> YourspaceAppHtml\n  Colleague -. "`GET /people`" .-> YourspaceAppPages.People\n  YourspaceAppPages.Profile -. "`Хлебная крошка «Люди»`" .-> YourspaceAppPages.People\n  YourspaceAppPages.People -. "`Щелчок по строке → /people/:id`" .-> YourspaceAppPages.Profile\n  YourspaceAppPages.People -. "`Context.require читает сессию`" .-> YourspaceAppAccounts\n  YourspaceAppPages.People -. "`Profiles.people и фильтры q/status в GET /people`" .-> YourspaceAppDirectory\n  Colleague -. "`GET /people/:id/edit?section=contacts`" .-> YourspaceAppPages.Edit_contacts\n  YourspaceAppPages.Profile -. "`«Изменить» при разрешённых контактах`" .-> YourspaceAppPages.Edit_contacts\n  YourspaceAppPages.Edit_contacts -. "`Отмена или успешный POST → /people/:id?saved=1`" .-> YourspaceAppPages.Profile\n  YourspaceAppPages.Edit_contacts -. "`Context.require; POST требует Origin и CSRF`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Edit_contacts -. "`GET строит whitelist полей; POST /people/:id проверяет доступ и значения`" .-> YourspaceAppDirectory\n  YourspaceAppPages.Edit_contacts -. "`editForm показывает поля, ошибки и «Как у нас»`" .-> YourspaceAppHtml\n  Colleague -. "`GET /people/:id/edit?section=participation`" .-> YourspaceAppPages.Edit_participation\n  YourspaceAppPages.Profile -. "`«Изменить» при разрешённых полях участия`" .-> YourspaceAppPages.Edit_participation\n  YourspaceAppPages.Edit_participation -. "`Отмена или успешный POST → /people/:id?saved=1`" .-> YourspaceAppPages.Profile\n  YourspaceAppPages.Edit_participation -. "`Context.require; POST требует Origin и CSRF`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Edit_participation -. "`GET строит whitelist полей; POST /people/:id проверяет доступ и значения`" .-> YourspaceAppDirectory\n  YourspaceAppPages.Edit_participation -. "`editForm показывает поля, ошибки и «Как у нас»`" .-> YourspaceAppHtml\n  Colleague -. "`GET /account`" .-> YourspaceAppPages.Account\n  YourspaceAppPages.Profile -. "`Устройства в своём профиле → /account#sessions`" .-> YourspaceAppPages.Account\n  YourspaceAppPages.Account -. "`POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery`" .-> YourspaceAppAccounts\n  YourspaceAppPages.Account -. "`GET /account/export читает собственные данные и отправляет JSON вложением`" .-> YourspaceAppDirectory\n  YourspaceAppAccounts -. "`Пользователь, версия доступа и сессия`" .-> YourspaceDatabase\n  YourspaceAppDirectory -. "`Профили и журнал просмотра`" .-> YourspaceDatabase\n  YourspaceAppTaskOrg -. "`profile-org:read, viewer и target`" .-> YourtaskApiIntegration\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class Colleague,YourspaceAppPages.Profile,YourspaceAppTaskOrg,YourspaceAppPages.People,YourspaceAppPages.Edit_contacts,YourspaceAppPages.Edit_participation,YourspaceAppPages.Account,YourtaskApiIntegration,YourspaceAppHtml,YourspaceAppAccounts,YourspaceAppDirectory,YourspaceDatabase primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`ys_page_edit_contacts`:return`---
title: "YourSpace — Контакты и работа — редактирование"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Edit_contacts@{ shape: rectangle, label: "Контакты и работа — редактирование" }
    YourspaceAppPages.Profile@{ shape: rectangle, label: "Профиль человека" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  YourspaceAppHtml@{ shape: rectangle, label: "HTML, локализация и навигация" }
  Colleague -. "\`GET /people/:id/edit?section=contacts\`" .-> YourspaceAppPages.Edit_contacts
  YourspaceAppPages.Edit_contacts -. "\`Context.require; POST требует Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Edit_contacts -. "\`GET строит whitelist полей; POST /people/:id проверяет доступ и значения\`" .-> YourspaceAppDirectory
  YourspaceAppPages.Edit_contacts -. "\`editForm показывает поля, ошибки и «Как у нас»\`" .-> YourspaceAppHtml
  Colleague -. "\`GET /people/:id\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.Edit_contacts -. "\`Отмена или успешный POST → /people/:id?saved=1\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.Profile -. "\`«Изменить» при разрешённых контактах\`" .-> YourspaceAppPages.Edit_contacts
  YourspaceAppPages.Profile -. "\`Context.require; изменение Google, пароля и MFA по доступным действиям\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Profile -. "\`Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания\`" .-> YourspaceAppDirectory
  YourspaceAppPages.Profile -. "\`profilePage + page; подключает локальный CSS SDK\`" .-> YourspaceAppHtml
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Edit_contacts,YourspaceAppPages.Profile,YourspaceAppAccounts,YourspaceAppDirectory,YourspaceAppHtml primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_edit_participation`:return`---
title: "YourSpace — Участие — редактирование"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Edit_participation@{ shape: rectangle, label: "Участие — редактирование" }
    YourspaceAppPages.Profile@{ shape: rectangle, label: "Профиль человека" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  YourspaceAppHtml@{ shape: rectangle, label: "HTML, локализация и навигация" }
  Colleague -. "\`GET /people/:id/edit?section=participation\`" .-> YourspaceAppPages.Edit_participation
  YourspaceAppPages.Edit_participation -. "\`Context.require; POST требует Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Edit_participation -. "\`GET строит whitelist полей; POST /people/:id проверяет доступ и значения\`" .-> YourspaceAppDirectory
  YourspaceAppPages.Edit_participation -. "\`editForm показывает поля, ошибки и «Как у нас»\`" .-> YourspaceAppHtml
  Colleague -. "\`GET /people/:id\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.Edit_participation -. "\`Отмена или успешный POST → /people/:id?saved=1\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.Profile -. "\`«Изменить» при разрешённых полях участия\`" .-> YourspaceAppPages.Edit_participation
  YourspaceAppPages.Profile -. "\`Context.require; изменение Google, пароля и MFA по доступным действиям\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Profile -. "\`Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания\`" .-> YourspaceAppDirectory
  YourspaceAppPages.Profile -. "\`profilePage + page; подключает локальный CSS SDK\`" .-> YourspaceAppHtml
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Edit_participation,YourspaceAppPages.Profile,YourspaceAppAccounts,YourspaceAppDirectory,YourspaceAppHtml primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_account`:return`---
title: "YourSpace — Настройки и аккаунт"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Account@{ shape: rectangle, label: "Настройки и аккаунт" }
    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }
  end
  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  YourspaceAssets@{ shape: rectangle, label: "Локальные CSS и JS" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Google@{ shape: rectangle, label: "Google Identity / Drive" }
  Colleague -. "\`GET /account\`" .-> YourspaceAppPages.Account
  YourspaceAppPages.Account -. "\`POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Account -. "\`GET /account/export читает собственные данные и отправляет JSON вложением\`" .-> YourspaceAppDirectory
  YourspaceAppPages.Account -. "\`Тема и движение читаются и сохраняются локально\`" .-> YourspaceAssets
  YourspaceAppPages.Account -. "\`/google/start?purpose=link и callback, если настроено\`" .-> Google
  Colleague -. "\`GET /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Account -. "\`Выход со всех устройств или завершение текущего → 303 /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Login -. "\`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Login -. "\`GET /google/start?purpose=login: при настройке; callback обменивает код\`" .-> Google
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Account,YourspaceAppDirectory,YourspaceAssets,YourspaceAppPages.Login,YourspaceAppAccounts,Google primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_unlinked`:return`---
title: "YourSpace — Google не привязан"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
    YourspaceAppPages.Profile@{ shape: rectangle, label: "Профиль человека" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_unlinked -. "\`Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль\`" .-> YourspaceDatabase
  YourspaceAppAccounts -. "\`Пользователь, версия доступа и сессия\`" .-> YourspaceDatabase
  Colleague -. "\`GET /people/:id\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.Admin_unlinked -. "\`Профиль человека или ответ формы выдачи ссылки\`" .-> YourspaceAppPages.Profile
  YourspaceAppPages.Profile -. "\`Context.require; изменение Google, пароля и MFA по доступным действиям\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_unlinked,YourspaceAppPages.Profile,YourspaceAppAccounts,YourspaceDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_invitations`:return`---
title: "YourSpace — Приглашения"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_invitations@{ shape: rectangle, label: "Приглашения" }
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
    YourspaceAppPages.Invite@{ shape: rectangle, label: "Регистрация по приглашению" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  Colleague -. "\`GET /admin?tab=invitations\`" .-> YourspaceAppPages.Admin_invitations
  YourspaceAppPages.Admin_invitations -. "\`Context.require; проверка роли, а у POST также Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_invitations -. "\`Чтение invitations и создателей; POST /admin/invitations и /admin/invitations/:id/revoke\`" .-> YourspaceDatabase
  YourspaceAppAccounts -. "\`Пользователь, версия доступа и сессия\`" .-> YourspaceDatabase
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_invitations -. "\`Общие вкладки «Управление»\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_unlinked -. "\`Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль\`" .-> YourspaceDatabase
  Colleague -. "\`GET /invite/:token\`" .-> YourspaceAppPages.Invite
  YourspaceAppPages.Admin_invitations -. "\`Скопированная ссылка открывает регистрацию\`" .-> YourspaceAppPages.Invite
  YourspaceAppPages.Invite -. "\`GET проверяет приглашение; POST проверяет Origin, создаёт аккаунт и сессию\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_invitations,YourspaceAppPages.Admin_unlinked,YourspaceAppPages.Invite,YourspaceAppAccounts,YourspaceDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_import`:return`---
title: "YourSpace — Импорт из таблиц"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_import@{ shape: rectangle, label: "Импорт из таблиц" }
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
  end
  YourspaceAppDirectory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  Colleague -. "\`GET /admin?tab=import\`" .-> YourspaceAppPages.Admin_import
  YourspaceAppPages.Admin_import -. "\`Context.require; проверка роли, а у POST также Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_import -. "\`import.js → POST /api/admin/people-import с CSRF; dry run либо применение\`" .-> YourspaceAppDirectory
  YourspaceAppPages.Admin_import -. "\`Импорт участников и сверка статусов/дат; применённые изменения и аудит в SQLite\`" .-> YourspaceDatabase
  YourspaceAppAccounts -. "\`Пользователь, версия доступа и сессия\`" .-> YourspaceDatabase
  YourspaceAppDirectory -. "\`Профили и журнал просмотра\`" .-> YourspaceDatabase
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_import -. "\`Общие вкладки «Управление»\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_unlinked -. "\`Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль\`" .-> YourspaceDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_import,YourspaceAppDirectory,YourspaceAppPages.Admin_unlinked,YourspaceAppAccounts,YourspaceDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_log`:return`---
title: "YourSpace — Журнал безопасности"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_log@{ shape: rectangle, label: "Журнал безопасности" }
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  Colleague -. "\`GET /admin?tab=log\`" .-> YourspaceAppPages.Admin_log
  YourspaceAppPages.Admin_log -. "\`Context.require; проверка роли, а у POST также Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_log -. "\`readSecurityLog: до 100 записей; before — курсор следующей страницы\`" .-> YourspaceDatabase
  YourspaceAppAccounts -. "\`Пользователь, версия доступа и сессия\`" .-> YourspaceDatabase
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_log -. "\`Общие вкладки «Управление»\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_unlinked -. "\`Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль\`" .-> YourspaceDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_log,YourspaceAppPages.Admin_unlinked,YourspaceAppAccounts,YourspaceDatabase primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_clients`:return`---
title: "YourSpace — Подключённые продукты"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_clients@{ shape: rectangle, label: "Подключённые продукты" }
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
  end
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Colleague -. "\`GET /admin?tab=clients\`" .-> YourspaceAppPages.Admin_clients
  YourspaceAppPages.Admin_clients -. "\`Context.require; проверка роли, а у POST также Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_clients -. "\`ctx.oidc.clients читает регистрации; показывается адрес discovery\`" .-> YourspaceAppOidc
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_clients -. "\`Общие вкладки «Управление»\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_clients,YourspaceAppOidc,YourspaceAppPages.Admin_unlinked,YourspaceAppAccounts primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_keys`:return`---
title: "YourSpace — Сервисные ключи"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_keys@{ shape: rectangle, label: "Сервисные ключи" }
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  Colleague -. "\`GET /admin?tab=keys\`" .-> YourspaceAppPages.Admin_keys
  YourspaceAppPages.Admin_keys -. "\`Context.require; проверка роли, а у POST также Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_keys -. "\`ServiceKeys.list/create/revoke; POST /admin/service-keys[/:id/revoke]\`" .-> YourspaceDatabase
  YourspaceAppAccounts -. "\`Пользователь, версия доступа и сессия\`" .-> YourspaceDatabase
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_keys -. "\`Общие вкладки «Управление»\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_unlinked -. "\`Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль\`" .-> YourspaceDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_keys,YourspaceAppPages.Admin_unlinked,YourspaceAppAccounts,YourspaceDatabase primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_external_tokens`:return`---
title: "YourSpace — Внешние API-токены"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_external_tokens@{ shape: rectangle, label: "Внешние API-токены" }
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
  end
  YourspaceAppApiTokens@{ shape: rectangle, label: "Внешний API-токен суперадмина" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Colleague -. "\`GET /admin?tab=external-tokens\`" .-> YourspaceAppPages.Admin_external_tokens
  YourspaceAppPages.Admin_external_tokens -. "\`Context.require; проверка роли, а у POST также Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_external_tokens -. "\`POST /admin/external-tokens и /:id/revoke; срок, область и аудит\`" .-> YourspaceAppApiTokens
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_external_tokens -. "\`Общие вкладки «Управление»\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_external_tokens,YourspaceAppApiTokens,YourspaceAppPages.Admin_unlinked,YourspaceAppAccounts primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_admin_how`:return`---
title: "YourSpace — Как у нас"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Admin_how@{ shape: rectangle, label: "Как у нас" }
    YourspaceAppPages.Admin_unlinked@{ shape: rectangle, label: "Google не привязан" }
    YourspaceAppPages.Edit_contacts@{ shape: rectangle, label: "Контакты и работа — редактирование" }
    YourspaceAppPages.Edit_participation@{ shape: rectangle, label: "Участие — редактирование" }
  end
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  YourspaceDatabase@{ shape: rectangle, label: "БД аккаунтов и каталога" }
  Colleague -. "\`GET /admin?tab=how\`" .-> YourspaceAppPages.Admin_how
  YourspaceAppPages.Admin_how -. "\`Context.require; проверка роли, а у POST также Origin и CSRF\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_how -. "\`Learning.notes; POST /admin/how-we-work сохраняет RU/EN и URL правила\`" .-> YourspaceDatabase
  YourspaceAppAccounts -. "\`Пользователь, версия доступа и сессия\`" .-> YourspaceDatabase
  Colleague -. "\`GET /admin?tab=unlinked\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_how -. "\`Общие вкладки «Управление»\`" .-> YourspaceAppPages.Admin_unlinked
  YourspaceAppPages.Admin_unlinked -. "\`[...]\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Admin_unlinked -. "\`Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль\`" .-> YourspaceDatabase
  Colleague -. "\`GET /people/:id/edit?section=contacts\`" .-> YourspaceAppPages.Edit_contacts
  YourspaceAppPages.Admin_how -. "\`Правило видно рядом с полем\`" .-> YourspaceAppPages.Edit_contacts
  YourspaceAppPages.Edit_contacts -. "\`Context.require; POST требует Origin и CSRF\`" .-> YourspaceAppAccounts
  Colleague -. "\`GET /people/:id/edit?section=participation\`" .-> YourspaceAppPages.Edit_participation
  YourspaceAppPages.Admin_how -. "\`Правило видно рядом с полем\`" .-> YourspaceAppPages.Edit_participation
  YourspaceAppPages.Edit_participation -. "\`Context.require; POST требует Origin и CSRF\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Admin_how,YourspaceAppPages.Admin_unlinked,YourspaceAppPages.Edit_contacts,YourspaceAppPages.Edit_participation,YourspaceAppAccounts,YourspaceDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_oauth_authorize`:return`---
title: "YourSpace — Вход из подключённого продукта"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Oauth_authorize@{ shape: rectangle, label: "Вход из подключённого продукта" }
    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }
  end
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Google@{ shape: rectangle, label: "Google Identity / Drive" }
  Colleague -. "\`GET /oauth/authorize\`" .-> YourspaceAppPages.Oauth_authorize
  YourspaceAppPages.Oauth_authorize -. "\`parseAuthorize проверяет клиента, redirect URI и PKCE; issueCode создаёт одноразовый код\`" .-> YourspaceAppOidc
  YourspaceAppPages.Oauth_authorize -. "\`Проверяет вход, prompt и необходимость MFA\`" .-> YourspaceAppAccounts
  Colleague -. "\`GET /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Oauth_authorize -. "\`303 на повторный вход и возврат к authorize\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Login -. "\`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Oauth_authorize -. "\`Выбранный Google при настроенной интеграции\`" .-> Google
  YourspaceAppPages.Login -. "\`GET /google/start?purpose=login: при настройке; callback обменивает код\`" .-> Google
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Oauth_authorize,YourspaceAppOidc,YourspaceAppPages.Login,YourspaceAppAccounts,Google primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_oauth_logout`:return`---
title: "YourSpace — Выход из подключённого продукта"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Oauth_logout@{ shape: rectangle, label: "Выход из подключённого продукта" }
    YourspaceAppPages.Login@{ shape: rectangle, label: "Вход" }
  end
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  YourspaceAppAccounts@{ shape: rectangle, label: "Сессии и аккаунты" }
  Colleague -. "\`GET /oauth/logout\`" .-> YourspaceAppPages.Oauth_logout
  YourspaceAppPages.Oauth_logout -. "\`Отзывает текущую сессию и очищает cookie\`" .-> YourspaceAppAccounts
  YourspaceAppPages.Oauth_logout -. "\`Проверяет client_id и зарегистрированный post_logout_redirect_uri\`" .-> YourspaceAppOidc
  Colleague -. "\`GET /login\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Oauth_logout -. "\`«Войти снова» с HTML-подтверждения\`" .-> YourspaceAppPages.Login
  YourspaceAppPages.Login -. "\`GET /login и POST /login: сессия или passwordSignIn, Origin и лимит\`" .-> YourspaceAppAccounts
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Oauth_logout,YourspaceAppOidc,YourspaceAppPages.Login,YourspaceAppAccounts primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`ys_page_error`:return`---
title: "YourSpace — Ошибка или недоступная страница"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourspaceAppPages["\`Пользовательские страницы\`"]
    YourspaceAppPages.Error@{ shape: rectangle, label: "Ошибка или недоступная страница" }
    YourspaceAppPages.Shell@{ shape: rectangle, label: "Общая навигация" }
    YourspaceAppPages.People@{ shape: rectangle, label: "Справочник людей" }
    YourspaceAppPages.Account@{ shape: rectangle, label: "Настройки и аккаунт" }
  end
  YourspaceAppHtml@{ shape: rectangle, label: "HTML, локализация и навигация" }
  Colleague -. "\`HTML-обработчики Fastify и страницы ошибок действий\`" .-> YourspaceAppPages.Error
  YourspaceAppPages.Error -. "\`Статус HTTP и локализованное сообщение; 5xx включает ID запроса\`" .-> YourspaceAppHtml
  Colleague -. "\`GET /\`" .-> YourspaceAppPages.Shell
  YourspaceAppPages.Error -. "\`«На главную» → /\`" .-> YourspaceAppPages.Shell
  YourspaceAppPages.Shell -. "\`page, productBar: локаль, подключённые продукты и меню\`" .-> YourspaceAppHtml
  Colleague -. "\`GET /people\`" .-> YourspaceAppPages.People
  YourspaceAppPages.Error -. "\`Локальная ошибка профиля возвращает к людям\`" .-> YourspaceAppPages.People
  YourspaceAppPages.Shell -. "\`Ссылка «Люди»\`" .-> YourspaceAppPages.People
  Colleague -. "\`GET /account\`" .-> YourspaceAppPages.Account
  YourspaceAppPages.Error -. "\`Ошибка завершения устройства может вернуть к /account#sessions\`" .-> YourspaceAppPages.Account
  YourspaceAppPages.Shell -. "\`Ссылка «Настройки и аккаунт»\`" .-> YourspaceAppPages.Account
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourspaceAppPages.Error,YourspaceAppPages.Shell,YourspaceAppHtml,YourspaceAppPages.People,YourspaceAppPages.Account primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_pages`:return`---
title: "YourTask — карты пользовательских страниц"
---
graph LR
  YourtaskPageMapWebPage_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
  YourtaskPageMapWebPage_group_work@{ shape: rectangle, label: "Пространства, доски и тикеты" }
  YourtaskPageMapWebPage_group_admin@{ shape: rectangle, label: "Вход, аккаунт, доступ и эксплуатация" }
  YourtaskPageMapWebPage_group_directory@{ shape: rectangle, label: "Организационные справочники" }
  YourtaskPageMapWebPage_group_setup@{ shape: rectangle, label: "Конструктор и настройка процесса" }
  YourtaskPageMapWebPage_router -. "\`Маршруты: Пространства, доски и тикеты\`" .-> YourtaskPageMapWebPage_group_work
  YourtaskPageMapWebPage_router -. "\`Маршруты: Вход, аккаунт, доступ и эксплуатация\`" .-> YourtaskPageMapWebPage_group_admin
  YourtaskPageMapWebPage_router -. "\`Маршруты: Организационные справочники\`" .-> YourtaskPageMapWebPage_group_directory
  YourtaskPageMapWebPage_router -. "\`Маршруты: Конструктор и настройка процесса\`" .-> YourtaskPageMapWebPage_group_setup
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWebPage_router,YourtaskPageMapWebPage_group_work,YourtaskPageMapWebPage_group_admin,YourtaskPageMapWebPage_group_directory,YourtaskPageMapWebPage_group_setup primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_pages_work`:return'---\ntitle: "YourTask — Пространства, доски и тикеты"\n---\ngraph LR\n  YourtaskPageMapWebPage_group_work@{ shape: rectangle, label: "Пространства, доски и тикеты" }\n  YourtaskPageMapWebPage_spaces_slug_tree_branch@{ shape: rectangle, label: "Ветка тикета" }\n  YourtaskPageMapWebPage_boards_id_mine@{ shape: rectangle, label: "Личная доска «Мои задачи»" }\n  YourtaskPageMapWebPage_link_document@{ shape: rectangle, label: "Связать документ YourWiki с карточками" }\n  YourtaskPageMapWebPage_trash@{ shape: rectangle, label: "Корзина" }\n  YourtaskPageMapWebPage_spaces@{ shape: rectangle, label: "Пространства" }\n  YourtaskPageMapWebPage_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n  YourtaskPageMapWebPage_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n  YourtaskPageMapWebPage_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n  YourtaskPageMapWebPage_boards@{ shape: rectangle, label: "Доски" }\n  YourtaskPageMapWebPage_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n  YourtaskPageMapWebPage_boards_id@{ shape: rectangle, label: "Доска" }\n  YourtaskPageMapWebPage_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n  YourtaskPageMapWebPage_tickets_key_drawer@{ shape: rectangle, label: "Карточка поверх доски" }\n  YourtaskPageMapWebPage_search@{ shape: rectangle, label: "Поиск TQL" }\n  YourtaskPageMapWebPage_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n  YourtaskPageMapWebPage_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n  YourtaskPageMapWebPage_tickets_key@{ shape: rectangle, label: "Карточка тикета" }\n  YourtaskPageMapWebPage_group_work -. "`/`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug?tab=boards`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_spaces_slug -. "`Доски`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug?tab=tickets`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug?tab=milestones`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug?tab=links`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug?tab=settings`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug/tree`" .-> YourtaskPageMapWebPage_spaces_slug_tree\n  YourtaskPageMapWebPage_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWebPage_spaces_slug_tree\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWebPage_spaces_slug_tree\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWebPage_spaces_slug_tree\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWebPage_spaces_slug_tree\n  YourtaskPageMapWebPage_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWebPage_spaces_slug_tree\n  YourtaskPageMapWebPage_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWebPage_spaces_slug_tree\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_group_work -. "`/spaces/:slug/tree?root=:key`" .-> YourtaskPageMapWebPage_spaces_slug_tree_branch\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Все пространства`" .-> YourtaskPageMapWebPage_spaces\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Обзор`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Доски`" .-> YourtaskPageMapWebPage_spaces_slug_boards\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Тикеты`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Вехи`" .-> YourtaskPageMapWebPage_spaces_slug_milestones\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Ссылки`" .-> YourtaskPageMapWebPage_spaces_slug_links\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Настройки`" .-> YourtaskPageMapWebPage_spaces_slug_settings\n  YourtaskPageMapWebPage_group_work -. "`/boards`" .-> YourtaskPageMapWebPage_boards\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Все доски`" .-> YourtaskPageMapWebPage_boards\n  YourtaskPageMapWebPage_group_work -. "`/boards/:id`" .-> YourtaskPageMapWebPage_boards_id\n  YourtaskPageMapWebPage_spaces_slug_boards -. "`Открыть доску пространства`" .-> YourtaskPageMapWebPage_boards_id\n  YourtaskPageMapWebPage_boards -. "`Открыть доску или результат создания`" .-> YourtaskPageMapWebPage_boards_id\n  YourtaskPageMapWebPage_boards_id -. "`Пространство-владелец`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_boards_id -. "`Список досок`" .-> YourtaskPageMapWebPage_boards\n  YourtaskPageMapWebPage_group_work -. "`/boards/:id`" .-> YourtaskPageMapWebPage_boards_id_mine\n  YourtaskPageMapWebPage_boards_id_mine -. "`Список досок`" .-> YourtaskPageMapWebPage_boards\n  YourtaskPageMapWebPage_group_work -. "`/tickets/:key`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_spaces_slug_tickets -. "`Открыть тикет или результат создания`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_spaces_slug_milestones -. "`Открыть тикет вехи`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_spaces_slug_tree -. "`Открыть узел`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_spaces_slug_tree_branch -. "`Вернуться к корню или открыть узел`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_boards_id_mine -. "`Открыть баг, фичу или карточку`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_tickets_key -. "`Вернуться к пространству`" .-> YourtaskPageMapWebPage_spaces_slug\n  YourtaskPageMapWebPage_tickets_key -. "`Открыть ветку тикета`" .-> YourtaskPageMapWebPage_spaces_slug_tree_branch\n  YourtaskPageMapWebPage_group_work -. "`/tickets/:key`" .-> YourtaskPageMapWebPage_tickets_key_drawer\n  YourtaskPageMapWebPage_boards_id -. "`Открыть карточку поверх доски`" .-> YourtaskPageMapWebPage_tickets_key_drawer\n  YourtaskPageMapWebPage_tickets_key_drawer -. "`Закрыть и вернуться на доску`" .-> YourtaskPageMapWebPage_boards_id\n  YourtaskPageMapWebPage_tickets_key_drawer -. "`Развернуть на всю страницу`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_group_work -. "`/search`" .-> YourtaskPageMapWebPage_search\n  YourtaskPageMapWebPage_boards_id -. "`Поиск и нагрузка участника`" .-> YourtaskPageMapWebPage_search\n  YourtaskPageMapWebPage_search -. "`Открыть результат`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_group_work -. "`/link-document`" .-> YourtaskPageMapWebPage_link_document\n  YourtaskPageMapWebPage_link_document -. "`Открыть связанную карточку`" .-> YourtaskPageMapWebPage_tickets_key\n  YourtaskPageMapWebPage_group_work -. "`/trash`" .-> YourtaskPageMapWebPage_trash\n  YourtaskPageMapWebPage_trash -. "`Открыть тикеты пространства по следу родителя`" .-> YourtaskPageMapWebPage_spaces_slug_tickets\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWebPage_group_work,YourtaskPageMapWebPage_spaces_slug_tree_branch,YourtaskPageMapWebPage_boards_id_mine,YourtaskPageMapWebPage_link_document,YourtaskPageMapWebPage_trash,YourtaskPageMapWebPage_spaces,YourtaskPageMapWebPage_spaces_slug,YourtaskPageMapWebPage_spaces_slug_boards,YourtaskPageMapWebPage_spaces_slug_tickets,YourtaskPageMapWebPage_boards,YourtaskPageMapWebPage_spaces_slug_milestones,YourtaskPageMapWebPage_boards_id,YourtaskPageMapWebPage_spaces_slug_links,YourtaskPageMapWebPage_tickets_key_drawer,YourtaskPageMapWebPage_search,YourtaskPageMapWebPage_spaces_slug_settings,YourtaskPageMapWebPage_spaces_slug_tree,YourtaskPageMapWebPage_tickets_key primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_pages_admin`:return`---
title: "YourTask — Вход, аккаунт, доступ и эксплуатация"
---
graph LR
  YourtaskPageMapWebPage_group_admin@{ shape: rectangle, label: "Вход, аккаунт, доступ и эксплуатация" }
  YourtaskPageMapWebPage_login@{ shape: rectangle, label: "Вход" }
  YourtaskPageMapWebPage_help@{ shape: rectangle, label: "Справка" }
  YourtaskPageMapWebPage_access_profiles_id@{ shape: rectangle, label: "Карточка профиля прав" }
  YourtaskPageMapWebPage_settings_notifications@{ shape: rectangle, label: "Настройки уведомлений" }
  YourtaskPageMapWebPage_settings_backup@{ shape: rectangle, label: "Резервное копирование" }
  YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id@{ shape: rectangle, label: "Bot и подтверждение карточек" }
  YourtaskPageMapWebPage_people@{ shape: rectangle, label: "Люди" }
  YourtaskPageMapWebPage_people_id_self@{ shape: rectangle, label: "Свой профиль" }
  YourtaskPageMapWebPage_access@{ shape: rectangle, label: "Права, участники и роли" }
  YourtaskPageMapWebPage_people_catalog_report@{ shape: rectangle, label: "Сверка справочника" }
  YourtaskPageMapWebPage_settings_sessions@{ shape: rectangle, label: "Сеансы" }
  YourtaskPageMapWebPage_integrations_ys_ai@{ shape: rectangle, label: "Bot и подключение" }
  YourtaskPageMapWebPage_people_id@{ shape: rectangle, label: "Карточка участника" }
  YourtaskPageMapWebPage_group_admin -. "\`/login\`" .-> YourtaskPageMapWebPage_login
  YourtaskPageMapWebPage_group_admin -. "\`/help\`" .-> YourtaskPageMapWebPage_help
  YourtaskPageMapWebPage_group_admin -. "\`/access\`" .-> YourtaskPageMapWebPage_access
  YourtaskPageMapWebPage_group_admin -. "\`/access/profiles/:id\`" .-> YourtaskPageMapWebPage_access_profiles_id
  YourtaskPageMapWebPage_access_profiles_id -. "\`Назад к профилям и выдачам\`" .-> YourtaskPageMapWebPage_access
  YourtaskPageMapWebPage_group_admin -. "\`/settings/notifications\`" .-> YourtaskPageMapWebPage_settings_notifications
  YourtaskPageMapWebPage_group_admin -. "\`/settings/sessions\`" .-> YourtaskPageMapWebPage_settings_sessions
  YourtaskPageMapWebPage_group_admin -. "\`/settings/backup\`" .-> YourtaskPageMapWebPage_settings_backup
  YourtaskPageMapWebPage_group_admin -. "\`/integrations/ys-ai\`" .-> YourtaskPageMapWebPage_integrations_ys_ai
  YourtaskPageMapWebPage_group_admin -. "\`/integrations/ys-ai/ticket-plans/:id\`" .-> YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id
  YourtaskPageMapWebPage_group_admin -. "\`/people\`" .-> YourtaskPageMapWebPage_people
  YourtaskPageMapWebPage_group_admin -. "\`/people/catalog-report\`" .-> YourtaskPageMapWebPage_people_catalog_report
  YourtaskPageMapWebPage_people -. "\`Отчёт каталога для суперадмина\`" .-> YourtaskPageMapWebPage_people_catalog_report
  YourtaskPageMapWebPage_group_admin -. "\`/people/:id\`" .-> YourtaskPageMapWebPage_people_id
  YourtaskPageMapWebPage_people -. "\`Открыть участника\`" .-> YourtaskPageMapWebPage_people_id
  YourtaskPageMapWebPage_people_catalog_report -. "\`Открыть карточку участника из отчёта\`" .-> YourtaskPageMapWebPage_people_id
  YourtaskPageMapWebPage_people_id -. "\`Назад к каталогу\`" .-> YourtaskPageMapWebPage_people
  YourtaskPageMapWebPage_people_id -. "\`Открыть отчёт каталога при наличии права\`" .-> YourtaskPageMapWebPage_people_catalog_report
  YourtaskPageMapWebPage_group_admin -. "\`/people/:id\`" .-> YourtaskPageMapWebPage_people_id_self
  YourtaskPageMapWebPage_people_id_self -. "\`Открыть сеансы\`" .-> YourtaskPageMapWebPage_settings_sessions
  YourtaskPageMapWebPage_people_id_self -. "\`Управлять доступом бота\`" .-> YourtaskPageMapWebPage_integrations_ys_ai
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWebPage_group_admin,YourtaskPageMapWebPage_login,YourtaskPageMapWebPage_help,YourtaskPageMapWebPage_access_profiles_id,YourtaskPageMapWebPage_settings_notifications,YourtaskPageMapWebPage_settings_backup,YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id,YourtaskPageMapWebPage_people,YourtaskPageMapWebPage_people_id_self,YourtaskPageMapWebPage_access,YourtaskPageMapWebPage_people_catalog_report,YourtaskPageMapWebPage_settings_sessions,YourtaskPageMapWebPage_integrations_ys_ai,YourtaskPageMapWebPage_people_id primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_pages_directory`:return`---
title: "YourTask — Организационные справочники"
---
graph LR
  YourtaskPageMapWebPage_group_directory@{ shape: rectangle, label: "Организационные справочники" }
  YourtaskPageMapWebPage_guilds@{ shape: rectangle, label: "Колодцы" }
  YourtaskPageMapWebPage_teams@{ shape: rectangle, label: "Фичекоманды" }
  YourtaskPageMapWebPage_dimensions@{ shape: rectangle, label: "Измерения" }
  YourtaskPageMapWebPage_guilds_id@{ shape: rectangle, label: "Колодец" }
  YourtaskPageMapWebPage_teams_id@{ shape: rectangle, label: "Фичекоманда" }
  YourtaskPageMapWebPage_dimensions_id@{ shape: rectangle, label: "Карточка измерения" }
  YourtaskPageMapWebPage_group_directory -. "\`/guilds\`" .-> YourtaskPageMapWebPage_guilds
  YourtaskPageMapWebPage_group_directory -. "\`/guilds/:id\`" .-> YourtaskPageMapWebPage_guilds_id
  YourtaskPageMapWebPage_guilds -. "\`Открыть карточку группы\`" .-> YourtaskPageMapWebPage_guilds_id
  YourtaskPageMapWebPage_guilds_id -. "\`К списку групп\`" .-> YourtaskPageMapWebPage_guilds
  YourtaskPageMapWebPage_group_directory -. "\`/teams\`" .-> YourtaskPageMapWebPage_teams
  YourtaskPageMapWebPage_group_directory -. "\`/teams/:id\`" .-> YourtaskPageMapWebPage_teams_id
  YourtaskPageMapWebPage_teams -. "\`Открыть карточку группы\`" .-> YourtaskPageMapWebPage_teams_id
  YourtaskPageMapWebPage_teams_id -. "\`К списку групп\`" .-> YourtaskPageMapWebPage_teams
  YourtaskPageMapWebPage_group_directory -. "\`/dimensions\`" .-> YourtaskPageMapWebPage_dimensions
  YourtaskPageMapWebPage_group_directory -. "\`/dimensions/:id\`" .-> YourtaskPageMapWebPage_dimensions_id
  YourtaskPageMapWebPage_dimensions -. "\`Открыть измерение\`" .-> YourtaskPageMapWebPage_dimensions_id
  YourtaskPageMapWebPage_dimensions_id -. "\`К списку измерений\`" .-> YourtaskPageMapWebPage_dimensions
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWebPage_group_directory,YourtaskPageMapWebPage_guilds,YourtaskPageMapWebPage_teams,YourtaskPageMapWebPage_dimensions,YourtaskPageMapWebPage_guilds_id,YourtaskPageMapWebPage_teams_id,YourtaskPageMapWebPage_dimensions_id primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_pages_setup`:return'---\ntitle: "YourTask — Конструктор и настройка процесса"\n---\ngraph LR\n  YourtaskPageMapWebPage_group_setup@{ shape: rectangle, label: "Конструктор и настройка процесса" }\n  YourtaskPageMapWebPage_process_hints@{ shape: rectangle, label: "Как у нас" }\n  YourtaskPageMapWebPage_types@{ shape: rectangle, label: "Типы тикетов" }\n  YourtaskPageMapWebPage_types_id_scheme_space@{ shape: rectangle, label: "Схема статусов пространства" }\n  YourtaskPageMapWebPage_fields@{ shape: rectangle, label: "Поля тикетов" }\n  YourtaskPageMapWebPage_estimates@{ shape: rectangle, label: "Шкалы оценок" }\n  YourtaskPageMapWebPage_estimates_space@{ shape: rectangle, label: "Конвертер оценок пространства" }\n  YourtaskPageMapWebPage_link_types@{ shape: rectangle, label: "Типы связей" }\n  YourtaskPageMapWebPage_tags@{ shape: rectangle, label: "Теги" }\n  YourtaskPageMapWebPage_attachment_settings@{ shape: rectangle, label: "Ограничения вложений" }\n  YourtaskPageMapWebPage_types_id@{ shape: rectangle, label: "Настройка типа" }\n  YourtaskPageMapWebPage_fields_id@{ shape: rectangle, label: "Настройка поля" }\n  YourtaskPageMapWebPage_types_id_scheme@{ shape: rectangle, label: "Схема статусов" }\n  YourtaskPageMapWebPage_templates_id@{ shape: rectangle, label: "Шаблон тикета" }\n  YourtaskPageMapWebPage_group_setup -. "`/process-hints`" .-> YourtaskPageMapWebPage_process_hints\n  YourtaskPageMapWebPage_group_setup -. "`/types`" .-> YourtaskPageMapWebPage_types\n  YourtaskPageMapWebPage_group_setup -. "`/types/:id`" .-> YourtaskPageMapWebPage_types_id\n  YourtaskPageMapWebPage_types -. "`Открыть или создать тип`" .-> YourtaskPageMapWebPage_types_id\n  YourtaskPageMapWebPage_types_id -. "`К списку типов`" .-> YourtaskPageMapWebPage_types\n  YourtaskPageMapWebPage_group_setup -. "`/types/:id/scheme`" .-> YourtaskPageMapWebPage_types_id_scheme\n  YourtaskPageMapWebPage_types -. "`Открыть схему статусов`" .-> YourtaskPageMapWebPage_types_id_scheme\n  YourtaskPageMapWebPage_types_id -. "`Открыть схему статусов`" .-> YourtaskPageMapWebPage_types_id_scheme\n  YourtaskPageMapWebPage_types_id_scheme -. "`Назад к типу тикета`" .-> YourtaskPageMapWebPage_types_id\n  YourtaskPageMapWebPage_group_setup -. "`/types/:id/scheme?space=:spaceId`" .-> YourtaskPageMapWebPage_types_id_scheme_space\n  YourtaskPageMapWebPage_types_id_scheme_space -. "`Назад к типу тикета`" .-> YourtaskPageMapWebPage_types_id\n  YourtaskPageMapWebPage_group_setup -. "`/templates/:id`" .-> YourtaskPageMapWebPage_templates_id\n  YourtaskPageMapWebPage_types -. "`Открыть шаблон типа`" .-> YourtaskPageMapWebPage_templates_id\n  YourtaskPageMapWebPage_types_id -. "`Открыть редактор шаблона`" .-> YourtaskPageMapWebPage_templates_id\n  YourtaskPageMapWebPage_templates_id -. "`Вернуться к типу`" .-> YourtaskPageMapWebPage_types_id\n  YourtaskPageMapWebPage_group_setup -. "`/fields`" .-> YourtaskPageMapWebPage_fields\n  YourtaskPageMapWebPage_group_setup -. "`/fields/:id`" .-> YourtaskPageMapWebPage_fields_id\n  YourtaskPageMapWebPage_fields -. "`Открыть свойства поля`" .-> YourtaskPageMapWebPage_fields_id\n  YourtaskPageMapWebPage_fields_id -. "`К списку полей`" .-> YourtaskPageMapWebPage_fields\n  YourtaskPageMapWebPage_group_setup -. "`/estimates`" .-> YourtaskPageMapWebPage_estimates\n  YourtaskPageMapWebPage_group_setup -. "`/estimates?space=:spaceId`" .-> YourtaskPageMapWebPage_estimates_space\n  YourtaskPageMapWebPage_group_setup -. "`/link-types`" .-> YourtaskPageMapWebPage_link_types\n  YourtaskPageMapWebPage_group_setup -. "`/tags`" .-> YourtaskPageMapWebPage_tags\n  YourtaskPageMapWebPage_group_setup -. "`/attachment-settings`" .-> YourtaskPageMapWebPage_attachment_settings\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWebPage_group_setup,YourtaskPageMapWebPage_process_hints,YourtaskPageMapWebPage_types,YourtaskPageMapWebPage_types_id_scheme_space,YourtaskPageMapWebPage_fields,YourtaskPageMapWebPage_estimates,YourtaskPageMapWebPage_estimates_space,YourtaskPageMapWebPage_link_types,YourtaskPageMapWebPage_tags,YourtaskPageMapWebPage_attachment_settings,YourtaskPageMapWebPage_types_id,YourtaskPageMapWebPage_fields_id,YourtaskPageMapWebPage_types_id_scheme,YourtaskPageMapWebPage_templates_id primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces`:return`---
title: "YourTask — Пространства"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }
    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_spaces_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_spaces_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_spaces
  YourtaskPageMapWeb.Page_spaces -. "\`GET /api/v1/spaces; POST /api/v1/spaces\`" .-> YourtaskPageMapApi.Page_spaces_1
  YourtaskPageMapWeb.Page_spaces -. "\`GET /api/v1/space-templates; POST /api/v1/space-templates/:id/instantiate\`" .-> YourtaskPageMapApi.Page_spaces_2
  YourtaskPageMapApi.Page_spaces_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_spaces_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_spaces_slug
  YourtaskPageMapWeb.Page_spaces -. "\`Открыть карточку или созданное пространство\`" .-> YourtaskPageMapWeb.Page_spaces_slug
  YourtaskPageMapWeb.Page_spaces_slug -. "\`Все пространства\`" .-> YourtaskPageMapWeb.Page_spaces
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapWeb.Page_spaces_slug,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_1,YourtaskPageMapApi.Page_spaces_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_spaces_slug`:return'---\ntitle: "YourTask — Обзор пространства"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_1@{ shape: rectangle, label: "Основной API" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_1\n  YourtaskPageMapApi.Page_spaces_slug_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_1,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug_tree,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces_slug_links,YourtaskPageMapWeb.Page_spaces_slug_settings,YourtaskPageMapWeb.Page_spaces primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces_slug_boards`:return'---\ntitle: "YourTask — Доски пространства"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n    YourtaskPageMapWeb.Page_boards@{ shape: rectangle, label: "Доски" }\n    YourtaskPageMapWeb.Page_boards_id@{ shape: rectangle, label: "Доска" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_boards_1@{ shape: rectangle, label: "Основной API" }\n    YourtaskPageMapApi.Page_spaces_slug_boards_2@{ shape: rectangle, label: "Дополнительный API" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_boards_1\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`GET /api/v1/boards`" .-> YourtaskPageMapApi.Page_spaces_slug_boards_2\n  YourtaskPageMapApi.Page_spaces_slug_boards_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_boards_2 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все доски`" .-> YourtaskPageMapWeb.Page_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_boards_id\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Открыть доску пространства`" .-> YourtaskPageMapWeb.Page_boards_id\n  YourtaskPageMapWeb.Page_boards -. "`Открыть доску или результат создания`" .-> YourtaskPageMapWeb.Page_boards_id\n  YourtaskPageMapWeb.Page_boards_id -. "`Пространство-владелец`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_boards_id -. "`Список досок`" .-> YourtaskPageMapWeb.Page_boards\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapWeb.Page_boards,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_boards_1,YourtaskPageMapApi.Page_spaces_slug_boards_2,YourtaskPageMapWeb.Page_boards_id,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapWeb.Page_spaces_slug_tree,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces_slug_links,YourtaskPageMapWeb.Page_spaces_slug_settings primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces_slug_tickets`:return'---\ntitle: "YourTask — Тикеты пространства"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_tickets_1@{ shape: rectangle, label: "Основной API" }\n    YourtaskPageMapApi.Page_spaces_slug_tickets_2@{ shape: rectangle, label: "Дополнительный API" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_tickets_1\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`GET /api/v1/tickets?spaceId=:id; POST /api/v1/tickets; POST /api/v1/tickets/bulk`" .-> YourtaskPageMapApi.Page_spaces_slug_tickets_2\n  YourtaskPageMapApi.Page_spaces_slug_tickets_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_tickets_2 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Открыть тикет или результат создания`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Открыть узел`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Открыть тикет вехи`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_tickets_key -. "`Вернуться к пространству`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_tickets_1,YourtaskPageMapApi.Page_spaces_slug_tickets_2,YourtaskPageMapWeb.Page_spaces_slug,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapWeb.Page_spaces_slug_tree,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces_slug_links,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapWeb.Page_spaces_slug_settings primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces_slug_milestones`:return'---\ntitle: "YourTask — Вехи пространства"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_milestones_1@{ shape: rectangle, label: "Основной API" }\n    YourtaskPageMapApi.Page_spaces_slug_milestones_2@{ shape: rectangle, label: "Дополнительный API" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_milestones_1\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`GET /api/v1/spaces/:id/milestones; DELETE /api/v1/spaces/:id/milestones/:ticketKey`" .-> YourtaskPageMapApi.Page_spaces_slug_milestones_2\n  YourtaskPageMapApi.Page_spaces_slug_milestones_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_milestones_2 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Открыть тикет вехи`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Открыть тикет или результат создания`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Открыть узел`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_tickets_key -. "`Вернуться к пространству`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_milestones_1,YourtaskPageMapApi.Page_spaces_slug_milestones_2,YourtaskPageMapWeb.Page_spaces_slug,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapWeb.Page_spaces_slug_tree,YourtaskPageMapWeb.Page_spaces_slug_links,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapWeb.Page_spaces_slug_settings primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces_slug_links`:return'---\ntitle: "YourTask — Закреплённые ссылки"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_links_1@{ shape: rectangle, label: "Основной API" }\n    YourtaskPageMapApi.Page_spaces_slug_links_2@{ shape: rectangle, label: "Дополнительный API" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_links_1\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`GET /api/v1/spaces/:id/pinned-links; POST /api/v1/spaces/:id/pinned-links; DELETE /api/v1/pinned-links/:id`" .-> YourtaskPageMapApi.Page_spaces_slug_links_2\n  YourtaskPageMapApi.Page_spaces_slug_links_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_links_2 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug_links,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_links_1,YourtaskPageMapApi.Page_spaces_slug_links_2,YourtaskPageMapWeb.Page_spaces_slug,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapWeb.Page_spaces_slug_tree,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces_slug_settings primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces_slug_settings`:return'---\ntitle: "YourTask — Настройки пространства"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n    YourtaskPageMapWeb.Page_types_id_scheme_space@{ shape: rectangle, label: "Схема статусов пространства" }\n    YourtaskPageMapWeb.Page_estimates_space@{ shape: rectangle, label: "Конвертер оценок пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_settings_1@{ shape: rectangle, label: "Основной API" }\n    YourtaskPageMapApi.Page_spaces_slug_settings_2@{ shape: rectangle, label: "Дополнительный API" }\n    YourtaskPageMapApi.Page_spaces_slug_settings_3@{ shape: rectangle, label: "Связанный API" }\n    YourtaskPageMapApi.Page_spaces_slug_settings_4@{ shape: rectangle, label: "API 4" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_settings_1\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`PATCH /api/v1/spaces/:id`" .-> YourtaskPageMapApi.Page_spaces_slug_settings_2\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`GET /api/v1/spaces/:id/export`" .-> YourtaskPageMapApi.Page_spaces_slug_settings_3\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`GET /api/v1/space-templates; POST /api/v1/spaces/:id/templates; PATCH /api/v1/space-templates/:id; DELETE /api/v1/space-templates/:id`" .-> YourtaskPageMapApi.Page_spaces_slug_settings_4\n  YourtaskPageMapApi.Page_spaces_slug_settings_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_settings_2 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_settings_3 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_settings_4 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_types_id_scheme_space\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Схема типа в пространстве`" .-> YourtaskPageMapWeb.Page_types_id_scheme_space\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_estimates_space\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Конвертер оценок пространства`" .-> YourtaskPageMapWeb.Page_estimates_space\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug_settings,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapWeb.Page_types_id_scheme_space,YourtaskPageMapWeb.Page_estimates_space,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_settings_1,YourtaskPageMapApi.Page_spaces_slug_settings_2,YourtaskPageMapApi.Page_spaces_slug_settings_3,YourtaskPageMapApi.Page_spaces_slug_settings_4,YourtaskPageMapWeb.Page_spaces_slug,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapWeb.Page_spaces_slug_tree,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces_slug_links primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces_slug_tree`:return'---\ntitle: "YourTask — Дерево пространства"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree@{ shape: rectangle, label: "Дерево пространства" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_tree_1@{ shape: rectangle, label: "Основной API" }\n    YourtaskPageMapApi.Page_spaces_slug_tree_2@{ shape: rectangle, label: "Дополнительный API" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_tree_1\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`GET /api/v1/tree?spaceId=:id; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap`" .-> YourtaskPageMapApi.Page_spaces_slug_tree_2\n  YourtaskPageMapApi.Page_spaces_slug_tree_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_tree_2 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Дерево`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tree -. "`Открыть узел`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Открыть тикет или результат создания`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Открыть тикет вехи`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_tickets_key -. "`Вернуться к пространству`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug_tree,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_tree_1,YourtaskPageMapApi.Page_spaces_slug_tree_2,YourtaskPageMapWeb.Page_spaces_slug,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces_slug_links,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapWeb.Page_spaces_slug_settings primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_spaces_slug_tree_branch`:return'---\ntitle: "YourTask — Ветка тикета"\n---\ngraph LR\n  subgraph YourtaskPageMapWeb["`Интерфейс и маршруты`"]\n    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }\n    YourtaskPageMapWeb.Page_spaces_slug_tree_branch@{ shape: rectangle, label: "Ветка тикета" }\n    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_boards@{ shape: rectangle, label: "Доски пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_milestones@{ shape: rectangle, label: "Вехи пространства" }\n    YourtaskPageMapWeb.Page_spaces_slug_links@{ shape: rectangle, label: "Закреплённые ссылки" }\n    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }\n    YourtaskPageMapWeb.Page_spaces_slug_settings@{ shape: rectangle, label: "Настройки пространства" }\n  end\n  subgraph YourtaskPageMapApi["`API и данные экранов`"]\n    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }\n    YourtaskPageMapApi.Page_spaces_slug_tree_branch_1@{ shape: rectangle, label: "Основной API" }\n    YourtaskPageMapApi.Page_spaces_slug_tree_branch_2@{ shape: rectangle, label: "Дополнительный API" }\n  end\n  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }\n  YourtaskPageMapWeb.Page_router -. "`Запрашивает сессию и данные оболочки`" .-> YourtaskPageMapApi.Page_context\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree_branch\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`GET /api/v1/spaces/:slug`" .-> YourtaskPageMapApi.Page_spaces_slug_tree_branch_1\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`GET /api/v1/tree?rootKey=:key; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap`" .-> YourtaskPageMapApi.Page_spaces_slug_tree_branch_2\n  YourtaskPageMapApi.Page_spaces_slug_tree_branch_1 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapApi.Page_spaces_slug_tree_branch_2 -. "`Использует продуктовые данные YourTask`" .-> YourtaskDatabase\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces -. "`Открыть карточку или созданное пространство`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_boards -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_links -. "`Настройки`" .-> YourtaskPageMapWeb.Page_spaces_slug_settings\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Все пространства`" .-> YourtaskPageMapWeb.Page_spaces\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Обзор`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Доски`" .-> YourtaskPageMapWeb.Page_spaces_slug_boards\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Тикеты`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Вехи`" .-> YourtaskPageMapWeb.Page_spaces_slug_milestones\n  YourtaskPageMapWeb.Page_spaces_slug_settings -. "`Ссылки`" .-> YourtaskPageMapWeb.Page_spaces_slug_links\n  YourtaskPageMapWeb.Page_router -. "`Открывает компонент после проверки сессии`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "`Вернуться к корню или открыть узел`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_tickets -. "`Открыть тикет или результат создания`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_spaces_slug_milestones -. "`Открыть тикет вехи`" .-> YourtaskPageMapWeb.Page_tickets_key\n  YourtaskPageMapWeb.Page_tickets_key -. "`Открыть ветку тикета`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree_branch\n  YourtaskPageMapWeb.Page_tickets_key -. "`Вернуться к пространству`" .-> YourtaskPageMapWeb.Page_spaces_slug\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_spaces_slug_tree_branch,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_spaces_slug_tree_branch_1,YourtaskPageMapApi.Page_spaces_slug_tree_branch_2,YourtaskPageMapWeb.Page_spaces_slug,YourtaskDatabase,YourtaskPageMapWeb.Page_spaces_slug_boards,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapWeb.Page_spaces_slug_milestones,YourtaskPageMapWeb.Page_spaces_slug_links,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapWeb.Page_spaces_slug_settings primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`yourtask_page_boards`:return`---
title: "YourTask — Доски"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_boards@{ shape: rectangle, label: "Доски" }
    YourtaskPageMapWeb.Page_boards_id@{ shape: rectangle, label: "Доска" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_boards_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_boards_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_boards
  YourtaskPageMapWeb.Page_boards -. "\`GET /api/v1/boards; POST /api/v1/boards\`" .-> YourtaskPageMapApi.Page_boards_1
  YourtaskPageMapWeb.Page_boards -. "\`GET /api/v1/board-templates; POST /api/v1/board-templates/:id/instantiate\`" .-> YourtaskPageMapApi.Page_boards_2
  YourtaskPageMapApi.Page_boards_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_boards_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_boards_id
  YourtaskPageMapWeb.Page_boards -. "\`Открыть доску или результат создания\`" .-> YourtaskPageMapWeb.Page_boards_id
  YourtaskPageMapWeb.Page_boards_id -. "\`Список досок\`" .-> YourtaskPageMapWeb.Page_boards
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_boards,YourtaskPageMapWeb.Page_boards_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_boards_1,YourtaskPageMapApi.Page_boards_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_boards_id`:return`---
title: "YourTask — Доска"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_boards_id@{ shape: rectangle, label: "Доска" }
    YourtaskPageMapWeb.Page_boards@{ shape: rectangle, label: "Доски" }
    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }
    YourtaskPageMapWeb.Page_search@{ shape: rectangle, label: "Поиск TQL" }
    YourtaskPageMapWeb.Page_tickets_key_drawer@{ shape: rectangle, label: "Карточка поверх доски" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_boards_id_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_boards_id_2@{ shape: rectangle, label: "Дополнительный API" }
    YourtaskPageMapApi.Page_boards_id_3@{ shape: rectangle, label: "Связанный API" }
    YourtaskPageMapApi.Page_boards_id_4@{ shape: rectangle, label: "API 4" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_boards_id
  YourtaskPageMapWeb.Page_boards_id -. "\`GET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move\`" .-> YourtaskPageMapApi.Page_boards_id_1
  YourtaskPageMapWeb.Page_boards_id -. "\`PATCH /api/v1/boards/:id; PUT /api/v1/boards/:id/zones; POST /api/v1/boards/:id/tickets\`" .-> YourtaskPageMapApi.Page_boards_id_2
  YourtaskPageMapWeb.Page_boards_id -. "\`GET /api/v1/events\`" .-> YourtaskPageMapApi.Page_boards_id_3
  YourtaskPageMapWeb.Page_boards_id -. "\`POST /api/v1/boards/:id/order\`" .-> YourtaskPageMapApi.Page_boards_id_4
  YourtaskPageMapApi.Page_boards_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_boards_id_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_boards_id_4 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_boards
  YourtaskPageMapWeb.Page_boards_id -. "\`Список досок\`" .-> YourtaskPageMapWeb.Page_boards
  YourtaskPageMapWeb.Page_boards -. "\`Открыть доску или результат создания\`" .-> YourtaskPageMapWeb.Page_boards_id
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_spaces_slug
  YourtaskPageMapWeb.Page_boards_id -. "\`Пространство-владелец\`" .-> YourtaskPageMapWeb.Page_spaces_slug
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_search
  YourtaskPageMapWeb.Page_boards_id -. "\`Поиск и нагрузка участника\`" .-> YourtaskPageMapWeb.Page_search
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key_drawer
  YourtaskPageMapWeb.Page_boards_id -. "\`Открыть карточку поверх доски\`" .-> YourtaskPageMapWeb.Page_tickets_key_drawer
  YourtaskPageMapWeb.Page_tickets_key_drawer -. "\`Закрыть и вернуться на доску\`" .-> YourtaskPageMapWeb.Page_boards_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_boards_id,YourtaskPageMapWeb.Page_boards,YourtaskPageMapWeb.Page_spaces_slug,YourtaskPageMapWeb.Page_search,YourtaskPageMapWeb.Page_tickets_key_drawer,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_boards_id_1,YourtaskPageMapApi.Page_boards_id_2,YourtaskPageMapApi.Page_boards_id_3,YourtaskPageMapApi.Page_boards_id_4,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_boards_id_mine`:return`---
title: "YourTask — Личная доска «Мои задачи»"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_boards_id_mine@{ shape: rectangle, label: "Личная доска «Мои задачи»" }
    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }
    YourtaskPageMapWeb.Page_boards@{ shape: rectangle, label: "Доски" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_boards_id_mine_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_boards_id_mine_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_boards_id_mine
  YourtaskPageMapWeb.Page_boards_id_mine -. "\`GET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move\`" .-> YourtaskPageMapApi.Page_boards_id_mine_1
  YourtaskPageMapWeb.Page_boards_id_mine -. "\`GET /api/v1/rework/mine\`" .-> YourtaskPageMapApi.Page_boards_id_mine_2
  YourtaskPageMapApi.Page_boards_id_mine_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_boards_id_mine_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_boards_id_mine -. "\`Открыть баг, фичу или карточку\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_boards
  YourtaskPageMapWeb.Page_boards_id_mine -. "\`Список досок\`" .-> YourtaskPageMapWeb.Page_boards
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_boards_id_mine,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapWeb.Page_boards,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_boards_id_mine_1,YourtaskPageMapApi.Page_boards_id_mine_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_tickets_key`:return`---
title: "YourTask — Карточка тикета"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }
    YourtaskPageMapWeb.Page_spaces_slug_tree_branch@{ shape: rectangle, label: "Ветка тикета" }
    YourtaskPageMapWeb.Page_spaces_slug@{ shape: rectangle, label: "Обзор пространства" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_tickets_key_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_tickets_key_2@{ shape: rectangle, label: "Дополнительный API" }
    YourtaskPageMapApi.Page_tickets_key_3@{ shape: rectangle, label: "Связанный API" }
    YourtaskPageMapApi.Page_tickets_key_4@{ shape: rectangle, label: "API 4" }
    YourtaskPageMapApi.Page_tickets_key_5@{ shape: rectangle, label: "API 5" }
  end
  YourtaskAttachments@{ shape: rectangle, label: "Хранилище вложений" }
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_tickets_key -. "\`GET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility\`" .-> YourtaskPageMapApi.Page_tickets_key_1
  YourtaskPageMapWeb.Page_tickets_key -. "\`GET /api/v1/tickets/:key/history; GET/POST /api/v1/tickets/:key/comments\`" .-> YourtaskPageMapApi.Page_tickets_key_2
  YourtaskPageMapWeb.Page_tickets_key -. "\`GET/POST /api/v1/tickets/:key/links; GET/POST /api/v1/tickets/:key/web-links\`" .-> YourtaskPageMapApi.Page_tickets_key_3
  YourtaskPageMapWeb.Page_tickets_key -. "\`GET /api/v1/tickets/:key/attachments; POST /api/v1/tickets/:key/uploads; GET/DELETE /api/v1/attachments/:id\`" .-> YourtaskPageMapApi.Page_tickets_key_4
  YourtaskPageMapWeb.Page_tickets_key -. "\`GET /api/v1/tickets/:key/rework; POST /api/v1/tickets/:key/test-bugs\`" .-> YourtaskPageMapApi.Page_tickets_key_5
  YourtaskPageMapApi.Page_tickets_key_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_tickets_key_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_tickets_key_3 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_tickets_key_4 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_tickets_key_5 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_spaces_slug
  YourtaskPageMapWeb.Page_tickets_key -. "\`Вернуться к пространству\`" .-> YourtaskPageMapWeb.Page_spaces_slug
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree_branch
  YourtaskPageMapWeb.Page_tickets_key -. "\`Открыть ветку тикета\`" .-> YourtaskPageMapWeb.Page_spaces_slug_tree_branch
  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "\`Вернуться к корню или открыть узел\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_spaces_slug_tree_branch -. "\`Обзор\`" .-> YourtaskPageMapWeb.Page_spaces_slug
  YourtaskPageMapApi.Page_tickets_key_4 -. "\`Читает и сохраняет содержимое вложений по правам\`" .-> YourtaskAttachments
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapWeb.Page_spaces_slug_tree_branch,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_tickets_key_1,YourtaskPageMapApi.Page_tickets_key_2,YourtaskPageMapApi.Page_tickets_key_3,YourtaskPageMapApi.Page_tickets_key_4,YourtaskPageMapApi.Page_tickets_key_5,YourtaskPageMapWeb.Page_spaces_slug,YourtaskAttachments,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_tickets_key_drawer`:return`---
title: "YourTask — Карточка поверх доски"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_tickets_key_drawer@{ shape: rectangle, label: "Карточка поверх доски" }
    YourtaskPageMapWeb.Page_boards_id@{ shape: rectangle, label: "Доска" }
    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_tickets_key_drawer_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key_drawer
  YourtaskPageMapWeb.Page_tickets_key_drawer -. "\`GET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility\`" .-> YourtaskPageMapApi.Page_tickets_key_drawer_1
  YourtaskPageMapApi.Page_tickets_key_drawer_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_boards_id
  YourtaskPageMapWeb.Page_tickets_key_drawer -. "\`Закрыть и вернуться на доску\`" .-> YourtaskPageMapWeb.Page_boards_id
  YourtaskPageMapWeb.Page_boards_id -. "\`Открыть карточку поверх доски\`" .-> YourtaskPageMapWeb.Page_tickets_key_drawer
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_tickets_key_drawer -. "\`Развернуть на всю страницу\`" .-> YourtaskPageMapWeb.Page_tickets_key
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_tickets_key_drawer,YourtaskPageMapWeb.Page_boards_id,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_tickets_key_drawer_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_search`:return`---
title: "YourTask — Поиск TQL"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_search@{ shape: rectangle, label: "Поиск TQL" }
    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_search_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_search
  YourtaskPageMapWeb.Page_search -. "\`GET /api/v1/search; GET /api/v1/search/vocabulary; GET /api/v1/filters; POST /api/v1/filters; DELETE /api/v1/filters/:id\`" .-> YourtaskPageMapApi.Page_search_1
  YourtaskPageMapApi.Page_search_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_search -. "\`Открыть результат\`" .-> YourtaskPageMapWeb.Page_tickets_key
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_search,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_search_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_link_document`:return`---
title: "YourTask — Связать документ YourWiki с карточками"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_link_document@{ shape: rectangle, label: "Связать документ YourWiki с карточками" }
    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_link_document_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_link_document_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_link_document
  YourtaskPageMapWeb.Page_link_document -. "\`GET /api/v1/wiki-link-targets\`" .-> YourtaskPageMapApi.Page_link_document_1
  YourtaskPageMapWeb.Page_link_document -. "\`POST /api/v1/wiki-link-targets\`" .-> YourtaskPageMapApi.Page_link_document_2
  YourtaskPageMapApi.Page_link_document_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_link_document_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_link_document -. "\`Открыть связанную карточку\`" .-> YourtaskPageMapWeb.Page_tickets_key
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_link_document,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_link_document_1,YourtaskPageMapApi.Page_link_document_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_trash`:return`---
title: "YourTask — Корзина"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_trash@{ shape: rectangle, label: "Корзина" }
    YourtaskPageMapWeb.Page_spaces_slug_tickets@{ shape: rectangle, label: "Тикеты пространства" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_trash_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_trash
  YourtaskPageMapWeb.Page_trash -. "\`GET /api/v1/trash; POST /api/v1/trash/restore; POST /api/v1/trash/purge; POST /api/v1/traces/relink; GET /api/v1/trash-settings; PUT /api/v1/trash-settings\`" .-> YourtaskPageMapApi.Page_trash_1
  YourtaskPageMapApi.Page_trash_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets
  YourtaskPageMapWeb.Page_trash -. "\`Открыть тикеты пространства по следу родителя\`" .-> YourtaskPageMapWeb.Page_spaces_slug_tickets
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_trash,YourtaskPageMapWeb.Page_spaces_slug_tickets,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_trash_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_login`:return`---
title: "YourTask — Вход"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_login@{ shape: rectangle, label: "Вход" }
    YourtaskPageMapWeb.Page_spaces@{ shape: rectangle, label: "Пространства" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_login_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Показывает посетителю без сессии\`" .-> YourtaskPageMapWeb.Page_login
  YourtaskPageMapWeb.Page_login -. "\`GET /api/v1/auth/config; GET /api/v1/auth/login; GET /api/v1/auth/callback\`" .-> YourtaskPageMapApi.Page_login_1
  YourtaskPageMapApi.Page_login_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_spaces
  YourtaskPageMapWeb.Page_login -. "\`Продолжить на главную при действующей сессии\`" .-> YourtaskPageMapWeb.Page_spaces
  YourtaskPageMapApi.Page_login_1 -. "\`Переход к YourSpace и обмен кода OIDC\`" .-> YourspaceAppOidc
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_login,YourtaskPageMapWeb.Page_spaces,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_login_1,YourtaskDatabase,YourspaceAppOidc primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_help`:return`---
title: "YourTask — Справка"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_help@{ shape: rectangle, label: "Справка" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
  end
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_help
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_help,YourtaskPageMapApi.Page_context primary
  linkStyle 0,1 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_access`:return`---
title: "YourTask — Права, участники и роли"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_access@{ shape: rectangle, label: "Права, участники и роли" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_access_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_access_2@{ shape: rectangle, label: "Дополнительный API" }
    YourtaskPageMapApi.Page_access_3@{ shape: rectangle, label: "Связанный API" }
    YourtaskPageMapApi.Page_access_4@{ shape: rectangle, label: "API 4" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_access
  YourtaskPageMapWeb.Page_access -. "\`GET /api/v1/access/roles, GET /api/v1/access/roles/eligible, PUT /api/v1/access/roles\`" .-> YourtaskPageMapApi.Page_access_1
  YourtaskPageMapWeb.Page_access -. "\`POST /api/v1/access/roles/profiles, PATCH и DELETE /api/v1/access/roles/profiles/:id\`" .-> YourtaskPageMapApi.Page_access_2
  YourtaskPageMapWeb.Page_access -. "\`PUT /api/v1/access/roles/pm-claim, PUT /api/v1/access/roles/policy, PUT /api/v1/access/roles/administrator\`" .-> YourtaskPageMapApi.Page_access_3
  YourtaskPageMapWeb.Page_access -. "\`GET /api/v1/access/log, GET и POST /api/v1/access/grants, DELETE /api/v1/access/grants/:id\`" .-> YourtaskPageMapApi.Page_access_4
  YourtaskPageMapApi.Page_access_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_access_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_access_3 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_access_4 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_access,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_access_1,YourtaskPageMapApi.Page_access_2,YourtaskPageMapApi.Page_access_3,YourtaskPageMapApi.Page_access_4,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_access_profiles_id`:return`---
title: "YourTask — Карточка профиля прав"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_access_profiles_id@{ shape: rectangle, label: "Карточка профиля прав" }
    YourtaskPageMapWeb.Page_access@{ shape: rectangle, label: "Права, участники и роли" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_access_profiles_id_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_access_profiles_id
  YourtaskPageMapWeb.Page_access_profiles_id -. "\`GET /api/v1/access/profiles; PATCH/DELETE /api/v1/access/profiles/:id\`" .-> YourtaskPageMapApi.Page_access_profiles_id_1
  YourtaskPageMapApi.Page_access_profiles_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_access
  YourtaskPageMapWeb.Page_access_profiles_id -. "\`Назад к профилям и выдачам\`" .-> YourtaskPageMapWeb.Page_access
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_access_profiles_id,YourtaskPageMapWeb.Page_access,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_access_profiles_id_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_settings_notifications`:return`---
title: "YourTask — Настройки уведомлений"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_settings_notifications@{ shape: rectangle, label: "Настройки уведомлений" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_settings_notifications_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_settings_notifications
  YourtaskPageMapWeb.Page_settings_notifications -. "\`GET/PUT /api/v1/me/notification-settings\`" .-> YourtaskPageMapApi.Page_settings_notifications_1
  YourtaskPageMapApi.Page_settings_notifications_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_settings_notifications,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_settings_notifications_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_settings_sessions`:return`---
title: "YourTask — Сеансы"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_settings_sessions@{ shape: rectangle, label: "Сеансы" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_settings_sessions_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_settings_sessions
  YourtaskPageMapWeb.Page_settings_sessions -. "\`GET /api/v1/me/sessions; DELETE /api/v1/me/sessions/:sessionId; POST /api/v1/me/sessions/revoke-all; POST /api/v1/me/sessions/revoke-others\`" .-> YourtaskPageMapApi.Page_settings_sessions_1
  YourtaskPageMapApi.Page_settings_sessions_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_settings_sessions,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_settings_sessions_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_settings_backup`:return`---
title: "YourTask — Резервное копирование"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_settings_backup@{ shape: rectangle, label: "Резервное копирование" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_settings_backup_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_settings_backup
  YourtaskPageMapWeb.Page_settings_backup -. "\`GET/PATCH /api/v1/admin/backup; POST /api/v1/admin/backup/run\`" .-> YourtaskPageMapApi.Page_settings_backup_1
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_settings_backup,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_settings_backup_1 primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_integrations_ys_ai`:return`---
title: "YourTask — Bot и подключение"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_integrations_ys_ai@{ shape: rectangle, label: "Bot и подключение" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_integrations_ys_ai_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_integrations_ys_ai
  YourtaskPageMapWeb.Page_integrations_ys_ai -. "\`POST/DELETE /api/v1/me/bot-ticket-credentials\`" .-> YourtaskPageMapApi.Page_integrations_ys_ai_1
  YourtaskPageMapApi.Page_integrations_ys_ai_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_integrations_ys_ai,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_integrations_ys_ai_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_integrations_ys_ai_ticket_plans_id`:return`---
title: "YourTask — Bot и подтверждение карточек"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_integrations_ys_ai_ticket_plans_id@{ shape: rectangle, label: "Bot и подтверждение карточек" }
    YourtaskPageMapWeb.Page_tickets_key@{ shape: rectangle, label: "Карточка тикета" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_integrations_ys_ai_ticket_plans_id_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_integrations_ys_ai_ticket_plans_id
  YourtaskPageMapWeb.Page_integrations_ys_ai_ticket_plans_id -. "\`GET /api/v1/me/bot-ticket-plans/:id; POST /api/v1/me/bot-ticket-plans/:id/confirm\`" .-> YourtaskPageMapApi.Page_integrations_ys_ai_ticket_plans_id_1
  YourtaskPageMapApi.Page_integrations_ys_ai_ticket_plans_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tickets_key
  YourtaskPageMapWeb.Page_integrations_ys_ai_ticket_plans_id -. "\`Открыть исходный тикет\`" .-> YourtaskPageMapWeb.Page_tickets_key
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_integrations_ys_ai_ticket_plans_id,YourtaskPageMapWeb.Page_tickets_key,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_integrations_ys_ai_ticket_plans_id_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_people`:return`---
title: "YourTask — Люди"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_people@{ shape: rectangle, label: "Люди" }
    YourtaskPageMapWeb.Page_people_id@{ shape: rectangle, label: "Карточка участника" }
    YourtaskPageMapWeb.Page_people_catalog_report@{ shape: rectangle, label: "Сверка справочника" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_people_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people
  YourtaskPageMapWeb.Page_people -. "\`GET /api/v1/people\`" .-> YourtaskPageMapApi.Page_people_1
  YourtaskPageMapApi.Page_people_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people_id
  YourtaskPageMapWeb.Page_people -. "\`Открыть участника\`" .-> YourtaskPageMapWeb.Page_people_id
  YourtaskPageMapWeb.Page_people_id -. "\`Назад к каталогу\`" .-> YourtaskPageMapWeb.Page_people
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  YourtaskPageMapWeb.Page_people -. "\`Отчёт каталога для суперадмина\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  YourtaskPageMapWeb.Page_people_id -. "\`Открыть отчёт каталога при наличии права\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  YourtaskPageMapWeb.Page_people_catalog_report -. "\`Открыть карточку участника из отчёта\`" .-> YourtaskPageMapWeb.Page_people_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_people,YourtaskPageMapWeb.Page_people_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_people_1,YourtaskPageMapWeb.Page_people_catalog_report,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_people_catalog_report`:return`---
title: "YourTask — Сверка справочника"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_people_catalog_report@{ shape: rectangle, label: "Сверка справочника" }
    YourtaskPageMapWeb.Page_people_id@{ shape: rectangle, label: "Карточка участника" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_people_catalog_report_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  YourtaskPageMapWeb.Page_people_catalog_report -. "\`GET /api/v1/catalog/report; POST /api/v1/catalog/sync; POST /api/v1/catalog/report/:userId/resolve\`" .-> YourtaskPageMapApi.Page_people_catalog_report_1
  YourtaskPageMapApi.Page_people_catalog_report_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people_id
  YourtaskPageMapWeb.Page_people_catalog_report -. "\`Открыть карточку участника из отчёта\`" .-> YourtaskPageMapWeb.Page_people_id
  YourtaskPageMapWeb.Page_people_id -. "\`Открыть отчёт каталога при наличии права\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_people_catalog_report,YourtaskPageMapWeb.Page_people_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_people_catalog_report_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_people_id`:return`---
title: "YourTask — Карточка участника"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_people_id@{ shape: rectangle, label: "Карточка участника" }
    YourtaskPageMapWeb.Page_people@{ shape: rectangle, label: "Люди" }
    YourtaskPageMapWeb.Page_people_catalog_report@{ shape: rectangle, label: "Сверка справочника" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_people_id_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people_id
  YourtaskPageMapWeb.Page_people_id -. "\`GET/PATCH /api/v1/people/:id\`" .-> YourtaskPageMapApi.Page_people_id_1
  YourtaskPageMapApi.Page_people_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people
  YourtaskPageMapWeb.Page_people_id -. "\`Назад к каталогу\`" .-> YourtaskPageMapWeb.Page_people
  YourtaskPageMapWeb.Page_people -. "\`Открыть участника\`" .-> YourtaskPageMapWeb.Page_people_id
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  YourtaskPageMapWeb.Page_people_id -. "\`Открыть отчёт каталога при наличии права\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  YourtaskPageMapWeb.Page_people -. "\`Отчёт каталога для суперадмина\`" .-> YourtaskPageMapWeb.Page_people_catalog_report
  YourtaskPageMapWeb.Page_people_catalog_report -. "\`Открыть карточку участника из отчёта\`" .-> YourtaskPageMapWeb.Page_people_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_people_id,YourtaskPageMapWeb.Page_people,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_people_id_1,YourtaskPageMapWeb.Page_people_catalog_report,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_people_id_self`:return`---
title: "YourTask — Свой профиль"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_people_id_self@{ shape: rectangle, label: "Свой профиль" }
    YourtaskPageMapWeb.Page_settings_sessions@{ shape: rectangle, label: "Сеансы" }
    YourtaskPageMapWeb.Page_integrations_ys_ai@{ shape: rectangle, label: "Bot и подключение" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_people_id_self_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_people_id_self_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_people_id_self
  YourtaskPageMapWeb.Page_people_id_self -. "\`GET /api/v1/people/:id\`" .-> YourtaskPageMapApi.Page_people_id_self_1
  YourtaskPageMapWeb.Page_people_id_self -. "\`GET/PATCH /api/v1/me\`" .-> YourtaskPageMapApi.Page_people_id_self_2
  YourtaskPageMapApi.Page_people_id_self_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_people_id_self_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_settings_sessions
  YourtaskPageMapWeb.Page_people_id_self -. "\`Открыть сеансы\`" .-> YourtaskPageMapWeb.Page_settings_sessions
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_integrations_ys_ai
  YourtaskPageMapWeb.Page_people_id_self -. "\`Управлять доступом бота\`" .-> YourtaskPageMapWeb.Page_integrations_ys_ai
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_people_id_self,YourtaskPageMapWeb.Page_settings_sessions,YourtaskPageMapWeb.Page_integrations_ys_ai,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_people_id_self_1,YourtaskPageMapApi.Page_people_id_self_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_guilds`:return`---
title: "YourTask — Колодцы"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_guilds@{ shape: rectangle, label: "Колодцы" }
    YourtaskPageMapWeb.Page_guilds_id@{ shape: rectangle, label: "Колодец" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_guilds_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_guilds
  YourtaskPageMapWeb.Page_guilds -. "\`GET/POST /api/v1/guilds\`" .-> YourtaskPageMapApi.Page_guilds_1
  YourtaskPageMapApi.Page_guilds_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_guilds_id
  YourtaskPageMapWeb.Page_guilds -. "\`Открыть карточку группы\`" .-> YourtaskPageMapWeb.Page_guilds_id
  YourtaskPageMapWeb.Page_guilds_id -. "\`К списку групп\`" .-> YourtaskPageMapWeb.Page_guilds
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_guilds,YourtaskPageMapWeb.Page_guilds_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_guilds_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_guilds_id`:return`---
title: "YourTask — Колодец"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_guilds_id@{ shape: rectangle, label: "Колодец" }
    YourtaskPageMapWeb.Page_guilds@{ shape: rectangle, label: "Колодцы" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_guilds_id_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_guilds_id_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_guilds_id
  YourtaskPageMapWeb.Page_guilds_id -. "\`GET/PATCH/DELETE /api/v1/guilds/:id\`" .-> YourtaskPageMapApi.Page_guilds_id_1
  YourtaskPageMapWeb.Page_guilds_id -. "\`GET /api/v1/people\`" .-> YourtaskPageMapApi.Page_guilds_id_2
  YourtaskPageMapApi.Page_guilds_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_guilds_id_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_guilds
  YourtaskPageMapWeb.Page_guilds_id -. "\`К списку групп\`" .-> YourtaskPageMapWeb.Page_guilds
  YourtaskPageMapWeb.Page_guilds -. "\`Открыть карточку группы\`" .-> YourtaskPageMapWeb.Page_guilds_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_guilds_id,YourtaskPageMapWeb.Page_guilds,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_guilds_id_1,YourtaskPageMapApi.Page_guilds_id_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_teams`:return`---
title: "YourTask — Фичекоманды"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_teams@{ shape: rectangle, label: "Фичекоманды" }
    YourtaskPageMapWeb.Page_teams_id@{ shape: rectangle, label: "Фичекоманда" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_teams_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_teams
  YourtaskPageMapWeb.Page_teams -. "\`GET/POST /api/v1/feature-teams\`" .-> YourtaskPageMapApi.Page_teams_1
  YourtaskPageMapApi.Page_teams_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_teams_id
  YourtaskPageMapWeb.Page_teams -. "\`Открыть карточку группы\`" .-> YourtaskPageMapWeb.Page_teams_id
  YourtaskPageMapWeb.Page_teams_id -. "\`К списку групп\`" .-> YourtaskPageMapWeb.Page_teams
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_teams,YourtaskPageMapWeb.Page_teams_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_teams_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_teams_id`:return`---
title: "YourTask — Фичекоманда"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_teams_id@{ shape: rectangle, label: "Фичекоманда" }
    YourtaskPageMapWeb.Page_teams@{ shape: rectangle, label: "Фичекоманды" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_teams_id_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_teams_id_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_teams_id
  YourtaskPageMapWeb.Page_teams_id -. "\`GET/PATCH/DELETE /api/v1/feature-teams/:id\`" .-> YourtaskPageMapApi.Page_teams_id_1
  YourtaskPageMapWeb.Page_teams_id -. "\`GET /api/v1/people\`" .-> YourtaskPageMapApi.Page_teams_id_2
  YourtaskPageMapApi.Page_teams_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_teams_id_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_teams
  YourtaskPageMapWeb.Page_teams_id -. "\`К списку групп\`" .-> YourtaskPageMapWeb.Page_teams
  YourtaskPageMapWeb.Page_teams -. "\`Открыть карточку группы\`" .-> YourtaskPageMapWeb.Page_teams_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_teams_id,YourtaskPageMapWeb.Page_teams,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_teams_id_1,YourtaskPageMapApi.Page_teams_id_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_dimensions`:return`---
title: "YourTask — Измерения"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_dimensions@{ shape: rectangle, label: "Измерения" }
    YourtaskPageMapWeb.Page_dimensions_id@{ shape: rectangle, label: "Карточка измерения" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_dimensions_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_dimensions
  YourtaskPageMapWeb.Page_dimensions -. "\`GET/POST /api/v1/dimensions\`" .-> YourtaskPageMapApi.Page_dimensions_1
  YourtaskPageMapApi.Page_dimensions_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_dimensions_id
  YourtaskPageMapWeb.Page_dimensions -. "\`Открыть измерение\`" .-> YourtaskPageMapWeb.Page_dimensions_id
  YourtaskPageMapWeb.Page_dimensions_id -. "\`К списку измерений\`" .-> YourtaskPageMapWeb.Page_dimensions
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_dimensions,YourtaskPageMapWeb.Page_dimensions_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_dimensions_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_dimensions_id`:return`---
title: "YourTask — Карточка измерения"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_dimensions_id@{ shape: rectangle, label: "Карточка измерения" }
    YourtaskPageMapWeb.Page_dimensions@{ shape: rectangle, label: "Измерения" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_dimensions_id_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_dimensions_id
  YourtaskPageMapWeb.Page_dimensions_id -. "\`GET/PATCH/DELETE /api/v1/dimensions/:id\`" .-> YourtaskPageMapApi.Page_dimensions_id_1
  YourtaskPageMapApi.Page_dimensions_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_dimensions
  YourtaskPageMapWeb.Page_dimensions_id -. "\`К списку измерений\`" .-> YourtaskPageMapWeb.Page_dimensions
  YourtaskPageMapWeb.Page_dimensions -. "\`Открыть измерение\`" .-> YourtaskPageMapWeb.Page_dimensions_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_dimensions_id,YourtaskPageMapWeb.Page_dimensions,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_dimensions_id_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_process_hints`:return`---
title: "YourTask — Как у нас"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_process_hints@{ shape: rectangle, label: "Как у нас" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_process_hints_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_process_hints
  YourtaskPageMapWeb.Page_process_hints -. "\`GET /api/v1/process-hints; PUT, DELETE /api/v1/process-hints/:kind/:targetId\`" .-> YourtaskPageMapApi.Page_process_hints_1
  YourtaskPageMapApi.Page_process_hints_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_process_hints,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_process_hints_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_types`:return`---
title: "YourTask — Типы тикетов"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_types@{ shape: rectangle, label: "Типы тикетов" }
    YourtaskPageMapWeb.Page_types_id@{ shape: rectangle, label: "Настройка типа" }
    YourtaskPageMapWeb.Page_types_id_scheme@{ shape: rectangle, label: "Схема статусов" }
    YourtaskPageMapWeb.Page_templates_id@{ shape: rectangle, label: "Шаблон тикета" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_types_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types
  YourtaskPageMapWeb.Page_types -. "\`GET, POST /api/v1/ticket-types\`" .-> YourtaskPageMapApi.Page_types_1
  YourtaskPageMapApi.Page_types_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_types -. "\`Открыть или создать тип\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_types_id -. "\`К списку типов\`" .-> YourtaskPageMapWeb.Page_types
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  YourtaskPageMapWeb.Page_types -. "\`Открыть схему статусов\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  YourtaskPageMapWeb.Page_types_id -. "\`Открыть схему статусов\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  YourtaskPageMapWeb.Page_types_id_scheme -. "\`Назад к типу тикета\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_templates_id
  YourtaskPageMapWeb.Page_types -. "\`Открыть шаблон типа\`" .-> YourtaskPageMapWeb.Page_templates_id
  YourtaskPageMapWeb.Page_types_id -. "\`Открыть редактор шаблона\`" .-> YourtaskPageMapWeb.Page_templates_id
  YourtaskPageMapWeb.Page_templates_id -. "\`Вернуться к типу\`" .-> YourtaskPageMapWeb.Page_types_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_types,YourtaskPageMapWeb.Page_types_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_types_1,YourtaskPageMapWeb.Page_types_id_scheme,YourtaskPageMapWeb.Page_templates_id,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_types_id`:return`---
title: "YourTask — Настройка типа"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_types_id@{ shape: rectangle, label: "Настройка типа" }
    YourtaskPageMapWeb.Page_types@{ shape: rectangle, label: "Типы тикетов" }
    YourtaskPageMapWeb.Page_types_id_scheme@{ shape: rectangle, label: "Схема статусов" }
    YourtaskPageMapWeb.Page_templates_id@{ shape: rectangle, label: "Шаблон тикета" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_types_id_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_types_id -. "\`GET, PATCH, DELETE /api/v1/ticket-types/:id; GET, POST /api/v1/ticket-types/:id/templates\`" .-> YourtaskPageMapApi.Page_types_id_1
  YourtaskPageMapApi.Page_types_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types
  YourtaskPageMapWeb.Page_types_id -. "\`К списку типов\`" .-> YourtaskPageMapWeb.Page_types
  YourtaskPageMapWeb.Page_types -. "\`Открыть или создать тип\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  YourtaskPageMapWeb.Page_types_id -. "\`Открыть схему статусов\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  YourtaskPageMapWeb.Page_types -. "\`Открыть схему статусов\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  YourtaskPageMapWeb.Page_types_id_scheme -. "\`Назад к типу тикета\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_templates_id
  YourtaskPageMapWeb.Page_types_id -. "\`Открыть редактор шаблона\`" .-> YourtaskPageMapWeb.Page_templates_id
  YourtaskPageMapWeb.Page_types -. "\`Открыть шаблон типа\`" .-> YourtaskPageMapWeb.Page_templates_id
  YourtaskPageMapWeb.Page_templates_id -. "\`Вернуться к типу\`" .-> YourtaskPageMapWeb.Page_types_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_types_id,YourtaskPageMapWeb.Page_types,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_types_id_1,YourtaskPageMapWeb.Page_types_id_scheme,YourtaskPageMapWeb.Page_templates_id,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_types_id_scheme`:return`---
title: "YourTask — Схема статусов"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_types_id_scheme@{ shape: rectangle, label: "Схема статусов" }
    YourtaskPageMapWeb.Page_types_id@{ shape: rectangle, label: "Настройка типа" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_types_id_scheme_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  YourtaskPageMapWeb.Page_types_id_scheme -. "\`GET/PUT /api/v1/ticket-types/:id/scheme\`" .-> YourtaskPageMapApi.Page_types_id_scheme_1
  YourtaskPageMapApi.Page_types_id_scheme_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_types_id_scheme -. "\`Назад к типу тикета\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_types_id -. "\`Открыть схему статусов\`" .-> YourtaskPageMapWeb.Page_types_id_scheme
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_types_id_scheme,YourtaskPageMapWeb.Page_types_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_types_id_scheme_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_types_id_scheme_space`:return`---
title: "YourTask — Схема статусов пространства"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_types_id_scheme_space@{ shape: rectangle, label: "Схема статусов пространства" }
    YourtaskPageMapWeb.Page_types_id@{ shape: rectangle, label: "Настройка типа" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_types_id_scheme_space_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id_scheme_space
  YourtaskPageMapWeb.Page_types_id_scheme_space -. "\`GET/DELETE /api/v1/ticket-types/:id/scheme?spaceId=:spaceId; PUT /api/v1/ticket-types/:id/scheme с spaceId\`" .-> YourtaskPageMapApi.Page_types_id_scheme_space_1
  YourtaskPageMapApi.Page_types_id_scheme_space_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_types_id_scheme_space -. "\`Назад к типу тикета\`" .-> YourtaskPageMapWeb.Page_types_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_types_id_scheme_space,YourtaskPageMapWeb.Page_types_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_types_id_scheme_space_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_templates_id`:return`---
title: "YourTask — Шаблон тикета"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_templates_id@{ shape: rectangle, label: "Шаблон тикета" }
    YourtaskPageMapWeb.Page_types_id@{ shape: rectangle, label: "Настройка типа" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_templates_id_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_templates_id
  YourtaskPageMapWeb.Page_templates_id -. "\`GET, PATCH, DELETE /api/v1/ticket-templates/:id\`" .-> YourtaskPageMapApi.Page_templates_id_1
  YourtaskPageMapApi.Page_templates_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_templates_id -. "\`Вернуться к типу\`" .-> YourtaskPageMapWeb.Page_types_id
  YourtaskPageMapWeb.Page_types_id -. "\`Открыть редактор шаблона\`" .-> YourtaskPageMapWeb.Page_templates_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_templates_id,YourtaskPageMapWeb.Page_types_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_templates_id_1,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_fields`:return`---
title: "YourTask — Поля тикетов"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_fields@{ shape: rectangle, label: "Поля тикетов" }
    YourtaskPageMapWeb.Page_fields_id@{ shape: rectangle, label: "Настройка поля" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_fields_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_fields_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_fields
  YourtaskPageMapWeb.Page_fields -. "\`GET/POST /api/v1/fields\`" .-> YourtaskPageMapApi.Page_fields_1
  YourtaskPageMapWeb.Page_fields -. "\`GET /api/v1/ticket-types\`" .-> YourtaskPageMapApi.Page_fields_2
  YourtaskPageMapApi.Page_fields_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_fields_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_fields_id
  YourtaskPageMapWeb.Page_fields -. "\`Открыть свойства поля\`" .-> YourtaskPageMapWeb.Page_fields_id
  YourtaskPageMapWeb.Page_fields_id -. "\`К списку полей\`" .-> YourtaskPageMapWeb.Page_fields
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_fields,YourtaskPageMapWeb.Page_fields_id,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_fields_1,YourtaskPageMapApi.Page_fields_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_fields_id`:return`---
title: "YourTask — Настройка поля"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_fields_id@{ shape: rectangle, label: "Настройка поля" }
    YourtaskPageMapWeb.Page_fields@{ shape: rectangle, label: "Поля тикетов" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_fields_id_1@{ shape: rectangle, label: "Основной API" }
    YourtaskPageMapApi.Page_fields_id_2@{ shape: rectangle, label: "Дополнительный API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_fields_id
  YourtaskPageMapWeb.Page_fields_id -. "\`GET, PATCH, DELETE /api/v1/fields/:id\`" .-> YourtaskPageMapApi.Page_fields_id_1
  YourtaskPageMapWeb.Page_fields_id -. "\`GET /api/v1/access/masks; PUT /api/v1/access/masks/:id\`" .-> YourtaskPageMapApi.Page_fields_id_2
  YourtaskPageMapApi.Page_fields_id_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapApi.Page_fields_id_2 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_fields
  YourtaskPageMapWeb.Page_fields_id -. "\`К списку полей\`" .-> YourtaskPageMapWeb.Page_fields
  YourtaskPageMapWeb.Page_fields -. "\`Открыть свойства поля\`" .-> YourtaskPageMapWeb.Page_fields_id
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_fields_id,YourtaskPageMapWeb.Page_fields,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_fields_id_1,YourtaskPageMapApi.Page_fields_id_2,YourtaskDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_estimates`:return`---
title: "YourTask — Шкалы оценок"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_estimates@{ shape: rectangle, label: "Шкалы оценок" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_estimates_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_estimates
  YourtaskPageMapWeb.Page_estimates -. "\`GET, POST /api/v1/estimate-scales; PATCH, DELETE /api/v1/estimate-scales/:id; GET, PUT /api/v1/estimate-converter\`" .-> YourtaskPageMapApi.Page_estimates_1
  YourtaskPageMapApi.Page_estimates_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_estimates,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_estimates_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_estimates_space`:return`---
title: "YourTask — Конвертер оценок пространства"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_estimates_space@{ shape: rectangle, label: "Конвертер оценок пространства" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_estimates_space_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_estimates_space
  YourtaskPageMapWeb.Page_estimates_space -. "\`GET, PUT, DELETE /api/v1/spaces/:id/estimate-converter\`" .-> YourtaskPageMapApi.Page_estimates_space_1
  YourtaskPageMapApi.Page_estimates_space_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_estimates_space,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_estimates_space_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_link_types`:return`---
title: "YourTask — Типы связей"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_link_types@{ shape: rectangle, label: "Типы связей" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_link_types_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_link_types
  YourtaskPageMapWeb.Page_link_types -. "\`GET, POST /api/v1/link-types; PATCH, DELETE /api/v1/link-types/:id\`" .-> YourtaskPageMapApi.Page_link_types_1
  YourtaskPageMapApi.Page_link_types_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_link_types,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_link_types_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_tags`:return`---
title: "YourTask — Теги"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_tags@{ shape: rectangle, label: "Теги" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_tags_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_tags
  YourtaskPageMapWeb.Page_tags -. "\`GET /api/v1/tags?q=:query; POST /api/v1/tags/replace\`" .-> YourtaskPageMapApi.Page_tags_1
  YourtaskPageMapApi.Page_tags_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_tags,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_tags_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourtask_page_attachment_settings`:return`---
title: "YourTask — Ограничения вложений"
---
graph LR
  subgraph YourtaskPageMapWeb["\`Интерфейс и маршруты\`"]
    YourtaskPageMapWeb.Page_router@{ shape: rectangle, label: "Маршрутизация YourTask" }
    YourtaskPageMapWeb.Page_attachment_settings@{ shape: rectangle, label: "Ограничения вложений" }
  end
  subgraph YourtaskPageMapApi["\`API и данные экранов\`"]
    YourtaskPageMapApi.Page_context@{ shape: rectangle, label: "Сессия и контекст оболочки" }
    YourtaskPageMapApi.Page_attachment_settings_1@{ shape: rectangle, label: "Основной API" }
  end
  YourtaskDatabase@{ shape: rectangle, label: "Продуктовая БД · SQLite или PostgreSQL" }
  YourtaskPageMapWeb.Page_router -. "\`Запрашивает сессию и данные оболочки\`" .-> YourtaskPageMapApi.Page_context
  YourtaskPageMapWeb.Page_router -. "\`Открывает компонент после проверки сессии\`" .-> YourtaskPageMapWeb.Page_attachment_settings
  YourtaskPageMapWeb.Page_attachment_settings -. "\`GET, PUT /api/v1/attachment-settings\`" .-> YourtaskPageMapApi.Page_attachment_settings_1
  YourtaskPageMapApi.Page_attachment_settings_1 -. "\`Использует продуктовые данные YourTask\`" .-> YourtaskDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YourtaskPageMapWeb.Page_router,YourtaskPageMapWeb.Page_attachment_settings,YourtaskPageMapApi.Page_context,YourtaskPageMapApi.Page_attachment_settings_1,YourtaskDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_pages`:return`---
title: "YourWiki · карта входов и основных страниц"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsSso@{ shape: rectangle, label: "Вход через YourSpace или OIDC" }
  WikiPageFlowsLegacy@{ shape: rectangle, label: "Перенаправление старой главной" }
  WikiPageFlowsSetup@{ shape: rectangle, label: "Отдельный интерфейс установки" }
  WikiPageFlowsLegal@{ shape: rectangle, label: "Отдельное включение сайта nginx" }
  WikiPageFlowsRecent@{ shape: rectangle, label: "Недавние" }
  WikiPageFlowsAccount@{ shape: rectangle, label: "Аккаунт" }
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsHome@{ shape: rectangle, label: "Главная" }
  WikiPageFlowsTerms@{ shape: rectangle, label: "Условия использования" }
  WikiPageFlowsPrivacy@{ shape: rectangle, label: "Политика конфиденциальности" }
  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }
  WikiPageFlowsFolder@{ shape: rectangle, label: "Страница папки" }
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsNav -. "\`Главная\`" .-> WikiPageFlowsHome
  WikiPageFlowsLegacy -. "\`308 на /main или replaceState\`" .-> WikiPageFlowsHome
  WikiPageFlowsNav -. "\`Документы\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsLibrary -. "\`Открыть папку отдельной страницей\`" .-> WikiPageFlowsFolder
  WikiPageFlowsFolder -. "\`Хлебные крошки: все документы\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsNav -. "\`Недавние\`" .-> WikiPageFlowsRecent
  WikiPageFlowsLibrary -. "\`Открыть документ из дерева или поиска\`" .-> WikiPageFlowsDocument
  WikiPageFlowsFolder -. "\`Открыть файл внутри папки\`" .-> WikiPageFlowsDocument
  WikiPageFlowsRecent -. "\`Открыть доступный документ\`" .-> WikiPageFlowsDocument
  WikiPageFlowsDocument -. "\`Назад к документам\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsNav -. "\`Меню аккаунта\`" .-> WikiPageFlowsAccount
  WikiPageFlowsNav -. "\`Настройки при роли администратора\`" .-> WikiPageFlowsSettings
  WikiPageFlowsLegal -. "\`Отдаёт HTML по /terms\`" .-> WikiPageFlowsTerms
  WikiPageFlowsTerms -. "\`Ссылка YourWiki на корень\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsLegal -. "\`Отдаёт HTML по /privacy\`" .-> WikiPageFlowsPrivacy
  WikiPageFlowsTerms -. "\`Перейти к политике конфиденциальности\`" .-> WikiPageFlowsPrivacy
  WikiPageFlowsPrivacy -. "\`Ссылка YourWiki на корень\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsPrivacy -. "\`Перейти к условиям использования\`" .-> WikiPageFlowsTerms
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsSso,WikiPageFlowsLegacy,WikiPageFlowsSetup,WikiPageFlowsLegal,WikiPageFlowsRecent,WikiPageFlowsAccount,WikiPageFlowsSettings,WikiPageFlowsHome,WikiPageFlowsTerms,WikiPageFlowsPrivacy,WikiPageFlowsLibrary,WikiPageFlowsFolder,WikiPageFlowsDocument primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_nav`:return`---
title: "YourWiki · Общая навигация и переключатель"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsSso@{ shape: rectangle, label: "Вход через YourSpace или OIDC" }
  WikiPageFlowsHome@{ shape: rectangle, label: "Главная" }
  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }
  WikiPageFlowsRecent@{ shape: rectangle, label: "Недавние" }
  WikiPageFlowsAccount@{ shape: rectangle, label: "Аккаунт" }
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsCatalogue@{ shape: rectangle, label: "Каталог продуктов и кеш" }
  WikiPageFlowsShell@{ shape: rectangle, label: "HTML и проверка сессии" }
  WikiPageFlowsNav -. "\`Главная\`" .-> WikiPageFlowsHome
  WikiPageFlowsNav -. "\`Документы\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsNav -. "\`Недавние\`" .-> WikiPageFlowsRecent
  WikiPageFlowsNav -. "\`Меню аккаунта\`" .-> WikiPageFlowsAccount
  WikiPageFlowsNav -. "\`Настройки при роли администратора\`" .-> WikiPageFlowsSettings
  WikiPageFlowsNav -. "\`HTML, затем GET /api/account\`" .-> WikiPageFlowsShell
  WikiPageFlowsSso -. "\`Читает /api/account и проверяет варианты входа\`" .-> WikiPageFlowsShell
  WikiPageFlowsShell -. "\`Нет сессии: показывает экран входа\`" .-> WikiPageFlowsSso
  WikiPageFlowsNav -. "\`Открывает SSR-переключатель продуктов\`" .-> WikiPageFlowsCatalogue
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsSso,WikiPageFlowsHome,WikiPageFlowsLibrary,WikiPageFlowsRecent,WikiPageFlowsAccount,WikiPageFlowsSettings,WikiPageFlowsCatalogue,WikiPageFlowsShell primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_sso`:return`---
title: "YourWiki · Вход через YourSpace или OIDC"
---
graph TB
  WikiPageFlowsSso@{ shape: rectangle, label: "Вход через YourSpace или OIDC" }
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsWikiAuth@{ shape: rectangle, label: "Вход и проверка OIDC в Wiki" }
  WikiPageFlowsShell@{ shape: rectangle, label: "HTML и проверка сессии" }
  WikiPageFlowsSpaceOidc@{ shape: rectangle, label: "YourSpace OIDC" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSso -. "\`Читает /api/account и проверяет варианты входа\`" .-> WikiPageFlowsShell
  WikiPageFlowsNav -. "\`HTML, затем GET /api/account\`" .-> WikiPageFlowsShell
  WikiPageFlowsShell -. "\`Нет сессии: показывает экран входа\`" .-> WikiPageFlowsSso
  WikiPageFlowsSso -. "\`GET /api/auth/options, OIDC start\`" .-> WikiPageFlowsWikiAuth
  WikiPageFlowsWikiAuth -. "\`OIDC Authorization Code, PKCE и UserInfo\`" .-> WikiPageFlowsSpaceOidc
  WikiPageFlowsShell -. "\`Сессия и локальная учётная запись\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsWikiAuth -. "\`Находит участника и создаёт сеанс Wiki\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSso,WikiPageFlowsNav,WikiPageFlowsWikiAuth,WikiPageFlowsShell,WikiPageFlowsSpaceOidc,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_home`:return`---
title: "YourWiki · Главная"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsHome@{ shape: rectangle, label: "Главная" }
  WikiPageFlowsMarkup@{ shape: rectangle, label: "Markdown и текст" }
  WikiPageFlowsTextapi@{ shape: rectangle, label: "TextDocuments и Markdown preview" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsNav -. "\`Главная\`" .-> WikiPageFlowsHome
  WikiPageFlowsHome -. "\`Открывает MarkdownWorkspace в режиме главной\`" .-> WikiPageFlowsMarkup
  WikiPageFlowsHome -. "\`GET /api/dashboard и операции /text при правке\`" .-> WikiPageFlowsTextapi
  WikiPageFlowsMarkup -. "\`GET/PUT /text и POST /text/preview\`" .-> WikiPageFlowsTextapi
  WikiPageFlowsTextapi -. "\`Версии текста и журнал сохранений\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsTextapi -. "\`Версии текста и Markdown preview\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsHome,WikiPageFlowsMarkup,WikiPageFlowsTextapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_legacy`:return`---
title: "YourWiki · Перенаправление старой главной"
---
graph TB
  WikiPageFlowsLegacy@{ shape: rectangle, label: "Перенаправление старой главной" }
  WikiPageFlowsHome@{ shape: rectangle, label: "Главная" }
  WikiPageFlowsShell@{ shape: rectangle, label: "HTML и проверка сессии" }
  WikiPageFlowsLegacy -. "\`308 на /main или replaceState\`" .-> WikiPageFlowsHome
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsLegacy,WikiPageFlowsHome,WikiPageFlowsShell primary
  linkStyle 0 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_library`:return`---
title: "YourWiki · Документы и поиск"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsEvents@{ shape: rectangle, label: "SSE уведомления ChangeFeed" }
  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }
  WikiPageFlowsFolder@{ shape: rectangle, label: "Страница папки" }
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsNav -. "\`Документы\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsLibrary -. "\`Открыть папку отдельной страницей\`" .-> WikiPageFlowsFolder
  WikiPageFlowsFolder -. "\`Хлебные крошки: все документы\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsLibrary -. "\`Открыть документ из дерева или поиска\`" .-> WikiPageFlowsDocument
  WikiPageFlowsFolder -. "\`Открыть файл внутри папки\`" .-> WikiPageFlowsDocument
  WikiPageFlowsDocument -. "\`Назад к документам\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsLibrary -. "\`GET /api/library, поиск /api/documents\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsFolder -. "\`GET /api/library?parent, операции файла и папки\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsEvents -. "\`SSE /api/changes: перечитать видимые данные\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsEvents -. "\`SSE /api/changes: перечитать видимые данные\`" .-> WikiPageFlowsFolder
  WikiPageFlowsFileapi -. "\`Каталог документов, права, processing и recent\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsEvents -. "\`События с проверкой ACL\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsEvents,WikiPageFlowsLibrary,WikiPageFlowsFolder,WikiPageFlowsDocument,WikiPageFlowsFileapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_folder`:return'---\ntitle: "YourWiki · Страница папки"\n---\ngraph TB\n  WikiPageFlowsEvents@{ shape: rectangle, label: "SSE уведомления ChangeFeed" }\n  WikiPageFlowsFolder@{ shape: rectangle, label: "Страница папки" }\n  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }\n  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }\n  WikiPageFlowsAcl@{ shape: rectangle, label: "Настройки файла или папки" }\n  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }\n  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }\n  WikiPageFlowsFolder -. "`Хлебные крошки: все документы`" .-> WikiPageFlowsLibrary\n  WikiPageFlowsLibrary -. "`Открыть папку отдельной страницей`" .-> WikiPageFlowsFolder\n  WikiPageFlowsFolder -. "`Открыть файл внутри папки`" .-> WikiPageFlowsDocument\n  WikiPageFlowsLibrary -. "`Открыть документ из дерева или поиска`" .-> WikiPageFlowsDocument\n  WikiPageFlowsDocument -. "`Назад к документам`" .-> WikiPageFlowsLibrary\n  WikiPageFlowsFolder -. "`Открыть настройки прав ресурса`" .-> WikiPageFlowsAcl\n  WikiPageFlowsLibrary -. "`Открыть настройки прав ресурса`" .-> WikiPageFlowsAcl\n  WikiPageFlowsDocument -. "`Открыть настройки прав ресурса`" .-> WikiPageFlowsAcl\n  WikiPageFlowsFolder -. "`GET /api/library?parent, операции файла и папки`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsLibrary -. "`GET /api/library, поиск /api/documents`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsDocument -. "`GET /api/documents/:id/view, GET /processing и POST /visit`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsEvents -. "`SSE /api/changes: перечитать видимые данные`" .-> WikiPageFlowsFolder\n  WikiPageFlowsEvents -. "`SSE /api/changes: перечитать видимые данные`" .-> WikiPageFlowsLibrary\n  WikiPageFlowsFileapi -. "`Каталог документов, права, processing и recent`" .-> WikiPageFlowsWikiDatabase\n  WikiPageFlowsEvents -. "`События с проверкой ACL`" .-> WikiPageFlowsWikiDatabase\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class WikiPageFlowsEvents,WikiPageFlowsFolder,WikiPageFlowsLibrary,WikiPageFlowsDocument,WikiPageFlowsAcl,WikiPageFlowsFileapi,WikiPageFlowsWikiDatabase primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`wikiv_recent`:return`---
title: "YourWiki · Недавние"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsRecent@{ shape: rectangle, label: "Недавние" }
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsNav -. "\`Недавние\`" .-> WikiPageFlowsRecent
  WikiPageFlowsRecent -. "\`Открыть доступный документ\`" .-> WikiPageFlowsDocument
  WikiPageFlowsRecent -. "\`GET /api/recent\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsFileapi -. "\`Каталог документов, права, processing и recent\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsRecent,WikiPageFlowsDocument,WikiPageFlowsFileapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_account`:return`---
title: "YourWiki · Аккаунт"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsAccount@{ shape: rectangle, label: "Аккаунт" }
  WikiPageFlowsPreferences@{ shape: rectangle, label: "Личные настройки и подсказки" }
  WikiPageFlowsSessions@{ shape: rectangle, label: "Сеансы YourWiki" }
  WikiPageFlowsIdentity@{ shape: rectangle, label: "Личная связь Google" }
  WikiPageFlowsSpaceProfile@{ shape: rectangle, label: "Профиль в YourSpace" }
  WikiPageFlowsLocal@{ shape: rectangle, label: "Локальные настройки браузера" }
  WikiPageFlowsAccountapi@{ shape: rectangle, label: "Сессии, предпочтения, профиль" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsNav -. "\`Меню аккаунта\`" .-> WikiPageFlowsAccount
  WikiPageFlowsAccount -. "\`Изменить вид и профиль\`" .-> WikiPageFlowsPreferences
  WikiPageFlowsAccount -. "\`Открыть сеансы\`" .-> WikiPageFlowsSessions
  WikiPageFlowsAccount -. "\`Открыть личную интеграцию по условиям\`" .-> WikiPageFlowsIdentity
  WikiPageFlowsAccount -. "\`Читает /api/account, обновляет preferences и sessions\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsPreferences -. "\`PUT /api/account/preferences с rev\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsSessions -. "\`Читает и отзывает собственные сеансы\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsAccount -. "\`Включает и сбрасывает подсказки\`" .-> WikiPageFlowsLocal
  WikiPageFlowsPreferences -. "\`Сохранить видимость подсказок в браузере\`" .-> WikiPageFlowsLocal
  WikiPageFlowsAccountapi -. "\`Настройки, состояние сессий и роль\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsAccount -. "\`Ссылка на профиль YourSpace для связанного сеанса\`" .-> WikiPageFlowsSpaceProfile
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsAccount,WikiPageFlowsPreferences,WikiPageFlowsSessions,WikiPageFlowsIdentity,WikiPageFlowsSpaceProfile,WikiPageFlowsLocal,WikiPageFlowsAccountapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_settings`:return`---
title: "YourWiki · Оболочка настроек Wiki"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsDenied@{ shape: rectangle, label: "Отказ в настройках" }
  WikiPageFlowsAccountapi@{ shape: rectangle, label: "Сессии, предпочтения, профиль" }
  WikiPageFlowsPeople@{ shape: rectangle, label: "Пользователи и доступ" }
  WikiPageFlowsSite@{ shape: rectangle, label: "Сайт" }
  WikiPageFlowsIntegration@{ shape: rectangle, label: "Административные API AI и плагинов" }
  WikiPageFlowsNav -. "\`Настройки при роли администратора\`" .-> WikiPageFlowsSettings
  WikiPageFlowsSettings -. "\`Для member показывает отказ\`" .-> WikiPageFlowsDenied
  WikiPageFlowsSettings -. "\`Роль и feature flags из /api/account\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsPeople
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsSite
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsSettings,WikiPageFlowsDenied,WikiPageFlowsAccountapi,WikiPageFlowsPeople,WikiPageFlowsSite,WikiPageFlowsIntegration primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_denied`:return`---
title: "YourWiki · Отказ в настройках"
---
graph TB
  WikiPageFlowsNav@{ shape: rectangle, label: "Общая навигация и переключатель" }
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsDenied@{ shape: rectangle, label: "Отказ в настройках" }
  WikiPageFlowsAccountapi@{ shape: rectangle, label: "Сессии, предпочтения, профиль" }
  WikiPageFlowsSettings -. "\`Для member показывает отказ\`" .-> WikiPageFlowsDenied
  WikiPageFlowsNav -. "\`Настройки при роли администратора\`" .-> WikiPageFlowsSettings
  WikiPageFlowsSettings -. "\`Роль и feature flags из /api/account\`" .-> WikiPageFlowsAccountapi
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsNav,WikiPageFlowsSettings,WikiPageFlowsDenied,WikiPageFlowsAccountapi primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_people`:return`---
title: "YourWiki · Пользователи и доступ"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsPeople@{ shape: rectangle, label: "Пользователи и доступ" }
  WikiPageFlowsGroups@{ shape: rectangle, label: "Группы и права" }
  WikiPageFlowsAdminapi@{ shape: rectangle, label: "Административный API и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsPeople
  WikiPageFlowsPeople -. "\`Открыть группу по плашке или выбрать вкладку\`" .-> WikiPageFlowsGroups
  WikiPageFlowsPeople -. "\`Обзор участников и PATCH /api/admin/users/:id\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsGroups -. "\`GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsAdminapi -. "\`Пользователи, группы, права, корзина и параметры\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsPeople,WikiPageFlowsGroups,WikiPageFlowsAdminapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_groups`:return`---
title: "YourWiki · Группы и права"
---
graph TB
  WikiPageFlowsPeople@{ shape: rectangle, label: "Пользователи и доступ" }
  WikiPageFlowsGroups@{ shape: rectangle, label: "Группы и права" }
  WikiPageFlowsAcl@{ shape: rectangle, label: "Настройки файла или папки" }
  WikiPageFlowsAdminapi@{ shape: rectangle, label: "Административный API и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsPeople -. "\`Открыть группу по плашке или выбрать вкладку\`" .-> WikiPageFlowsGroups
  WikiPageFlowsGroups -. "\`Открыть настройки прав ресурса\`" .-> WikiPageFlowsAcl
  WikiPageFlowsGroups -. "\`GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsPeople -. "\`Обзор участников и PATCH /api/admin/users/:id\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsAcl -. "\`GET/PUT /api/admin/resources/:id/acl\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsAdminapi -. "\`Пользователи, группы, права, корзина и параметры\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsPeople,WikiPageFlowsGroups,WikiPageFlowsAcl,WikiPageFlowsAdminapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_acl`:return`---
title: "YourWiki · Настройки файла или папки"
---
graph TB
  WikiPageFlowsGroups@{ shape: rectangle, label: "Группы и права" }
  WikiPageFlowsFolder@{ shape: rectangle, label: "Страница папки" }
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsAcl@{ shape: rectangle, label: "Настройки файла или папки" }
  WikiPageFlowsAdminapi@{ shape: rectangle, label: "Административный API и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsGroups -. "\`Открыть настройки прав ресурса\`" .-> WikiPageFlowsAcl
  WikiPageFlowsFolder -. "\`Открыть настройки прав ресурса\`" .-> WikiPageFlowsAcl
  WikiPageFlowsFolder -. "\`Открыть файл внутри папки\`" .-> WikiPageFlowsDocument
  WikiPageFlowsDocument -. "\`Открыть настройки прав ресурса\`" .-> WikiPageFlowsAcl
  WikiPageFlowsAcl -. "\`GET/PUT /api/admin/resources/:id/acl\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsGroups -. "\`GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsAdminapi -. "\`Пользователи, группы, права, корзина и параметры\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsGroups,WikiPageFlowsFolder,WikiPageFlowsDocument,WikiPageFlowsAcl,WikiPageFlowsAdminapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_site`:return`---
title: "YourWiki · Сайт"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsSite@{ shape: rectangle, label: "Сайт" }
  WikiPageFlowsAdminapi@{ shape: rectangle, label: "Административный API и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsSite
  WikiPageFlowsSite -. "\`Читает и сохраняет конфигурацию сайта\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsAdminapi -. "\`Пользователи, группы, права, корзина и параметры\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsSite,WikiPageFlowsAdminapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_historySetting`:return`---
title: "YourWiki · Файлы и история"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsHistory@{ shape: rectangle, label: "Версии и восстановление" }
  WikiPageFlowsHistorySetting@{ shape: rectangle, label: "Файлы и история" }
  WikiPageFlowsHistoryapi@{ shape: rectangle, label: "История, подготовка и восстановление версий" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsHistorySetting
  WikiPageFlowsHistorySetting -. "\`Читает и меняет политику истории\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistory -. "\`Метаданные, оригинал, предпросмотр, архив, восстановление\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryapi -. "\`Версии, политика и задания восстановления\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsHistory,WikiPageFlowsHistorySetting,WikiPageFlowsHistoryapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_drive`:return`---
title: "YourWiki · Google Drive"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsStorage@{ shape: rectangle, label: "Хранилища" }
  WikiPageFlowsDrive@{ shape: rectangle, label: "Google Drive" }
  WikiPageFlowsDriveFiles@{ shape: rectangle, label: "Просмотр и импорт файлов Google" }
  WikiPageFlowsDriveOperations@{ shape: rectangle, label: "Операции с файлами Google" }
  WikiPageFlowsDriveAccess@{ shape: rectangle, label: "Права и корзина Google" }
  WikiPageFlowsDriveCallback@{ shape: rectangle, label: "Возврат OAuth хранилища" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsRcloneProvider@{ shape: rectangle, label: "rclone backend" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsDrive
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsStorage
  WikiPageFlowsStorage -. "\`Кнопка настройки Google Drive\`" .-> WikiPageFlowsDrive
  WikiPageFlowsDrive -. "\`Открывает вложенную панель при наличии возможности\`" .-> WikiPageFlowsDriveFiles
  WikiPageFlowsDrive -. "\`Открывает вложенную панель при наличии возможности\`" .-> WikiPageFlowsDriveOperations
  WikiPageFlowsDrive -. "\`Открывает вложенную панель при наличии возможности\`" .-> WikiPageFlowsDriveAccess
  WikiPageFlowsDrive -. "\`Начинает OAuth и показывает экран результата по возвращении\`" .-> WikiPageFlowsDriveCallback
  WikiPageFlowsDriveCallback -. "\`Ссылка назад в настройки\`" .-> WikiPageFlowsSettings
  WikiPageFlowsDrive -. "\`Настраивает и проверяет Google Drive\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsStorage -. "\`Читает и меняет provider-connections, импорт\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveFiles -. "\`Просмотр источника и импорт\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveOperations -. "\`Создание, перемещение и переименование\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveAccess -. "\`Права и корзина Google\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveCallback -. "\`POST /connect/complete и /connect/result\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsGoogleProvider -. "\`OAuth redirect для хранилища\`" .-> WikiPageFlowsDriveCallback
  WikiPageFlowsDriveapi -. "\`Каталог и файловые операции при rclone backend\`" .-> WikiPageFlowsRcloneProvider
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsStorage,WikiPageFlowsDrive,WikiPageFlowsDriveFiles,WikiPageFlowsDriveOperations,WikiPageFlowsDriveAccess,WikiPageFlowsDriveCallback,WikiPageFlowsDriveapi,WikiPageFlowsWikiDatabase,WikiPageFlowsGoogleProvider,WikiPageFlowsRcloneProvider primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_storage`:return`---
title: "YourWiki · Хранилища"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsStorage@{ shape: rectangle, label: "Хранилища" }
  WikiPageFlowsDrive@{ shape: rectangle, label: "Google Drive" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsRcloneProvider@{ shape: rectangle, label: "rclone backend" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsStorage
  WikiPageFlowsStorage -. "\`Кнопка настройки Google Drive\`" .-> WikiPageFlowsDrive
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsDrive
  WikiPageFlowsStorage -. "\`Читает и меняет provider-connections, импорт\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDrive -. "\`Настраивает и проверяет Google Drive\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsDriveapi -. "\`Каталог и файловые операции при rclone backend\`" .-> WikiPageFlowsRcloneProvider
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsStorage,WikiPageFlowsDrive,WikiPageFlowsDriveapi,WikiPageFlowsWikiDatabase,WikiPageFlowsRcloneProvider primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_backup`:return`---
title: "YourWiki · Резервные копии"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsBackup@{ shape: rectangle, label: "Резервные копии" }
  WikiPageFlowsBackupapi@{ shape: rectangle, label: "API резервного копирования" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsBackup
  WikiPageFlowsBackup -. "\`Проверяет назначение, создаёт и проверяет копии\`" .-> WikiPageFlowsBackupapi
  WikiPageFlowsBackupapi -. "\`Настройки назначения и история копий\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsBackupapi -. "\`Архивирует разрешённые данные\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsBackup,WikiPageFlowsBackupapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_ai`:return`---
title: "YourWiki · Искусственный интеллект"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsAi@{ shape: rectangle, label: "Искусственный интеллект" }
  WikiPageFlowsIntegration@{ shape: rectangle, label: "Административные API AI и плагинов" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsAi
  WikiPageFlowsAi -. "\`GET/PUT /api/admin/ai-settings и диагностика\`" .-> WikiPageFlowsIntegration
  WikiPageFlowsIntegration -. "\`Конфигурации и наблюдаемость\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsParity,WikiPageFlowsAi,WikiPageFlowsIntegration,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_plugins`:return`---
title: "YourWiki · Плагины"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsPlugins@{ shape: rectangle, label: "Плагины" }
  WikiPageFlowsIntegration@{ shape: rectangle, label: "Административные API AI и плагинов" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsPlugins
  WikiPageFlowsPlugins -. "\`Список, установка, настройка и запуск действия\`" .-> WikiPageFlowsIntegration
  WikiPageFlowsIntegration -. "\`Конфигурации и наблюдаемость\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsPlugins,WikiPageFlowsIntegration,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_trash`:return`---
title: "YourWiki · Корзина"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsTrash@{ shape: rectangle, label: "Корзина" }
  WikiPageFlowsAdminapi@{ shape: rectangle, label: "Административный API и ACL" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsTrash
  WikiPageFlowsTrash -. "\`GET списка, подтверждение, восстановление и удаление\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsAdminapi -. "\`Пользователи, группы, права, корзина и параметры\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsTrash -. "\`Статус операций удаления и восстановления Google\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsTrash,WikiPageFlowsAdminapi,WikiPageFlowsDriveapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_process`:return`---
title: "YourWiki · Как у нас"
---
graph TB
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsProcess@{ shape: rectangle, label: "Как у нас" }
  WikiPageFlowsAdminapi@{ shape: rectangle, label: "Административный API и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsProcess
  WikiPageFlowsProcess -. "\`Читает и обновляет процессные подсказки\`" .-> WikiPageFlowsAdminapi
  WikiPageFlowsAdminapi -. "\`Пользователи, группы, права, корзина и параметры\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSettings,WikiPageFlowsProcess,WikiPageFlowsAdminapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_document`:return'---\ntitle: "YourWiki · Оболочка документа"\n---\ngraph TB\n  WikiPageFlowsRecent@{ shape: rectangle, label: "Недавние" }\n  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }\n  WikiPageFlowsInformation@{ shape: rectangle, label: "Информация о файле" }\n  WikiPageFlowsFullscreen@{ shape: rectangle, label: "Полноэкранный режим" }\n  WikiPageFlowsRename@{ shape: rectangle, label: "Переименование документа" }\n  WikiPageFlowsBlocked@{ shape: rectangle, label: "Недоступный документ" }\n  WikiPageFlowsMarkup@{ shape: rectangle, label: "Markdown и текст" }\n  WikiPageFlowsOffice@{ shape: rectangle, label: "Встроенный офисный редактор" }\n  WikiPageFlowsPdf@{ shape: rectangle, label: "PDF" }\n  WikiPageFlowsGraph@{ shape: rectangle, label: "Canvas" }\n  WikiPageFlowsDiagram@{ shape: rectangle, label: "draw.io" }\n  WikiPageFlowsPreview@{ shape: rectangle, label: "Предпросмотр без редактора" }\n  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }\n  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }\n  WikiPageFlowsFolder@{ shape: rectangle, label: "Страница папки" }\n  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }\n  WikiPageFlowsDocument -. "`Открыть информацию о файле`" .-> WikiPageFlowsInformation\n  WikiPageFlowsDocument -. "`Развернуть редактор или предпросмотр`" .-> WikiPageFlowsFullscreen\n  WikiPageFlowsFullscreen -. "`Escape или выход из полного экрана`" .-> WikiPageFlowsDocument\n  WikiPageFlowsDocument -. "`Переименовать по праву write`" .-> WikiPageFlowsRename\n  WikiPageFlowsDocument -. "`Назад к документам`" .-> WikiPageFlowsLibrary\n  WikiPageFlowsLibrary -. "`Открыть документ из дерева или поиска`" .-> WikiPageFlowsDocument\n  WikiPageFlowsLibrary -. "`Открыть папку отдельной страницей`" .-> WikiPageFlowsFolder\n  WikiPageFlowsFolder -. "`Открыть файл внутри папки`" .-> WikiPageFlowsDocument\n  WikiPageFlowsFolder -. "`Хлебные крошки: все документы`" .-> WikiPageFlowsLibrary\n  WikiPageFlowsRecent -. "`Открыть доступный документ`" .-> WikiPageFlowsDocument\n  WikiPageFlowsDocument -. "`Отказ чтения`" .-> WikiPageFlowsBlocked\n  WikiPageFlowsBlocked -. "`Вернуться к списку документов`" .-> WikiPageFlowsLibrary\n  WikiPageFlowsDocument -. "`Markdown или текст`" .-> WikiPageFlowsMarkup\n  WikiPageFlowsDocument -. "`Офисный режим при доступной конфигурации`" .-> WikiPageFlowsOffice\n  WikiPageFlowsDocument -. "`PDF-манифест`" .-> WikiPageFlowsPdf\n  WikiPageFlowsDocument -. "`Canvas-манифест`" .-> WikiPageFlowsGraph\n  WikiPageFlowsDocument -. "`draw.io-манифест`" .-> WikiPageFlowsDiagram\n  WikiPageFlowsDocument -. "`Ожидание, ошибка или подготовленный просмотр`" .-> WikiPageFlowsPreview\n  WikiPageFlowsDocument -. "`Открыть боковую панель`" .-> WikiPageFlowsSidebar\n  WikiPageFlowsDocument -. "`GET /api/documents/:id/view, GET /processing и POST /visit`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsRename -. "`PATCH /api/documents/:id с title и baseTitle`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsLibrary -. "`GET /api/library, поиск /api/documents`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsFolder -. "`GET /api/library?parent, операции файла и папки`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsRecent -. "`GET /api/recent`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsBlocked -. "`GET /view: NOT_FOUND или ACCESS_DENIED`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsPdf -. "`GET /api/documents/:id/pdf и PUT /pdf/layer`" .-> WikiPageFlowsFileapi\n  WikiPageFlowsPreview -. "`Читает /view, /processing и артефакты`" .-> WikiPageFlowsFileapi\n  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff\n  class WikiPageFlowsRecent,WikiPageFlowsDocument,WikiPageFlowsInformation,WikiPageFlowsFullscreen,WikiPageFlowsRename,WikiPageFlowsBlocked,WikiPageFlowsMarkup,WikiPageFlowsOffice,WikiPageFlowsPdf,WikiPageFlowsGraph,WikiPageFlowsDiagram,WikiPageFlowsPreview,WikiPageFlowsSidebar,WikiPageFlowsLibrary,WikiPageFlowsFolder,WikiPageFlowsFileapi primary\n  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26 stroke:#8D8D8D,stroke-dasharray:8 4\n';case`wikiv_information`:return`---
title: "YourWiki · Информация о файле"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsInformation@{ shape: rectangle, label: "Информация о файле" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsSource@{ shape: rectangle, label: "Внешние изменения и оригинал" }
  WikiPageFlowsRecovery@{ shape: rectangle, label: "Копии восстановления Office" }
  WikiPageFlowsDocument -. "\`Открыть информацию о файле\`" .-> WikiPageFlowsInformation
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsInformation -. "\`Внешние изменения и оригинал\`" .-> WikiPageFlowsSource
  WikiPageFlowsInformation -. "\`Копии восстановления Office\`" .-> WikiPageFlowsRecovery
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsInformation,WikiPageFlowsFileapi,WikiPageFlowsSource,WikiPageFlowsRecovery primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_fullscreen`:return`---
title: "YourWiki · Полноэкранный режим"
---
graph TB
  WikiPageFlowsFullscreen@{ shape: rectangle, label: "Полноэкранный режим" }
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsFullscreen -. "\`Escape или выход из полного экрана\`" .-> WikiPageFlowsDocument
  WikiPageFlowsDocument -. "\`Развернуть редактор или предпросмотр\`" .-> WikiPageFlowsFullscreen
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsFullscreen,WikiPageFlowsDocument,WikiPageFlowsFileapi primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_rename`:return`---
title: "YourWiki · Переименование документа"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsRename@{ shape: rectangle, label: "Переименование документа" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsDocument -. "\`Переименовать по праву write\`" .-> WikiPageFlowsRename
  WikiPageFlowsRename -. "\`PATCH /api/documents/:id с title и baseTitle\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsRename,WikiPageFlowsFileapi primary
  linkStyle 0,1,2 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_blocked`:return`---
title: "YourWiki · Недоступный документ"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsBlocked@{ shape: rectangle, label: "Недоступный документ" }
  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsDocument -. "\`Отказ чтения\`" .-> WikiPageFlowsBlocked
  WikiPageFlowsBlocked -. "\`Вернуться к списку документов\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsDocument -. "\`Назад к документам\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsLibrary -. "\`Открыть документ из дерева или поиска\`" .-> WikiPageFlowsDocument
  WikiPageFlowsBlocked -. "\`GET /view: NOT_FOUND или ACCESS_DENIED\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsLibrary -. "\`GET /api/library, поиск /api/documents\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsFileapi -. "\`Каталог документов, права, processing и recent\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsBlocked,WikiPageFlowsLibrary,WikiPageFlowsFileapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_markup`:return`---
title: "YourWiki · Markdown и текст"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsHome@{ shape: rectangle, label: "Главная" }
  WikiPageFlowsMarkup@{ shape: rectangle, label: "Markdown и текст" }
  WikiPageFlowsTextapi@{ shape: rectangle, label: "TextDocuments и Markdown preview" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsDocument -. "\`Markdown или текст\`" .-> WikiPageFlowsMarkup
  WikiPageFlowsHome -. "\`Открывает MarkdownWorkspace в режиме главной\`" .-> WikiPageFlowsMarkup
  WikiPageFlowsMarkup -. "\`GET/PUT /text и POST /text/preview\`" .-> WikiPageFlowsTextapi
  WikiPageFlowsHome -. "\`GET /api/dashboard и операции /text при правке\`" .-> WikiPageFlowsTextapi
  WikiPageFlowsTextapi -. "\`Версии текста и журнал сохранений\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsTextapi -. "\`Версии текста и Markdown preview\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsHome,WikiPageFlowsMarkup,WikiPageFlowsTextapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_office`:return`---
title: "YourWiki · Встроенный офисный редактор"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsOffice@{ shape: rectangle, label: "Встроенный офисный редактор" }
  WikiPageFlowsRecovery@{ shape: rectangle, label: "Копии восстановления Office" }
  WikiPageFlowsOfficeExternal@{ shape: rectangle, label: "OnlyOffice или Collabora" }
  WikiPageFlowsOfficeapi@{ shape: rectangle, label: "WOPI, офисные сессии и восстановление" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsRcloneProvider@{ shape: rectangle, label: "rclone backend" }
  WikiPageFlowsDocument -. "\`Офисный режим при доступной конфигурации\`" .-> WikiPageFlowsOffice
  WikiPageFlowsOffice -. "\`Открыть копии восстановления\`" .-> WikiPageFlowsRecovery
  WikiPageFlowsOffice -. "\`POST /office-opening и POST /api/office/:id/status\`" .-> WikiPageFlowsOfficeapi
  WikiPageFlowsRecovery -. "\`Читает состояние и содержимое разрешённых копий\`" .-> WikiPageFlowsOfficeapi
  WikiPageFlowsOffice -. "\`Открывает iframe редактора\`" .-> WikiPageFlowsOfficeExternal
  WikiPageFlowsOfficeExternal -. "\`WOPI: чтение, блокировки и запись\`" .-> WikiPageFlowsOfficeapi
  WikiPageFlowsOfficeapi -. "\`Сессии, журнал и recovery\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsOfficeapi -. "\`Исходные и восстановительные данные\`" .-> WikiPageFlowsWikiBlobs
  WikiPageFlowsOfficeapi -. "\`Верифицирует источник при проверке конфликта\`" .-> WikiPageFlowsRcloneProvider
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsOffice,WikiPageFlowsRecovery,WikiPageFlowsOfficeExternal,WikiPageFlowsOfficeapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs,WikiPageFlowsRcloneProvider primary
  linkStyle 0,1,2,3,4,5,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_recovery`:return`---
title: "YourWiki · Копии восстановления Office"
---
graph TB
  WikiPageFlowsOffice@{ shape: rectangle, label: "Встроенный офисный редактор" }
  WikiPageFlowsInformation@{ shape: rectangle, label: "Информация о файле" }
  WikiPageFlowsRecovery@{ shape: rectangle, label: "Копии восстановления Office" }
  WikiPageFlowsOfficeapi@{ shape: rectangle, label: "WOPI, офисные сессии и восстановление" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsOffice -. "\`Открыть копии восстановления\`" .-> WikiPageFlowsRecovery
  WikiPageFlowsInformation -. "\`Копии восстановления Office\`" .-> WikiPageFlowsRecovery
  WikiPageFlowsRecovery -. "\`Читает состояние и содержимое разрешённых копий\`" .-> WikiPageFlowsOfficeapi
  WikiPageFlowsOffice -. "\`POST /office-opening и POST /api/office/:id/status\`" .-> WikiPageFlowsOfficeapi
  WikiPageFlowsOfficeapi -. "\`Сессии, журнал и recovery\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsOfficeapi -. "\`Исходные и восстановительные данные\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsOffice,WikiPageFlowsInformation,WikiPageFlowsRecovery,WikiPageFlowsOfficeapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_pdf`:return`---
title: "YourWiki · PDF"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsPdf@{ shape: rectangle, label: "PDF" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsDocument -. "\`PDF-манифест\`" .-> WikiPageFlowsPdf
  WikiPageFlowsPdf -. "\`GET /api/documents/:id/pdf и PUT /pdf/layer\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsFileapi -. "\`Каталог документов, права, processing и recent\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsFileapi -. "\`Разрешённый контент и артефакты\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsPdf,WikiPageFlowsFileapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_graph`:return`---
title: "YourWiki · Canvas"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsGraph@{ shape: rectangle, label: "Canvas" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsDocument -. "\`Canvas-манифест\`" .-> WikiPageFlowsGraph
  WikiPageFlowsGraph -. "\`GET/PUT /graph с baseRevision\`" .-> WikiPageFlowsParity
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsParity -. "\`Графы, вложения и данные PDF\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsGraph,WikiPageFlowsParity,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_diagram`:return`---
title: "YourWiki · draw.io"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsDiagram@{ shape: rectangle, label: "draw.io" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsDocument -. "\`draw.io-манифест\`" .-> WikiPageFlowsDiagram
  WikiPageFlowsDiagram -. "\`Локальный iframe и GET/PUT /graph\`" .-> WikiPageFlowsParity
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsParity -. "\`Графы, вложения и данные PDF\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsDiagram,WikiPageFlowsParity,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_preview`:return`---
title: "YourWiki · Предпросмотр без редактора"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsPreview@{ shape: rectangle, label: "Предпросмотр без редактора" }
  WikiPageFlowsFileapi@{ shape: rectangle, label: "Документы, дерево, загрузка и ACL" }
  WikiPageFlowsConverter@{ shape: rectangle, label: "Очередь и подготовка предпросмотра" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsDocument -. "\`Ожидание, ошибка или подготовленный просмотр\`" .-> WikiPageFlowsPreview
  WikiPageFlowsPreview -. "\`Читает /view, /processing и артефакты\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsDocument -. "\`GET /api/documents/:id/view, GET /processing и POST /visit\`" .-> WikiPageFlowsFileapi
  WikiPageFlowsFileapi -. "\`Ревизия и задание подготовки предпросмотра\`" .-> WikiPageFlowsConverter
  WikiPageFlowsFileapi -. "\`Разрешённый контент и артефакты\`" .-> WikiPageFlowsWikiBlobs
  WikiPageFlowsConverter -. "\`Читает разрешённый источник и сохраняет артефакты\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsPreview,WikiPageFlowsFileapi,WikiPageFlowsConverter,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_sidebar`:return`---
title: "YourWiki · Боковая панель файла"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }
  WikiPageFlowsHistory@{ shape: rectangle, label: "Версии и восстановление" }
  WikiPageFlowsRecovery@{ shape: rectangle, label: "Копии восстановления Office" }
  WikiPageFlowsDiscussion@{ shape: rectangle, label: "Комментарии и предложения" }
  WikiPageFlowsContributors@{ shape: rectangle, label: "Участники документа" }
  WikiPageFlowsAttachments@{ shape: rectangle, label: "Вложения" }
  WikiPageFlowsAiSummary@{ shape: rectangle, label: "Сводка AI" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsDocument -. "\`Открыть боковую панель\`" .-> WikiPageFlowsSidebar
  WikiPageFlowsSidebar -. "\`Открыть версии при включённой истории\`" .-> WikiPageFlowsHistory
  WikiPageFlowsSidebar -. "\`Открыть обсуждения\`" .-> WikiPageFlowsDiscussion
  WikiPageFlowsSidebar -. "\`Показать участников\`" .-> WikiPageFlowsContributors
  WikiPageFlowsSidebar -. "\`Открыть вложения\`" .-> WikiPageFlowsAttachments
  WikiPageFlowsSidebar -. "\`Показать сводку при доступности провайдера\`" .-> WikiPageFlowsAiSummary
  WikiPageFlowsSidebar -. "\`Обсуждения, участники, вложения и AI\`" .-> WikiPageFlowsParity
  WikiPageFlowsDiscussion -. "\`Открыть обсуждения через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsContributors -. "\`Показать участников через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsAttachments -. "\`Открыть вложения через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsAiSummary -. "\`Показать сводку при доступности провайдера через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsParity -. "\`Графы, вложения и данные PDF\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsSidebar,WikiPageFlowsHistory,WikiPageFlowsRecovery,WikiPageFlowsDiscussion,WikiPageFlowsContributors,WikiPageFlowsAttachments,WikiPageFlowsAiSummary,WikiPageFlowsParity,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_history`:return`---
title: "YourWiki · Версии и восстановление"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }
  WikiPageFlowsHistory@{ shape: rectangle, label: "Версии и восстановление" }
  WikiPageFlowsHistoryPreview@{ shape: rectangle, label: "Предпросмотр исторической версии" }
  WikiPageFlowsHistoryRestore@{ shape: rectangle, label: "Восстановление версии" }
  WikiPageFlowsHistoryImport@{ shape: rectangle, label: "Импорт истории" }
  WikiPageFlowsHistoryapi@{ shape: rectangle, label: "История, подготовка и восстановление версий" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsDocument -. "\`Открыть боковую панель\`" .-> WikiPageFlowsSidebar
  WikiPageFlowsSidebar -. "\`Открыть версии при включённой истории\`" .-> WikiPageFlowsHistory
  WikiPageFlowsHistory -. "\`Открыть предпросмотр\`" .-> WikiPageFlowsHistoryPreview
  WikiPageFlowsHistory -. "\`Восстановить версию\`" .-> WikiPageFlowsHistoryRestore
  WikiPageFlowsHistoryRestore -. "\`Перечитывает документ после подтверждённой ревизии\`" .-> WikiPageFlowsDocument
  WikiPageFlowsHistory -. "\`Импортировать архив версий\`" .-> WikiPageFlowsHistoryImport
  WikiPageFlowsHistory -. "\`Метаданные, оригинал, предпросмотр, архив, восстановление\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryPreview -. "\`Открыть предпросмотр через API истории\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryRestore -. "\`Восстановить версию через API истории\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryImport -. "\`Импортировать архив версий через API истории\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryapi -. "\`Версии, политика и задания восстановления\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsHistoryapi -. "\`Версии и артефакты\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsSidebar,WikiPageFlowsHistory,WikiPageFlowsHistoryPreview,WikiPageFlowsHistoryRestore,WikiPageFlowsHistoryImport,WikiPageFlowsHistoryapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_source`:return`---
title: "YourWiki · Внешние изменения и оригинал"
---
graph TB
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsSource@{ shape: rectangle, label: "Внешние изменения и оригинал" }
  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsRcloneProvider@{ shape: rectangle, label: "rclone backend" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsDocument -. "\`Открыть боковую панель\`" .-> WikiPageFlowsSidebar
  WikiPageFlowsSource -. "\`Статус доставки, снимок и доступ к оригиналу\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsSource -. "\`Открывает оригинал, если сервер разрешил redirect\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsDriveapi -. "\`Каталог и файловые операции при rclone backend\`" .-> WikiPageFlowsRcloneProvider
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDocument,WikiPageFlowsSource,WikiPageFlowsSidebar,WikiPageFlowsDriveapi,WikiPageFlowsGoogleProvider,WikiPageFlowsRcloneProvider,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_driveCallback`:return`---
title: "YourWiki · Возврат OAuth хранилища"
---
graph TB
  WikiPageFlowsDrive@{ shape: rectangle, label: "Google Drive" }
  WikiPageFlowsDriveCallback@{ shape: rectangle, label: "Возврат OAuth хранилища" }
  WikiPageFlowsSettings@{ shape: rectangle, label: "Оболочка настроек Wiki" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsDrive -. "\`Начинает OAuth и показывает экран результата по возвращении\`" .-> WikiPageFlowsDriveCallback
  WikiPageFlowsDriveCallback -. "\`Ссылка назад в настройки\`" .-> WikiPageFlowsSettings
  WikiPageFlowsSettings -. "\`Выбирает категорию, если доступна\`" .-> WikiPageFlowsDrive
  WikiPageFlowsDriveCallback -. "\`POST /connect/complete и /connect/result\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDrive -. "\`Настраивает и проверяет Google Drive\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsGoogleProvider -. "\`OAuth redirect для хранилища\`" .-> WikiPageFlowsDriveCallback
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDrive,WikiPageFlowsDriveCallback,WikiPageFlowsSettings,WikiPageFlowsDriveapi,WikiPageFlowsGoogleProvider,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_identityCallback`:return`---
title: "YourWiki · Возврат личной привязки Google"
---
graph TB
  WikiPageFlowsIdentityCallback@{ shape: rectangle, label: "Возврат личной привязки Google" }
  WikiPageFlowsAccount@{ shape: rectangle, label: "Аккаунт" }
  WikiPageFlowsSource@{ shape: rectangle, label: "Внешние изменения и оригинал" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsIdentityCallback -. "\`POST /identity/complete и /identity/result\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsSource -. "\`Статус доставки, снимок и доступ к оригиналу\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsSource -. "\`Открывает оригинал, если сервер разрешил redirect\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsGoogleProvider -. "\`OAuth redirect личной привязки\`" .-> WikiPageFlowsIdentityCallback
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsIdentityCallback,WikiPageFlowsAccount,WikiPageFlowsSource,WikiPageFlowsDriveapi,WikiPageFlowsGoogleProvider,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_terms`:return`---
title: "YourWiki · Условия использования"
---
graph TB
  WikiPageFlowsLegal@{ shape: rectangle, label: "Отдельное включение сайта nginx" }
  WikiPageFlowsTerms@{ shape: rectangle, label: "Условия использования" }
  WikiPageFlowsPrivacy@{ shape: rectangle, label: "Политика конфиденциальности" }
  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }
  WikiPageFlowsLegal -. "\`Отдаёт HTML по /terms\`" .-> WikiPageFlowsTerms
  WikiPageFlowsTerms -. "\`Перейти к политике конфиденциальности\`" .-> WikiPageFlowsPrivacy
  WikiPageFlowsLegal -. "\`Отдаёт HTML по /privacy\`" .-> WikiPageFlowsPrivacy
  WikiPageFlowsPrivacy -. "\`Перейти к условиям использования\`" .-> WikiPageFlowsTerms
  WikiPageFlowsTerms -. "\`Ссылка YourWiki на корень\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsPrivacy -. "\`Ссылка YourWiki на корень\`" .-> WikiPageFlowsLibrary
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsLegal,WikiPageFlowsTerms,WikiPageFlowsPrivacy,WikiPageFlowsLibrary primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_privacy`:return`---
title: "YourWiki · Политика конфиденциальности"
---
graph TB
  WikiPageFlowsLegal@{ shape: rectangle, label: "Отдельное включение сайта nginx" }
  WikiPageFlowsPrivacy@{ shape: rectangle, label: "Политика конфиденциальности" }
  WikiPageFlowsTerms@{ shape: rectangle, label: "Условия использования" }
  WikiPageFlowsLibrary@{ shape: rectangle, label: "Документы и поиск" }
  WikiPageFlowsLegal -. "\`Отдаёт HTML по /privacy\`" .-> WikiPageFlowsPrivacy
  WikiPageFlowsPrivacy -. "\`Перейти к условиям использования\`" .-> WikiPageFlowsTerms
  WikiPageFlowsLegal -. "\`Отдаёт HTML по /terms\`" .-> WikiPageFlowsTerms
  WikiPageFlowsTerms -. "\`Перейти к политике конфиденциальности\`" .-> WikiPageFlowsPrivacy
  WikiPageFlowsPrivacy -. "\`Ссылка YourWiki на корень\`" .-> WikiPageFlowsLibrary
  WikiPageFlowsTerms -. "\`Ссылка YourWiki на корень\`" .-> WikiPageFlowsLibrary
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsLegal,WikiPageFlowsPrivacy,WikiPageFlowsTerms,WikiPageFlowsLibrary primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_setup`:return`---
title: "YourWiki · Отдельный интерфейс установки"
---
graph TB
  WikiPageFlowsSetup@{ shape: rectangle, label: "Отдельный интерфейс установки" }
  WikiPageFlowsInstaller@{ shape: rectangle, label: "Создание, перенос и восстановление workspace" }
  WikiPageFlowsSetup -. "\`POST /setup, /migrate или /restore\`" .-> WikiPageFlowsInstaller
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSetup,WikiPageFlowsInstaller primary
  linkStyle 0 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_preferences`:return`---
title: "YourWiki · Личные настройки и подсказки"
---
graph TB
  WikiPageFlowsAccount@{ shape: rectangle, label: "Аккаунт" }
  WikiPageFlowsPreferences@{ shape: rectangle, label: "Личные настройки и подсказки" }
  WikiPageFlowsAccountapi@{ shape: rectangle, label: "Сессии, предпочтения, профиль" }
  WikiPageFlowsLocal@{ shape: rectangle, label: "Локальные настройки браузера" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsAccount -. "\`Изменить вид и профиль\`" .-> WikiPageFlowsPreferences
  WikiPageFlowsPreferences -. "\`PUT /api/account/preferences с rev\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsAccount -. "\`Читает /api/account, обновляет preferences и sessions\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsPreferences -. "\`Сохранить видимость подсказок в браузере\`" .-> WikiPageFlowsLocal
  WikiPageFlowsAccount -. "\`Включает и сбрасывает подсказки\`" .-> WikiPageFlowsLocal
  WikiPageFlowsAccountapi -. "\`Настройки, состояние сессий и роль\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsAccount,WikiPageFlowsPreferences,WikiPageFlowsAccountapi,WikiPageFlowsLocal,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_sessions`:return`---
title: "YourWiki · Сеансы YourWiki"
---
graph TB
  WikiPageFlowsAccount@{ shape: rectangle, label: "Аккаунт" }
  WikiPageFlowsSessions@{ shape: rectangle, label: "Сеансы YourWiki" }
  WikiPageFlowsSso@{ shape: rectangle, label: "Вход через YourSpace или OIDC" }
  WikiPageFlowsAccountapi@{ shape: rectangle, label: "Сессии, предпочтения, профиль" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsAccount -. "\`Открыть сеансы\`" .-> WikiPageFlowsSessions
  WikiPageFlowsSessions -. "\`Возвращается ко входу после отзыва текущей сессии\`" .-> WikiPageFlowsSso
  WikiPageFlowsSessions -. "\`Читает и отзывает собственные сеансы\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsAccount -. "\`Читает /api/account, обновляет preferences и sessions\`" .-> WikiPageFlowsAccountapi
  WikiPageFlowsAccountapi -. "\`Настройки, состояние сессий и роль\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsAccount,WikiPageFlowsSessions,WikiPageFlowsSso,WikiPageFlowsAccountapi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_identity`:return`---
title: "YourWiki · Личная связь Google"
---
graph TB
  WikiPageFlowsAccount@{ shape: rectangle, label: "Аккаунт" }
  WikiPageFlowsIdentity@{ shape: rectangle, label: "Личная связь Google" }
  WikiPageFlowsIdentityCallback@{ shape: rectangle, label: "Возврат личной привязки Google" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsAccount -. "\`Открыть личную интеграцию по условиям\`" .-> WikiPageFlowsIdentity
  WikiPageFlowsIdentity -. "\`Браузер возвращается после Google OAuth\`" .-> WikiPageFlowsIdentityCallback
  WikiPageFlowsIdentity -. "\`Читает личную привязку, начинает или отключает её\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsIdentityCallback -. "\`POST /identity/complete и /identity/result\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsGoogleProvider -. "\`OAuth redirect личной привязки\`" .-> WikiPageFlowsIdentityCallback
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsAccount,WikiPageFlowsIdentity,WikiPageFlowsIdentityCallback,WikiPageFlowsDriveapi,WikiPageFlowsGoogleProvider,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_driveFiles`:return`---
title: "YourWiki · Просмотр и импорт файлов Google"
---
graph TB
  WikiPageFlowsDrive@{ shape: rectangle, label: "Google Drive" }
  WikiPageFlowsDriveFiles@{ shape: rectangle, label: "Просмотр и импорт файлов Google" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsRcloneProvider@{ shape: rectangle, label: "rclone backend" }
  WikiPageFlowsDrive -. "\`Открывает вложенную панель при наличии возможности\`" .-> WikiPageFlowsDriveFiles
  WikiPageFlowsDriveFiles -. "\`Просмотр источника и импорт\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDrive -. "\`Настраивает и проверяет Google Drive\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  WikiPageFlowsDriveapi -. "\`Каталог и файловые операции при rclone backend\`" .-> WikiPageFlowsRcloneProvider
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDrive,WikiPageFlowsDriveFiles,WikiPageFlowsDriveapi,WikiPageFlowsWikiDatabase,WikiPageFlowsGoogleProvider,WikiPageFlowsRcloneProvider primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_driveOperations`:return`---
title: "YourWiki · Операции с файлами Google"
---
graph TB
  WikiPageFlowsDrive@{ shape: rectangle, label: "Google Drive" }
  WikiPageFlowsDriveOperations@{ shape: rectangle, label: "Операции с файлами Google" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsDrive -. "\`Открывает вложенную панель при наличии возможности\`" .-> WikiPageFlowsDriveOperations
  WikiPageFlowsDriveOperations -. "\`Создание, перемещение и переименование\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDrive -. "\`Настраивает и проверяет Google Drive\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDrive,WikiPageFlowsDriveOperations,WikiPageFlowsDriveapi,WikiPageFlowsWikiDatabase,WikiPageFlowsGoogleProvider primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_driveAccess`:return`---
title: "YourWiki · Права и корзина Google"
---
graph TB
  WikiPageFlowsDrive@{ shape: rectangle, label: "Google Drive" }
  WikiPageFlowsTrash@{ shape: rectangle, label: "Корзина" }
  WikiPageFlowsDriveAccess@{ shape: rectangle, label: "Права и корзина Google" }
  WikiPageFlowsDriveapi@{ shape: rectangle, label: "OAuth, файловые провайдеры, импорт и доставка" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsGoogleProvider@{ shape: rectangle, label: "Google Identity и Drive" }
  WikiPageFlowsDrive -. "\`Открывает вложенную панель при наличии возможности\`" .-> WikiPageFlowsDriveAccess
  WikiPageFlowsDriveAccess -. "\`Права и корзина Google\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDrive -. "\`Настраивает и проверяет Google Drive\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsTrash -. "\`Статус операций удаления и восстановления Google\`" .-> WikiPageFlowsDriveapi
  WikiPageFlowsDriveapi -. "\`Подключения, привязки источников, очереди и статусы\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsDriveapi -. "\`Аутентификация и операции Google там, где включены\`" .-> WikiPageFlowsGoogleProvider
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsDrive,WikiPageFlowsTrash,WikiPageFlowsDriveAccess,WikiPageFlowsDriveapi,WikiPageFlowsWikiDatabase,WikiPageFlowsGoogleProvider primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_discussion`:return`---
title: "YourWiki · Комментарии и предложения"
---
graph TB
  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }
  WikiPageFlowsDiscussion@{ shape: rectangle, label: "Комментарии и предложения" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSidebar -. "\`Открыть обсуждения\`" .-> WikiPageFlowsDiscussion
  WikiPageFlowsDiscussion -. "\`Открыть обсуждения через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsSidebar -. "\`Обсуждения, участники, вложения и AI\`" .-> WikiPageFlowsParity
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSidebar,WikiPageFlowsDiscussion,WikiPageFlowsParity,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_contributors`:return`---
title: "YourWiki · Участники документа"
---
graph TB
  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }
  WikiPageFlowsContributors@{ shape: rectangle, label: "Участники документа" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSidebar -. "\`Показать участников\`" .-> WikiPageFlowsContributors
  WikiPageFlowsContributors -. "\`Показать участников через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsSidebar -. "\`Обсуждения, участники, вложения и AI\`" .-> WikiPageFlowsParity
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSidebar,WikiPageFlowsContributors,WikiPageFlowsParity,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_attachments`:return`---
title: "YourWiki · Вложения"
---
graph TB
  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }
  WikiPageFlowsAttachments@{ shape: rectangle, label: "Вложения" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsSidebar -. "\`Открыть вложения\`" .-> WikiPageFlowsAttachments
  WikiPageFlowsAttachments -. "\`Открыть вложения через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsSidebar -. "\`Обсуждения, участники, вложения и AI\`" .-> WikiPageFlowsParity
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsParity -. "\`Графы, вложения и данные PDF\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSidebar,WikiPageFlowsAttachments,WikiPageFlowsParity,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_aiSummary`:return`---
title: "YourWiki · Сводка AI"
---
graph TB
  WikiPageFlowsSidebar@{ shape: rectangle, label: "Боковая панель файла" }
  WikiPageFlowsAiSummary@{ shape: rectangle, label: "Сводка AI" }
  WikiPageFlowsParity@{ shape: rectangle, label: "Графы, PDF, обсуждения, вложения и AI" }
  WikiPageFlowsConfiguredAi@{ shape: rectangle, label: "Настроенный AI-провайдер" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsSidebar -. "\`Показать сводку при доступности провайдера\`" .-> WikiPageFlowsAiSummary
  WikiPageFlowsAiSummary -. "\`Показать сводку при доступности провайдера через API Wiki\`" .-> WikiPageFlowsParity
  WikiPageFlowsSidebar -. "\`Обсуждения, участники, вложения и AI\`" .-> WikiPageFlowsParity
  WikiPageFlowsParity -. "\`Отправляет разрешённый извлечённый текст на сводку\`" .-> WikiPageFlowsConfiguredAi
  WikiPageFlowsParity -. "\`Обсуждения, описание вложений, слои PDF и ревизии\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsSidebar,WikiPageFlowsAiSummary,WikiPageFlowsParity,WikiPageFlowsConfiguredAi,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_historyPreview`:return`---
title: "YourWiki · Предпросмотр исторической версии"
---
graph TB
  WikiPageFlowsHistory@{ shape: rectangle, label: "Версии и восстановление" }
  WikiPageFlowsHistoryPreview@{ shape: rectangle, label: "Предпросмотр исторической версии" }
  WikiPageFlowsHistoryapi@{ shape: rectangle, label: "История, подготовка и восстановление версий" }
  WikiPageFlowsConverter@{ shape: rectangle, label: "Очередь и подготовка предпросмотра" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsHistory -. "\`Открыть предпросмотр\`" .-> WikiPageFlowsHistoryPreview
  WikiPageFlowsHistoryPreview -. "\`Открыть предпросмотр через API истории\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistory -. "\`Метаданные, оригинал, предпросмотр, архив, восстановление\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryapi -. "\`Готовит предпросмотр выбранной исторической версии\`" .-> WikiPageFlowsConverter
  WikiPageFlowsHistoryapi -. "\`Версии и артефакты\`" .-> WikiPageFlowsWikiBlobs
  WikiPageFlowsConverter -. "\`Читает разрешённый источник и сохраняет артефакты\`" .-> WikiPageFlowsWikiBlobs
  WikiPageFlowsHistoryapi -. "\`Версии, политика и задания восстановления\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsConverter -. "\`Обновляет состояние задания и публикует манифест\`" .-> WikiPageFlowsWikiDatabase
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsHistory,WikiPageFlowsHistoryPreview,WikiPageFlowsHistoryapi,WikiPageFlowsConverter,WikiPageFlowsWikiBlobs,WikiPageFlowsWikiDatabase primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_historyRestore`:return`---
title: "YourWiki · Восстановление версии"
---
graph TB
  WikiPageFlowsHistory@{ shape: rectangle, label: "Версии и восстановление" }
  WikiPageFlowsHistoryRestore@{ shape: rectangle, label: "Восстановление версии" }
  WikiPageFlowsDocument@{ shape: rectangle, label: "Оболочка документа" }
  WikiPageFlowsHistoryapi@{ shape: rectangle, label: "История, подготовка и восстановление версий" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsHistory -. "\`Восстановить версию\`" .-> WikiPageFlowsHistoryRestore
  WikiPageFlowsHistoryRestore -. "\`Перечитывает документ после подтверждённой ревизии\`" .-> WikiPageFlowsDocument
  WikiPageFlowsHistoryRestore -. "\`Восстановить версию через API истории\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistory -. "\`Метаданные, оригинал, предпросмотр, архив, восстановление\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryapi -. "\`Версии, политика и задания восстановления\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsHistoryapi -. "\`Версии и артефакты\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsHistory,WikiPageFlowsHistoryRestore,WikiPageFlowsDocument,WikiPageFlowsHistoryapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wikiv_historyImport`:return`---
title: "YourWiki · Импорт истории"
---
graph TB
  WikiPageFlowsHistory@{ shape: rectangle, label: "Версии и восстановление" }
  WikiPageFlowsHistoryImport@{ shape: rectangle, label: "Импорт истории" }
  WikiPageFlowsHistoryapi@{ shape: rectangle, label: "История, подготовка и восстановление версий" }
  WikiPageFlowsWikiDatabase@{ shape: rectangle, label: "SQLite метаданных, ACL и заданий" }
  WikiPageFlowsWikiBlobs@{ shape: rectangle, label: "BlobStore оригиналов и артефактов" }
  WikiPageFlowsHistory -. "\`Импортировать архив версий\`" .-> WikiPageFlowsHistoryImport
  WikiPageFlowsHistoryImport -. "\`Импортировать архив версий через API истории\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistory -. "\`Метаданные, оригинал, предпросмотр, архив, восстановление\`" .-> WikiPageFlowsHistoryapi
  WikiPageFlowsHistoryapi -. "\`Версии, политика и задания восстановления\`" .-> WikiPageFlowsWikiDatabase
  WikiPageFlowsHistoryapi -. "\`Версии и артефакты\`" .-> WikiPageFlowsWikiBlobs
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class WikiPageFlowsHistory,WikiPageFlowsHistoryImport,WikiPageFlowsHistoryapi,WikiPageFlowsWikiDatabase,WikiPageFlowsWikiBlobs primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_source_setup`:return`---
title: "admin"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  subgraph YourdashFrontend["\`Страницы портала и аналитики\`"]
    subgraph YourdashFrontend.Screens["\`Рабочие страницы YourDash\`"]
      YourdashFrontend.Screens.SourceSetup@{ shape: rectangle, label: "Источники автономной установки · /admin" }
      YourdashFrontend.Screens.Gantt@{ shape: rectangle, label: "Гант · /gant" }
    end
  end
  subgraph YourdashGateway["\`Fastify gateway\`"]
    YourdashGateway.PageAccess@{ shape: rectangle, label: "Маршрут и допуск страницы" }
    YourdashGateway.TicketReads@{ shape: rectangle, label: "API рабочих тикетов" }
  end
  YourdashFrontend.Screens.SourceSetup -. "\`Standalone: проверяет сеанс и локальную роль admin\`" .-> YourdashGateway.PageAccess
  YourdashFrontend.Screens.SourceSetup -. "\`Сохранённые снимки читаются через общие API тикетов\`" .-> YourdashGateway.TicketReads
  YourdashFrontend.Screens.SourceSetup -. "\`Рабочее пространство → /gant\`" .-> YourdashFrontend.Screens.Gantt
  YourdashFrontend.Screens.Gantt -. "\`GET tickets с TQL, детали и status-history\`" .-> YourdashGateway.TicketReads
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourdashFrontend.Screens.SourceSetup,YourdashFrontend.Screens.Gantt,YourdashGateway.PageAccess,YourdashGateway.TicketReads primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_activity`:return`---
title: "activity"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Nav@{ shape: rectangle, label: "Портал и продуктовая навигация" }
        Yourdash.Frontend.Screens.Activity@{ shape: rectangle, label: "Активность · /activity" }
        Yourdash.Frontend.Screens.ActivityCell@{ shape: rectangle, label: "Детали клетки рабочей активности" }
      end
    end
    subgraph Yourdash.Gateway["\`Fastify gateway\`"]
      Yourdash.Gateway.Activity@{ shape: rectangle, label: "Вычисление активности" }
      Yourdash.Gateway.Delegation@{ shape: rectangle, label: "Подписанные запросы в YourTask" }
    end
  end
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.ApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  end
  Yourdash.Frontend.Screens.Nav -. "\`Активность: /activity\`" .-> Yourdash.Frontend.Screens.Activity
  Yourdash.Frontend.Screens.Activity -. "\`Открытие клетки из данных ответа\`" .-> Yourdash.Frontend.Screens.ActivityCell
  Yourdash.Frontend.Screens.Activity -. "\`GET /api/yourtask/activity?from&to\`" .-> Yourdash.Gateway.Activity
  Yourdash.Gateway.Activity -. "\`Тикеты и история статусов\`" .-> Yourdash.Gateway.Delegation
  Yourdash.Gateway.Delegation -. "\`Подписанные directory/work запросы\`" .-> Yourtask.ApiIntegration
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Frontend.Screens.Nav,Yourdash.Frontend.Screens.Activity,Yourdash.Frontend.Screens.ActivityCell,Yourdash.Gateway.Activity,Yourdash.Gateway.Delegation,Yourtask.ApiIntegration primary
  linkStyle 0,1,2,3,4 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_board`:return`---
title: "board"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Nav@{ shape: rectangle, label: "Портал и продуктовая навигация" }
        Yourdash.Frontend.Screens.Board@{ shape: rectangle, label: "Доска · /board" }
      end
    end
    subgraph Yourdash.Gateway["\`Fastify gateway\`"]
      Yourdash.Gateway.TicketReads@{ shape: rectangle, label: "API рабочих тикетов" }
      Yourdash.Gateway.Delegation@{ shape: rectangle, label: "Подписанные запросы в YourTask" }
    end
  end
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.ApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  end
  Yourdash.Frontend.Screens.Nav -. "\`Доска: /board\`" .-> Yourdash.Frontend.Screens.Board
  Yourdash.Frontend.Screens.Board -. "\`GET tickets с TQL, детали и status-history для полных записей\`" .-> Yourdash.Gateway.TicketReads
  Yourdash.Gateway.TicketReads -. "\`Подпись заявления work:read от текущего пользователя\`" .-> Yourdash.Gateway.Delegation
  Yourdash.Gateway.Delegation -. "\`Подписанные directory/work запросы\`" .-> Yourtask.ApiIntegration
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Frontend.Screens.Nav,Yourdash.Frontend.Screens.Board,Yourdash.Gateway.TicketReads,Yourdash.Gateway.Delegation,Yourtask.ApiIntegration primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_dashboard`:return`---
title: "dash"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Nav@{ shape: rectangle, label: "Портал и продуктовая навигация" }
        Yourdash.Frontend.Screens.Dash@{ shape: rectangle, label: "Дашборды · /dash" }
      end
    end
    subgraph Yourdash.Gateway["\`Fastify gateway\`"]
      Yourdash.Gateway.TicketReads@{ shape: rectangle, label: "API рабочих тикетов" }
      Yourdash.Gateway.Delegation@{ shape: rectangle, label: "Подписанные запросы в YourTask" }
    end
  end
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.ApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  end
  Yourdash.Frontend.Screens.Nav -. "\`Дашборды: /dash\`" .-> Yourdash.Frontend.Screens.Dash
  Yourdash.Frontend.Screens.Dash -. "\`GET tickets и status-history по кнопке\`" .-> Yourdash.Gateway.TicketReads
  Yourdash.Gateway.TicketReads -. "\`Подпись заявления work:read от текущего пользователя\`" .-> Yourdash.Gateway.Delegation
  Yourdash.Gateway.Delegation -. "\`Подписанные directory/work запросы\`" .-> Yourtask.ApiIntegration
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Frontend.Screens.Nav,Yourdash.Frontend.Screens.Dash,Yourdash.Gateway.TicketReads,Yourdash.Gateway.Delegation,Yourtask.ApiIntegration primary
  linkStyle 0,1,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_gantt`:return`---
title: "gant"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Nav@{ shape: rectangle, label: "Портал и продуктовая навигация" }
        Yourdash.Frontend.Screens.Gantt@{ shape: rectangle, label: "Гант · /gant" }
        Yourdash.Frontend.Screens.Journal@{ shape: rectangle, label: "Журнал тикета на рабочем Ганте" }
      end
    end
    subgraph Yourdash.Gateway["\`Fastify gateway\`"]
      Yourdash.Gateway.TicketReads@{ shape: rectangle, label: "API рабочих тикетов" }
      Yourdash.Gateway.Delegation@{ shape: rectangle, label: "Подписанные запросы в YourTask" }
    end
  end
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.ApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  end
  Yourdash.Frontend.Screens.Nav -. "\`Гант: /gant\`" .-> Yourdash.Frontend.Screens.Gantt
  Yourdash.Frontend.Screens.Gantt -. "\`Действие История в строке с полным доступом\`" .-> Yourdash.Frontend.Screens.Journal
  Yourdash.Frontend.Screens.Gantt -. "\`GET tickets с TQL, детали и status-history\`" .-> Yourdash.Gateway.TicketReads
  Yourdash.Frontend.Screens.Journal -. "\`GET /api/yourtask/tickets/:key/history\`" .-> Yourdash.Gateway.TicketReads
  Yourdash.Gateway.TicketReads -. "\`Подпись заявления work:read от текущего пользователя\`" .-> Yourdash.Gateway.Delegation
  Yourdash.Gateway.Delegation -. "\`Подписанные directory/work запросы\`" .-> Yourtask.ApiIntegration
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Frontend.Screens.Nav,Yourdash.Frontend.Screens.Gantt,Yourdash.Frontend.Screens.Journal,Yourdash.Gateway.TicketReads,Yourdash.Gateway.Delegation,Yourtask.ApiIntegration primary
  linkStyle 0,1,2,3,4,5 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_profile`:return`---
title: "profile"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Nav@{ shape: rectangle, label: "Портал и продуктовая навигация" }
        Yourdash.Frontend.Screens.Account@{ shape: rectangle, label: "Профиль · /profile" }
        Yourdash.Frontend.Screens.SessionPanel@{ shape: rectangle, label: "Сеансы в рабочем профиле" }
      end
    end
    Yourdash.Preferences@{ shape: rectangle, label: "Параметры вкладки и браузера" }
    subgraph Yourdash.Gateway["\`Fastify gateway\`"]
      Yourdash.Gateway.SessionReads@{ shape: rectangle, label: "API собственных сеансов" }
    end
    Yourdash.Sessions@{ shape: rectangle, label: "Хранилище сессий установки" }
  end
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.AppProfile@{ shape: rectangle, label: "Профиль человека" }
  end
  Yourdash.Frontend.Screens.Nav -. "\`Аватар: /profile\`" .-> Yourdash.Frontend.Screens.Account
  Yourdash.Frontend.Screens.Account -. "\`Показывает сеансы и действия\`" .-> Yourdash.Frontend.Screens.SessionPanel
  Yourdash.Frontend.Screens.Account -. "\`Язык, тема, движение, подсказки\`" .-> Yourdash.Preferences
  Yourdash.Frontend.Screens.Account -. "\`POST /auth/logout из нативной формы\`" .-> Yourdash.Gateway.SessionReads
  Yourdash.Frontend.Screens.SessionPanel -. "\`GET sessions, POST revoke\`" .-> Yourdash.Gateway.SessionReads
  Yourdash.Gateway.SessionReads -. "\`Список и отзыв сеансов своего subject\`" .-> Yourdash.Sessions
  Yourdash.Frontend.Screens.Account -. "\`Открывает собственный профиль\`" .-> Yourspace.AppProfile
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Frontend.Screens.Nav,Yourdash.Frontend.Screens.Account,Yourdash.Frontend.Screens.SessionPanel,Yourdash.Preferences,Yourspace.AppProfile,Yourdash.Gateway.SessionReads,Yourdash.Sessions primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`yourdash_pages_directory`:return`---
title: "directory"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    subgraph Yourdash.Frontend["\`Страницы портала и аналитики\`"]
      subgraph Yourdash.Frontend.DemoPages["\`Демо и автономный YourDash\`"]
        Yourdash.Frontend.DemoPages.Shell@{ shape: rectangle, label: "Переключение демо-экранов" }
      end
      subgraph Yourdash.Frontend.Screens["\`Рабочие страницы YourDash\`"]
        Yourdash.Frontend.Screens.Nav@{ shape: rectangle, label: "Портал и продуктовая навигация" }
        Yourdash.Frontend.Screens.People@{ shape: rectangle, label: "Справочник · /directory" }
      end
    end
    subgraph Yourdash.Gateway["\`Fastify gateway\`"]
      Yourdash.Gateway.PeopleReads@{ shape: rectangle, label: "API справочника" }
      Yourdash.Gateway.Delegation@{ shape: rectangle, label: "Подписанные запросы в YourTask" }
    end
  end
  subgraph Yourspace["\`YourSpace\`"]
    subgraph Yourspace.App["\`Fastify и серверные страницы\`"]
      Yourspace.App.Profile@{ shape: rectangle, label: "Профиль человека" }
      Yourspace.App.Directory@{ shape: rectangle, label: "Каталог, маскирование и импорт" }
    end
  end
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.ApiIntegration@{ shape: rectangle, label: "Делегирование и продуктовые API" }
  end
  Yourdash.Frontend.Screens.Nav -. "\`Справочник: /directory\`" .-> Yourdash.Frontend.Screens.People
  Yourdash.Frontend.DemoPages.Shell -. "\`Справочник в защищённом демо: рабочий /directory\`" .-> Yourdash.Frontend.Screens.People
  Yourdash.Frontend.Screens.People -. "\`GET /api/directory/people с expanded и метаданными зрителя\`" .-> Yourdash.Gateway.PeopleReads
  Yourdash.Gateway.PeopleReads -. "\`people:read определяет область зрителя в YourTask\`" .-> Yourdash.Gateway.Delegation
  Yourdash.Gateway.PeopleReads -. "\`Читает защищённый каталог, профили и маски\`" .-> Yourspace.App.Directory
  Yourdash.Frontend.Screens.People -. "\`Открывает центральный профиль видимого участника\`" .-> Yourspace.App.Profile
  Yourspace.App.Profile -. "\`Загрузка и маскирование профиля\`" .-> Yourspace.App.Directory
  Yourdash.Gateway.Delegation -. "\`Подписанные directory/work запросы\`" .-> Yourtask.ApiIntegration
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Frontend.DemoPages.Shell,Yourdash.Frontend.Screens.Nav,Yourdash.Frontend.Screens.People,Yourdash.Gateway.PeopleReads,Yourdash.Gateway.Delegation,Yourspace.App.Profile,Yourtask.ApiIntegration,Yourspace.App.Directory primary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`wiki_api_login`:return`---
title: "API через YourSpace"
---
graph LR
  Colleague@{ shape: rectangle, label: "Участник команды" }
  YourwikiServer@{ shape: rectangle, label: "Fastify API" }
  YourspaceAppOidc@{ shape: rectangle, label: "OIDC и делегированные токены" }
  Colleague -. "\`Открывает /API без сеанса\`" .-> YourwikiServer
  YourwikiServer -. "\`Предлагает войти с возвратом на /API\`" .-> Colleague
  Colleague -. "\`Проходит вход у провайдера\`" .-> YourspaceAppOidc
  Colleague -. "\`Браузер следует на callback с кодом\`" .-> YourwikiServer
  YourwikiServer -. "\`Обменивает код и проверяет идентичность\`" .-> YourspaceAppOidc
  Colleague -. "\`Возвращается на /API с сеансом Wiki\`" .-> YourwikiServer
  YourwikiServer -. "\`200 и форма для суперадминистратора, 403 для участника\`" .-> Colleague
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Colleague,YourwikiServer,YourspaceAppOidc primary
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`local_api_keys`:return`---
title: "API в четырёх продуктах"
---
graph LR
  subgraph Yourdash["\`YourDash\`"]
    Yourdash.Gateway@{ shape: rectangle, label: "Fastify gateway" }
  end
  subgraph Yourspace["\`YourSpace\`"]
    Yourspace.App@{ shape: rectangle, label: "Fastify и серверные страницы" }
  end
  subgraph Yourtask["\`YourTask\`"]
    Yourtask.Api@{ shape: rectangle, label: "Fastify API" }
  end
  subgraph Yourwiki["\`YourWiki\`"]
    Yourwiki.Server@{ shape: rectangle, label: "Fastify API" }
  end
  subgraph AccessSdk["\`Шаблоны SDK в сборке продукта\`"]
    AccessSdk.Keys@{ shape: rectangle, label: "Форма управления ключами" }
  end
  Yourspace.App -. "\`profile-org:read, viewer и target\`" .-> Yourtask.Api
  Yourtask.Api -. "\`[...]\`" .-> Yourspace.App
  Yourtask.Api -. "\`Приватные метаданные от имени участника\`" .-> Yourwiki.Server
  Yourwiki.Server -. "\`[...]\`" .-> Yourspace.App
  Yourdash.Gateway -. "\`[...]\`" .-> Yourspace.App
  Yourdash.Gateway -. "\`Подписанные directory/work запросы\`" .-> Yourtask.Api
  Yourspace.App -. "\`Использует на /API\`" .-> AccessSdk.Keys
  Yourtask.Api -. "\`Использует на /API\`" .-> AccessSdk.Keys
  Yourwiki.Server -. "\`Использует на /API\`" .-> AccessSdk.Keys
  Yourdash.Gateway -. "\`Использует на /API\`" .-> AccessSdk.Keys
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yourdash.Gateway,Yourspace.App,Yourtask.Api,Yourwiki.Server,AccessSdk.Keys primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;default:throw Error(`Unknown viewId: `+e)}};export{e as mmdSource};