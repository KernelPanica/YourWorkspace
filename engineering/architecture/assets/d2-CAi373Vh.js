var e=e=>{switch(e){case`index`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"Yourdash": {
  label: "YourDash"
}
"Yourspace": {
  label: "YourSpace"
}
"Yourtask": {
  label: "YourTask"
}
"Smtp": {
  label: "SMTP доставки писем"
}
"Yourwiki": {
  label: "YourWiki"
}
"Google": {
  label: "Google Identity / Drive"
}
"OfficeEngine": {
  label: "Офисный движок"
}
"Rclone": {
  label: "rclone / файловый backend"
}

"Colleague" -> "Yourspace": "[...]"
"Colleague" -> "Yourtask": "Работает с задачами и пространствами"
"Yourspace" -> "Yourtask": "profile-org:read, viewer и target"
"Yourtask" -> "Yourspace": "[...]"
"Colleague" -> "Yourwiki": "Открывает документы"
"Yourtask" -> "Yourwiki": "Приватные метаданные от имени участника"
"Yourwiki" -> "Yourspace": "[...]"
"Colleague" -> "Yourdash": "[...]"
"Yourdash" -> "Yourspace": "[...]"
"Yourdash" -> "Yourtask": "[...]"
"Yourdash" -> "Yourwiki": "Переключатель сервиса: YourWiki"
"Yourspace" -> "Google": "[...]"
"Yourwiki" -> "Google": "Drive API и права исходника"
"Yourspace" -> "Smtp": "[...]"
"Yourwiki" -> "OfficeEngine": "Сессия редактирования"
"Yourwiki" -> "Rclone": "Обмен с файловым провайдером"
`;case`yourspace`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"Yourwiki": {
  label: "YourWiki"
}
"Yourdash": {
  label: "YourDash"
}
"YourtaskPageMap": {
  label: "YourTask · пользовательские страницы"
}
"Yourspace": {
  label: "YourSpace"

  "App": {
    label: "Fastify и серверные страницы"
  }
  "Backup": {
    label: "Резервное копирование"
  }
  "Assets": {
    label: "Локальные CSS и JS"
  }
  "Database": {
    label: "БД аккаунтов и каталога"
  }
}
"Google": {
  label: "Google Identity / Drive"
}
"Smtp": {
  label: "SMTP доставки писем"
}
"AccessSdk": {
  label: "Шаблоны SDK в сборке продукта"
}
"Yourtask": {
  label: "YourTask"

  "ApiIntegration": {
    label: "Делегирование и продуктовые API"
  }
}

"Colleague" -> "Yourspace"."App": "Входит и открывает профиль"
"Yourwiki" -> "Yourspace"."App": "[...]"
"Yourdash" -> "Yourspace"."App": "[...]"
"YourtaskPageMap" -> "Yourspace"."App": "Переход к YourSpace и обмен кода OIDC"
"Yourspace"."App" -> "Yourspace"."Database": "[...]"
"Yourspace"."App" -> "Yourspace"."Assets": "Выдача /static"
"Yourspace"."Backup" -> "Yourspace"."Database": "Снимок и восстановление"
"Yourspace"."App" -> "Google": "[...]"
"Yourspace"."App" -> "Smtp": "[...]"
"Yourspace"."App" -> "AccessSdk": "Использует на /API"
"Yourspace"."App" -> "Yourtask"."ApiIntegration": "profile-org:read, viewer и target"
"Yourdash" -> "Yourtask"."ApiIntegration": "Подписанные directory/work запросы"
"Yourtask"."ApiIntegration" -> "Yourspace"."App": "Обмен токена на audience yourwiki"
"Yourtask"."ApiIntegration" -> "Yourwiki": "Приватные метаданные от имени участника"
"Yourwiki" -> "Google": "Drive API и права исходника"
`;case`yourspace_profile`:return`direction: right

"YourspaceAppProfile": {
  label: "Профиль человека"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourspaceAppTaskOrg": {
  label: "Клиент оргданных YourTask"
}
"YourspaceAppHtml": {
  label: "HTML, локализация и навигация"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}
"YourtaskApiIntegration": {
  label: "Делегирование и продуктовые API"
}

"YourspaceAppProfile" -> "YourspaceAppAccounts": "Context.require на каждом запросе"
"YourspaceAppProfile" -> "YourspaceAppDirectory": "Загрузка и маскирование профиля"
"YourspaceAppProfile" -> "YourspaceAppTaskOrg": "Опциональные оргданные"
"YourspaceAppProfile" -> "YourspaceAppHtml": "Серверный HTML"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"YourspaceAppDirectory" -> "YourspaceDatabase": "Профили и журнал просмотра"
"YourspaceAppTaskOrg" -> "YourtaskApiIntegration": "profile-org:read, viewer и target"
`;case`yourtask`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"Yourdash": {
  label: "YourDash"
}
"YourtaskPageMap": {
  label: "YourTask · пользовательские страницы"
}
"Yourtask": {
  label: "YourTask"

  "Web": {
    label: "React SPA"
  }
  "Api": {
    label: "Fastify API"
  }
  "Database": {
    label: "Продуктовая БД · SQLite или PostgreSQL"
  }
  "Attachments": {
    label: "Хранилище вложений"
  }
}
"AccessSdk": {
  label: "Шаблоны SDK в сборке продукта"
}
"Yourwiki": {
  label: "YourWiki"

  "ServerLinked": {
    label: "Метаданные для внешних продуктов"
  }
}
"Yourspace": {
  label: "YourSpace"

  "AppOidc": {
    label: "OIDC и делегированные токены"
  }
  "AppDirectory": {
    label: "Каталог, маскирование и импорт"
  }
}

"Colleague" -> "Yourtask"."Web": "Работает с задачами и пространствами"
"Yourdash" -> "Yourtask"."Web": "Переключатель сервиса: YourTask"
"Yourdash" -> "Yourtask"."Api": "Подписанные directory/work запросы"
"YourtaskPageMap" -> "Yourtask"."Database": "Использует продуктовые данные YourTask"
"YourtaskPageMap" -> "Yourtask"."Attachments": "Читает и сохраняет содержимое вложений по правам"
"Yourtask"."Web" -> "Yourtask"."Api": "[...]"
"Yourtask"."Api" -> "Yourtask"."Database": "[...]"
"Yourtask"."Api" -> "Yourtask"."Attachments": "Вложения через API"
"Yourtask"."Api" -> "AccessSdk": "Использует на /API"
"Yourtask"."Api" -> "Yourspace"."AppOidc": "[...]"
"Yourdash" -> "Yourspace"."AppOidc": "[...]"
"YourtaskPageMap" -> "Yourspace"."AppOidc": "Переход к YourSpace и обмен кода OIDC"
"Yourtask"."Api" -> "Yourspace"."AppDirectory": "Общий справочник и события"
"Yourdash" -> "Yourspace"."AppDirectory": "[...]"
"Yourtask"."Api" -> "Yourwiki"."ServerLinked": "Приватные метаданные от имени участника"
"Yourwiki"."ServerLinked" -> "Yourspace"."AppOidc": "Приватная introspection для токена YourTask"
`;case`yourtask_role_assignment`:return`direction: right

"YourtaskWeb": {
  label: "React SPA"

  "Roles": {
    label: "Люди и роли"
  }
}
"YourtaskApi": {
  label: "Fastify API"

  "Roles": {
    label: "Назначение ролей"
  }
  "Auth": {
    label: "OIDC, cookie-сессия и права"
  }
  "Checks": {
    label: "Эффективные права"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskWeb"."Roles" -> "YourtaskApi"."Roles": "GET и PUT /api/v1/access/roles"
"YourtaskApi"."Roles" -> "YourtaskApi"."Auth": "Кто меняет назначения"
"YourtaskApi"."Roles" -> "YourtaskApi"."Checks": "Кем и где можно управлять"
"YourtaskApi"."Roles" -> "YourtaskDatabase": "Атомарная запись изменений"
"YourtaskApi"."Checks" -> "YourtaskDatabase": "Политика пространства и действующие роли"
`;case`yourtask_lane_creation`:return`direction: right

"YourtaskWeb": {
  label: "React SPA"

  "Board": {
    label: "Страница доски"
  }
  "Lane": {
    label: "Создание в дорожке"
  }
  "Drawer": {
    label: "Карточка поверх доски"
  }
}
"YourtaskApi": {
  label: "Fastify API"

  "Boards": {
    label: "Загрузка доски и фильтр тикетов"
  }
  "Tickets": {
    label: "Тикеты, дерево, доски и TQL"
  }
  "Checks": {
    label: "Эффективные права"
  }
}

"YourtaskWeb"."Board" -> "YourtaskWeb"."Lane": "Место создания"
"YourtaskWeb"."Board" -> "YourtaskWeb"."Drawer": "Открытие карточки"
"YourtaskWeb"."Lane" -> "YourtaskApi"."Boards": "POST /api/v1/boards/:id/tickets"
"YourtaskWeb"."Drawer" -> "YourtaskApi"."Tickets": "Содержимое, статус, связи и комментарии"
"YourtaskApi"."Boards" -> "YourtaskApi"."Tickets": "TQL и full-доступ на карточки"
"YourtaskApi"."Boards" -> "YourtaskApi"."Checks": "Условия видимости и перемещения"
"YourtaskApi"."Tickets" -> "YourtaskApi"."Checks": "Доступ к карточке и отдельным действиям"
`;case`yourtask_access_upgrade`:return`direction: right

"YourtaskApi": {
  label: "Fastify API"

  "Roles": {
    label: "Назначение ролей"
  }
  "Bootstrap": {
    label: "Обновление данных при запуске"
  }
  "Checks": {
    label: "Эффективные права"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskApi"."Roles" -> "YourtaskApi"."Checks": "Кем и где можно управлять"
"YourtaskApi"."Bootstrap" -> "YourtaskDatabase": "Изменения схемы и отметки переноса"
"YourtaskApi"."Roles" -> "YourtaskDatabase": "Атомарная запись изменений"
"YourtaskApi"."Checks" -> "YourtaskDatabase": "Политика пространства и действующие роли"
`;case`yourtask_spaces`:return`direction: right

"YourtaskWeb": {
  label: "React SPA"

  "Board": {
    label: "Страница доски"
  }
  "Spaces": {
    label: "Страница пространств"
  }
  "Lane": {
    label: "Создание в дорожке"
  }
  "Drawer": {
    label: "Карточка поверх доски"
  }
  "Hooks": {
    label: "API hooks и обработка загрузки"
  }
  "Roles": {
    label: "Люди и роли"
  }
}
"YourtaskApi": {
  label: "Fastify API"

  "Spaces": {
    label: "Пространства и шаблоны"
  }
  "Auth": {
    label: "OIDC, cookie-сессия и права"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskWeb"."Board" -> "YourtaskWeb"."Lane": "Место создания"
"YourtaskWeb"."Board" -> "YourtaskWeb"."Drawer": "Открытие карточки"
"YourtaskWeb"."Board" -> "YourtaskWeb"."Hooks": "useMe и useBoard"
"YourtaskWeb"."Spaces" -> "YourtaskWeb"."Hooks": "useSpaces и mutation"
"YourtaskWeb"."Hooks" -> "YourtaskApi"."Spaces": "HTTP /api/v1/spaces"
"YourtaskApi"."Spaces" -> "YourtaskApi"."Auth": "Доступ к пространству и роль"
"YourtaskApi"."Spaces" -> "YourtaskDatabase": "Настройки пространства"
`;case`yourtask_board`:return`direction: right

"YourtaskWebBoard": {
  label: "Страница доски"
}
"YourtaskWebHooks": {
  label: "API hooks и обработка загрузки"
}
"YourtaskApiBoards": {
  label: "Загрузка доски и фильтр тикетов"
}
"YourtaskApiAuth": {
  label: "OIDC, cookie-сессия и права"
}
"YourtaskApiTickets": {
  label: "Тикеты, дерево, доски и TQL"
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskWebBoard" -> "YourtaskWebHooks": "useMe и useBoard"
"YourtaskWebHooks" -> "YourtaskApiBoards": "HTTP /api/v1/boards/:id"
"YourtaskApiBoards" -> "YourtaskApiAuth": "requireAuth и объектные права"
"YourtaskApiBoards" -> "YourtaskApiTickets": "TQL и full-доступ на карточки"
"YourtaskApiBoards" -> "YourtaskDatabase": "Настройки доски, WIP и prefs"
"YourtaskApiTickets" -> "YourtaskDatabase": "Тикеты, права и история"
`;case`yourwiki`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"Yourtask": {
  label: "YourTask"
}
"Yourdash": {
  label: "YourDash"
}
"Yourwiki": {
  label: "YourWiki"

  "Web": {
    label: "React web и редакторы"
  }
  "Server": {
    label: "Fastify API"
  }
  "Database": {
    label: "БД метаданных и ACL · SQLite или PostgreSQL"
  }
  "Blobs": {
    label: "Локальные blobs"
  }
}
"Google": {
  label: "Google Identity / Drive"
}
"OfficeEngine": {
  label: "Офисный движок"
}
"Rclone": {
  label: "rclone / файловый backend"
}
"AccessSdk": {
  label: "Шаблоны SDK в сборке продукта"
}
"Yourspace": {
  label: "YourSpace"

  "AppOidc": {
    label: "OIDC и делегированные токены"
  }
  "AppApiTokens": {
    label: "Внешний API-токен суперадмина"
  }
}

"Colleague" -> "Yourwiki"."Web": "Открывает документы"
"Yourtask" -> "Yourwiki"."Server": "Приватные метаданные от имени участника"
"Yourdash" -> "Yourwiki"."Web": "Переключатель сервиса: YourWiki"
"Yourwiki"."Web" -> "Yourwiki"."Server": "HTTP чтение и изменение документа"
"Yourwiki"."Server" -> "Yourwiki"."Database": "[...]"
"Yourwiki"."Server" -> "Yourwiki"."Blobs": "Контент по разрешениям"
"Yourwiki"."Server" -> "Google": "Drive API и права исходника"
"Yourwiki"."Server" -> "OfficeEngine": "Сессия редактирования"
"Yourwiki"."Server" -> "Rclone": "Обмен с файловым провайдером"
"Yourwiki"."Server" -> "AccessSdk": "Использует на /API"
"Yourtask" -> "Yourspace"."AppOidc": "[...]"
"Yourwiki"."Server" -> "Yourspace"."AppOidc": "[...]"
"Yourdash" -> "Yourspace"."AppOidc": "[...]"
"Yourwiki"."Server" -> "Yourspace"."AppApiTokens": "Проверка внешнего токена по операции"
`;case`yourwiki_document`:return`direction: right

"YourwikiWebApiClient": {
  label: "Клиент HTTP и session fence"
}
"YourwikiServerLinked": {
  label: "Метаданные для внешних продуктов"
}
"YourwikiServerAuth": {
  label: "Вход через YourSpace или внешний OIDC"
}
"YourwikiServerDocuments": {
  label: "Документы и проверка доступа"
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}
"YourwikiDatabase": {
  label: "БД метаданных и ACL · SQLite или PostgreSQL"
}
"YourwikiBlobs": {
  label: "Локальные blobs"
}

"YourwikiWebApiClient" -> "YourwikiServerDocuments": "HTTP чтение и изменение документа"
"YourwikiServerDocuments" -> "YourwikiDatabase": "Метаданные и ACL"
"YourwikiServerLinked" -> "YourwikiDatabase": "Identity mapping и ACL"
"YourwikiServerDocuments" -> "YourwikiBlobs": "Контент по разрешениям"
"YourwikiServerAuth" -> "YourspaceAppOidc": "OIDC, UserInfo и обновление"
"YourwikiServerLinked" -> "YourspaceAppOidc": "Приватная introspection для токена YourTask"
`;case`yourdash`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"
  }
  "Gateway": {
    label: "Fastify gateway"
  }
  "Preferences": {
    label: "Параметры вкладки и браузера"
  }
  "Sessions": {
    label: "Хранилище сессий установки"
  }
}
"AccessSdk": {
  label: "Шаблоны SDK в сборке продукта"
}
"Yourtask": {
  label: "YourTask"

  "ApiIntegration": {
    label: "Делегирование и продуктовые API"
  }
}
"Yourwiki": {
  label: "YourWiki"
}
"Yourspace": {
  label: "YourSpace"

  "AppOidc": {
    label: "OIDC и делегированные токены"
  }
  "AppDirectory": {
    label: "Каталог, маскирование и импорт"
  }
}

"Colleague" -> "Yourdash"."Frontend": "Смотрит каталог и аналитику"
"Yourdash"."Frontend" -> "Yourdash"."Gateway": "[...]"
"Yourdash"."Frontend" -> "Yourdash"."Preferences": "[...]"
"Yourdash"."Gateway" -> "Yourdash"."Frontend": "[...]"
"Yourdash"."Gateway" -> "Yourdash"."Sessions": "[...]"
"Yourdash"."Frontend" -> "Yourwiki": "Переключатель сервиса: YourWiki"
"Yourdash"."Gateway" -> "AccessSdk": "Использует на /API"
"Yourdash"."Gateway" -> "Yourspace"."AppOidc": "[...]"
"Yourwiki" -> "Yourspace"."AppOidc": "[...]"
"Yourdash"."Gateway" -> "Yourspace"."AppDirectory": "Данные каталога в разрешённой области"
"Yourdash"."Gateway" -> "Yourtask"."ApiIntegration": "Подписанные directory/work запросы"
"Yourtask"."ApiIntegration" -> "Yourwiki": "Приватные метаданные от имени участника"
"Yourtask"."ApiIntegration" -> "Yourspace"."AppOidc": "Обмен токена на audience yourwiki"
`;case`yourdash_profile`:return`direction: right

"YourdashFrontendProfile": {
  label: "Настройки профиля и сеансов"
}
"YourdashGateway": {
  label: "Fastify gateway"

  "Rendering": {
    label: "Выдача и адаптация HTML"
  }
  "Auth": {
    label: "OIDC и текущая сессия"
  }
}
"YourdashPreferences": {
  label: "Параметры вкладки и браузера"
}
"YourdashSessions": {
  label: "Хранилище сессий установки"
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}

"YourdashGateway"."Auth" -> "YourdashSessions": "Capability cookie и зашифрованный токен"
"YourdashFrontendProfile" -> "YourdashPreferences": "Настройки интерфейса и подсказок"
"YourdashGateway"."Auth" -> "YourspaceAppOidc": "OIDC, UserInfo и обновление"
"YourdashFrontendProfile" -> "YourdashGateway": "GET sessions и POST revoke с CSRF"
`;case`yourdash_directory`:return`direction: right

"YourdashGatewayAuth": {
  label: "OIDC и текущая сессия"
}
"YourdashGatewayDelegation": {
  label: "Подписанные запросы в YourTask"
}
"YourdashGatewayRendering": {
  label: "Выдача и адаптация HTML"
}
"YourdashFrontendDirectory": {
  label: "Живой справочник"
}
"YourdashSessions": {
  label: "Хранилище сессий установки"
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourtaskApiIntegration": {
  label: "Делегирование и продуктовые API"
}

"YourdashGatewayAuth" -> "YourdashSessions": "Capability cookie и зашифрованный токен"
"YourdashGatewayDelegation" -> "YourtaskApiIntegration": "Подписанные directory/work запросы"
`;case`integrated_identity_ui`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"IntegratedIdentity": {
  label: "Локальные аккаунты установки"

  "Login": {
    label: "Вход и вторая проверка"
  }
  "Registration": {
    label: "Регистрация по приглашению"
  }
  "Invitations": {
    label: "Локальные аккаунты · /identity/admin"
  }
  "Account": {
    label: "Аккаунт и безопасность"
  }
  "IdentityData": {
    label: "База аккаунтов установки"
  }
}

"Colleague" -> "IntegratedIdentity"."Login": "Войти в установленный продукт"
"Colleague" -> "IntegratedIdentity"."Registration": "Открыть ссылку-приглашение"
"IntegratedIdentity"."Login" -> "IntegratedIdentity"."Invitations": "Администратор провайдера"
"IntegratedIdentity"."Invitations" -> "IntegratedIdentity"."IdentityData": "Создать или отозвать приглашение"
"IntegratedIdentity"."Registration" -> "IntegratedIdentity"."Account": "Открыть свой аккаунт"
"IntegratedIdentity"."Registration" -> "IntegratedIdentity"."IdentityData": "Проверить приглашение и создать аккаунт"
`;case`wiki_sso_outage`:return`direction: right

"YourwikiWebApiClient": {
  label: "Клиент HTTP и session fence"
}
"YourwikiServer": {
  label: "Fastify API"
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}
"AccessSdkWarning": {
  label: "Проверка сеанса и плашка ошибки"
}
"Colleague": {
  label: "Участник команды"
}
"YourwikiWebDocument": {
  label: "Экран документа"
}

"YourwikiWebApiClient" -> "YourwikiServer": "GET /api/session/heartbeat"
"YourwikiServer" -> "YourspaceAppOidc": "Проверяет доступность провайдера"
"YourwikiServer" -> "YourwikiWebApiClient": "503 и время окончания сеанса"
"YourwikiWebApiClient" -> "AccessSdkWarning": "Показывает Banner ошибки и оставшееся время"
"Colleague" -> "YourwikiWebDocument": "До истечения срока может сохранить при доступной Wiki"
"AccessSdkWarning" -> "YourwikiWebDocument": "Срок истёк: останавливает запись, оставляет текст для копирования"
"Colleague" -> "YourwikiServer": "После перезагрузки требуется новый вход"
`;case`yourdash_pages_entry`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "Screens": {
      label: "Рабочие страницы YourDash"

      "Entry": {
        label: "Вход в маршруты YourDash"
      }
      "Nav": {
        label: "Портал и продуктовая навигация"
      }
      "Waiting": {
        label: "Ожидание интеграции YourTask"
      }
    }
    "DemoPages": {
      label: "Демо и автономный YourDash"

      "Shell": {
        label: "Переключение демо-экранов"
      }
    }
  }
  "Gateway": {
    label: "Fastify gateway"

    "PageAccess": {
      label: "Маршрут и допуск страницы"
    }
    "Auth": {
      label: "OIDC и текущая сессия"
    }
    "PageAuth": {
      label: "Переход на вход и callback"
    }
  }
}
"Yourspace": {
  label: "YourSpace"

  "AppOidc": {
    label: "OIDC и делегированные токены"
  }
}

"Colleague" -> "Yourdash"."Frontend"."Screens"."Entry": "Открывает / или один из шести адресов"
"Yourdash"."Frontend"."Screens"."Entry" -> "Yourdash"."Gateway"."PageAccess": "GET /gant или целевой маршрут после 303"
"Yourdash"."Gateway"."PageAccess" -> "Yourdash"."Gateway"."Auth": "Проверяет локальный сеанс и активный статус в YourSpace"
"Yourdash"."Gateway"."PageAccess" -> "Yourdash"."Gateway"."PageAuth": "Без сеанса: 303 с returnTo"
"Yourdash"."Gateway"."PageAuth" -> "Yourdash"."Frontend"."Screens"."Entry": "Callback: cookie и переход на проверенный returnTo"
"Yourdash"."Gateway"."Auth" -> "Yourspace"."AppOidc": "OIDC, UserInfo и обновление"
"Yourdash"."Gateway"."PageAuth" -> "Yourspace"."AppOidc": "OIDC Authorization Code + PKCE, обмен кода и UserInfo"
"Yourdash"."Gateway"."PageAccess" -> "Yourdash"."Frontend"."Screens"."Nav": "Portal HTML и атрибуты роли и интеграции"
"Yourdash"."Frontend"."Screens"."Nav" -> "Yourdash"."Frontend"."Screens"."Waiting": "Без work: показывает ожидание обычному зрителю"
"Yourdash"."Gateway"."PageAccess" -> "Yourdash"."Frontend"."DemoPages"."Shell": "superadmin без work: прежняя оболочка, только для workspacePaths"
`;case`yourdash_pages_demo_gantt`:return`direction: right

"YourdashFrontendDemoPagesShell": {
  label: "Переключение демо-экранов"
}
"YourdashFrontendDemoPagesGantt": {
  label: "Демо-Гант"
}
"YourdashFrontendDemoPagesFixtures": {
  label: "Встроенные данные и локальный ODS"
}
"YourdashFrontendDemoPagesOverlays": {
  label: "Демо-карточки и панели планирования"
}
"YourdashFrontendDemoPagesBrowserStore": {
  label: "Демо-состояние в браузере"
}

"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesGantt": "Гант: вкладка или /gant в защищённом демо"
"YourdashFrontendDemoPagesGantt" -> "YourdashFrontendDemoPagesFixtures": "Читает локальные задачи и выборки"
"YourdashFrontendDemoPagesGantt" -> "YourdashFrontendDemoPagesBrowserStore": "Сохраняет правки, снимки, настройки и позицию шкалы"
"YourdashFrontendDemoPagesGantt" -> "YourdashFrontendDemoPagesOverlays": "Открывает карточку, риск, историю, снимок или предпросмотр"
"YourdashFrontendDemoPagesOverlays" -> "YourdashFrontendDemoPagesBrowserStore": "Допустимые правки и локальная история"
`;case`yourdash_pages_demo_board`:return`direction: right

"YourdashFrontendDemoPagesShell": {
  label: "Переключение демо-экранов"
}
"YourdashFrontendDemoPagesBoard": {
  label: "Демо-доска"
}
"YourdashFrontendDemoPagesFixtures": {
  label: "Встроенные данные и локальный ODS"
}
"YourdashFrontendDemoPagesOverlays": {
  label: "Демо-карточки и панели планирования"
}

"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesBoard": "Доска: вкладка или /board в защищённом демо"
"YourdashFrontendDemoPagesBoard" -> "YourdashFrontendDemoPagesFixtures": "Читает ту же выборку демо-тикетов"
"YourdashFrontendDemoPagesBoard" -> "YourdashFrontendDemoPagesOverlays": "Открывает демо-карточку"
`;case`yourdash_pages_demo_transition`:return`direction: right

"YourdashFrontendDemoPagesShell": {
  label: "Переключение демо-экранов"
}
"YourdashFrontendDemoPagesTransition": {
  label: "Переход с таблицы · автономная вкладка"
}
"YourdashFrontendDemoPagesGantt": {
  label: "Демо-Гант"
}
"YourdashFrontendDemoPagesSourceSheet": {
  label: "Исходная Google-таблица"
}
"YourdashFrontendDemoPagesFixtures": {
  label: "Встроенные данные и локальный ODS"
}

"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesTransition": "Переход: только автономная вкладка"
"YourdashFrontendDemoPagesTransition" -> "YourdashFrontendDemoPagesFixtures": "Сравнивает локальный ODS с тикетами"
"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesGantt": "Гант: вкладка или /gant в защищённом демо"
"YourdashFrontendDemoPagesTransition" -> "YourdashFrontendDemoPagesGantt": "Открыть roadmap-2026 на Ганте"
"YourdashFrontendDemoPagesGantt" -> "YourdashFrontendDemoPagesFixtures": "Читает локальные задачи и выборки"
"YourdashFrontendDemoPagesTransition" -> "YourdashFrontendDemoPagesSourceSheet": "Ссылка в новой вкладке"
`;case`yourdash_pages_demo_overlays`:return`direction: right

"YourdashFrontendDemoPagesGantt": {
  label: "Демо-Гант"
}
"YourdashFrontendDemoPagesBoard": {
  label: "Демо-доска"
}
"YourdashFrontendDemoPagesHeatmap": {
  label: "Демо-карта активности"
}
"YourdashFrontendDemoPagesOverlays": {
  label: "Демо-карточки и панели планирования"
}
"YourdashFrontendDemoPagesBrowserStore": {
  label: "Демо-состояние в браузере"
}

"YourdashFrontendDemoPagesGantt" -> "YourdashFrontendDemoPagesOverlays": "Открывает карточку, риск, историю, снимок или предпросмотр"
"YourdashFrontendDemoPagesBoard" -> "YourdashFrontendDemoPagesOverlays": "Открывает демо-карточку"
"YourdashFrontendDemoPagesHeatmap" -> "YourdashFrontendDemoPagesOverlays": "Из детали клетки открывает видимый демо-тикет"
"YourdashFrontendDemoPagesGantt" -> "YourdashFrontendDemoPagesBrowserStore": "Сохраняет правки, снимки, настройки и позицию шкалы"
"YourdashFrontendDemoPagesOverlays" -> "YourdashFrontendDemoPagesBrowserStore": "Допустимые правки и локальная история"
`;case`yourdash_pages_demo_dashboard`:return`direction: right

"YourdashFrontendDemoPagesShell": {
  label: "Переключение демо-экранов"
}
"YourdashFrontendDemoPagesDashboard": {
  label: "Демо-дашборды"
}
"YourdashFrontendDemoPagesBrowserStore": {
  label: "Демо-состояние в браузере"
}
"YourdashFrontendDemoPagesFlow": {
  label: "Демо-метрики потока"
}
"YourdashFrontendDemoPagesFixtures": {
  label: "Встроенные данные и локальный ODS"
}

"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesDashboard": "Дашборды: вкладка или /dash в защищённом демо"
"YourdashFrontendDemoPagesDashboard" -> "YourdashFrontendDemoPagesFixtures": "Локальная выборка и показатели виджетов"
"YourdashFrontendDemoPagesDashboard" -> "YourdashFrontendDemoPagesBrowserStore": "Настройки виджетов, активный дашборд"
"YourdashFrontendDemoPagesDashboard" -> "YourdashFrontendDemoPagesFlow": "Показывает встроенный виджет метрик"
"YourdashFrontendDemoPagesFlow" -> "YourdashFrontendDemoPagesFixtures": "Синтетические события и настройки расчёта"
`;case`yourdash_pages_demo_flow`:return`direction: right

"YourdashFrontendDemoPagesDashboard": {
  label: "Демо-дашборды"
}
"YourdashFrontendDemoPagesFlow": {
  label: "Демо-метрики потока"
}
"YourdashFrontendDemoPagesFixtures": {
  label: "Встроенные данные и локальный ODS"
}

"YourdashFrontendDemoPagesDashboard" -> "YourdashFrontendDemoPagesFlow": "Показывает встроенный виджет метрик"
"YourdashFrontendDemoPagesDashboard" -> "YourdashFrontendDemoPagesFixtures": "Локальная выборка и показатели виджетов"
"YourdashFrontendDemoPagesFlow" -> "YourdashFrontendDemoPagesFixtures": "Синтетические события и настройки расчёта"
`;case`yourdash_pages_demo_activity`:return`direction: right

"YourdashFrontendDemoPagesShell": {
  label: "Переключение демо-экранов"
}
"YourdashFrontendDemoPagesHeatmap": {
  label: "Демо-карта активности"
}
"YourdashFrontendDemoPagesFixtures": {
  label: "Встроенные данные и локальный ODS"
}
"YourdashFrontendDemoPagesOverlays": {
  label: "Демо-карточки и панели планирования"
}

"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesHeatmap": "Активность: вкладка или /activity в защищённом демо"
"YourdashFrontendDemoPagesHeatmap" -> "YourdashFrontendDemoPagesFixtures": "Люди и модельная история"
"YourdashFrontendDemoPagesHeatmap" -> "YourdashFrontendDemoPagesOverlays": "Из детали клетки открывает видимый демо-тикет"
`;case`yourdash_pages_demo_directory`:return`direction: right

"YourdashFrontendDemoPagesShell": {
  label: "Переключение демо-экранов"
}
"YourdashFrontendDemoPagesDirectory": {
  label: "Автономный справочник"
}
"YourdashFrontendDemoPagesFixtures": {
  label: "Встроенные данные и локальный ODS"
}
"YourdashFrontendDemoPagesDirectoryTarget": {
  label: "Настроенная ссылка на профиль"
}

"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesDirectory": "Справочник: только автономная вкладка"
"YourdashFrontendDemoPagesDirectory" -> "YourdashFrontendDemoPagesFixtures": "Демонстрационные люди, задачи и отсутствия"
"YourdashFrontendDemoPagesDirectory" -> "YourdashFrontendDemoPagesDirectoryTarget": "Из строки открывает ссылку на профиль"
`;case`yourdash_pages_demo_onboarding`:return`direction: right

"YourdashFrontendDemoPagesShell": {
  label: "Переключение демо-экранов"
}
"YourdashFrontendDemoPagesHints": {
  label: "Подсказки и Как у нас"
}
"YourdashFrontendDemoPagesBrowserStore": {
  label: "Демо-состояние в браузере"
}

"YourdashFrontendDemoPagesShell" -> "YourdashFrontendDemoPagesHints": "Подсказки и процессные панели по текущему режиму"
"YourdashFrontendDemoPagesHints" -> "YourdashFrontendDemoPagesBrowserStore": "Локальные настройки, завершение шагов, процессные заметки"
`;case`yourdash_pages_demo_appearance`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "DemoPages": {
      label: "Демо и автономный YourDash"

      "Shell": {
        label: "Переключение демо-экранов"
      }
      "Appearance": {
        label: "Меню локального профиля и оформления"
      }
    }
    "Screens": {
      label: "Рабочие страницы YourDash"

      "Account": {
        label: "Профиль · /profile"
      }
    }
  }
  "Preferences": {
    label: "Параметры вкладки и браузера"
  }
}
"Yourspace": {
  label: "YourSpace"

  "AppAccounts": {
    label: "Сессии и аккаунты"
  }
}

"Yourdash"."Frontend"."DemoPages"."Shell" -> "Yourdash"."Frontend"."DemoPages"."Appearance": "Меню аватара"
"Yourdash"."Frontend"."DemoPages"."Appearance" -> "Yourdash"."Preferences": "Применяет настройки устройства и сохраняет локальный выбор"
"Yourdash"."Frontend"."DemoPages"."Appearance" -> "Yourdash"."Frontend"."Screens"."Account": "Из защищённого демо: Мой профиль → /profile"
"Yourdash"."Frontend"."Screens"."Account" -> "Yourdash"."Preferences": "Язык, тема, движение, подсказки"
"Yourdash"."Frontend"."DemoPages"."Appearance" -> "Yourspace"."AppAccounts": "Ссылка Аккаунт YourSpace"
`;case`ys_page_shell`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Shell": {
    label: "Общая навигация"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
  "Profile": {
    label: "Профиль человека"
  }
  "People": {
    label: "Справочник людей"
  }
  "Account": {
    label: "Настройки и аккаунт"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAppHtml": {
  label: "HTML, локализация и навигация"
}
"YourspaceAssets": {
  label: "Локальные CSS и JS"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Shell": "GET /"
"YourspaceAppPages"."Shell" -> "YourspaceAppAccounts": "GET / читает сессию; POST /logout прекращает текущий сеанс"
"YourspaceAppPages"."Shell" -> "YourspaceAppHtml": "page, productBar: локаль, подключённые продукты и меню"
"YourspaceAppPages"."Shell" -> "YourspaceAssets": "Локальные CSS и JS ведут тему, движение и взаимодействие"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."Login": "303 из / без сессии или после POST /logout"
"YourspaceAppPages"."Login" -> "YourspaceAppPages"."Shell": "303 на безопасный локальный return; по умолчанию /"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
"Colleague" -> "YourspaceAppPages"."Profile": "GET /people/:id"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."Profile": "303 из / с сессией; «Мой профиль» ведёт прямо к /people/:id"
"YourspaceAppPages"."Profile" -> "YourspaceAppAccounts": "Context.require; изменение Google, пароля и MFA по доступным действиям"
"YourspaceAppPages"."Profile" -> "YourspaceAppHtml": "profilePage + page; подключает локальный CSS SDK"
"Colleague" -> "YourspaceAppPages"."People": "GET /people"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."People": "Ссылка «Люди»"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."People": "Хлебная крошка «Люди»"
"YourspaceAppPages"."People" -> "YourspaceAppAccounts": "Context.require читает сессию"
"YourspaceAppPages"."People" -> "YourspaceAppPages"."Login": "Без сессии → /login с return"
"YourspaceAppPages"."People" -> "YourspaceAppPages"."Profile": "Щелчок по строке → /people/:id"
"Colleague" -> "YourspaceAppPages"."Account": "GET /account"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."Account": "Ссылка «Настройки и аккаунт»"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."Account": "Устройства в своём профиле → /account#sessions"
"YourspaceAppPages"."Account" -> "YourspaceAppAccounts": "POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery"
"YourspaceAppPages"."Account" -> "YourspaceAssets": "Тема и движение читаются и сохраняются локально"
"YourspaceAppPages"."Account" -> "YourspaceAppPages"."Login": "Выход со всех устройств или завершение текущего → 303 /login"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."Admin_unlinked": "Ссылка «Управление» для суперадмина"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppPages"."Profile": "Профиль человека или ответ формы выдачи ссылки"
`;case`ys_page_login`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Login": {
    label: "Вход"
  }
  "Forgot_password": {
    label: "Восстановление по почте"
  }
  "Second_factor": {
    label: "Вторая проверка и коды восстановления"
  }
  "Shell": {
    label: "Общая навигация"
  }
}
"Google": {
  label: "Google Identity / Drive"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
"YourspaceAppPages"."Login" -> "Google": "GET /google/start?purpose=login: при настройке; callback обменивает код"
"Colleague" -> "YourspaceAppPages"."Forgot_password": "GET /forgot-password"
"YourspaceAppPages"."Login" -> "YourspaceAppPages"."Forgot_password": "Ссылка «Забыли пароль?»"
"YourspaceAppPages"."Forgot_password" -> "YourspaceAppPages"."Login": "«Вернуться ко входу»"
"YourspaceAppPages"."Forgot_password" -> "YourspaceAppAccounts": "POST /forgot-password: Origin, requestEmailLink, лимит"
"Colleague" -> "YourspaceAppPages"."Second_factor": "GET /login/second-factor"
"YourspaceAppPages"."Login" -> "YourspaceAppPages"."Second_factor": "303, когда нужен отдельный код"
"YourspaceAppPages"."Second_factor" -> "YourspaceAppPages"."Login": "Истёкший challenge, исчерпаны попытки или «Войти заново»"
"YourspaceAppPages"."Second_factor" -> "YourspaceAppAccounts": "GET challengeState, POST verifySecondFactor: попытки, TOTP, recovery, создание сессии"
"Colleague" -> "YourspaceAppPages"."Shell": "GET /"
"YourspaceAppPages"."Login" -> "YourspaceAppPages"."Shell": "303 на безопасный локальный return; по умолчанию /"
"YourspaceAppPages"."Second_factor" -> "YourspaceAppPages"."Shell": "Успех без новых кодов → локальный return; по умолчанию /"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."Login": "303 из / без сессии или после POST /logout"
"YourspaceAppPages"."Shell" -> "YourspaceAppAccounts": "GET / читает сессию; POST /logout прекращает текущий сеанс"
`;case`ys_page_second_factor`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Second_factor": {
    label: "Вторая проверка и коды восстановления"
  }
  "Login": {
    label: "Вход"
  }
  "Recovery_codes": {
    label: "Коды восстановления после настройки"
  }
  "Shell": {
    label: "Общая навигация"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Second_factor": "GET /login/second-factor"
"YourspaceAppPages"."Second_factor" -> "YourspaceAppAccounts": "GET challengeState, POST verifySecondFactor: попытки, TOTP, recovery, создание сессии"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Second_factor" -> "YourspaceAppPages"."Login": "Истёкший challenge, исчерпаны попытки или «Войти заново»"
"YourspaceAppPages"."Login" -> "YourspaceAppPages"."Second_factor": "303, когда нужен отдельный код"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
"Colleague" -> "YourspaceAppPages"."Recovery_codes": "POST /login/second-factor"
"YourspaceAppPages"."Second_factor" -> "YourspaceAppPages"."Recovery_codes": "POST возвращает экран кодов при первичной настройке"
"YourspaceAppPages"."Recovery_codes" -> "YourspaceAppAccounts": "verifySecondFactor возвращает recoveryCodes; HTML-ответ содержит их один раз"
"Colleague" -> "YourspaceAppPages"."Shell": "GET /"
"YourspaceAppPages"."Second_factor" -> "YourspaceAppPages"."Shell": "Успех без новых кодов → локальный return; по умолчанию /"
"YourspaceAppPages"."Login" -> "YourspaceAppPages"."Shell": "303 на безопасный локальный return; по умолчанию /"
"YourspaceAppPages"."Recovery_codes" -> "YourspaceAppPages"."Shell": "«Я сохранил коды» → локальный return; по умолчанию /"
"YourspaceAppPages"."Shell" -> "YourspaceAppAccounts": "GET / читает сессию; POST /logout прекращает текущий сеанс"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."Login": "303 из / без сессии или после POST /logout"
`;case`ys_page_recovery_codes`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Recovery_codes": {
    label: "Коды восстановления после настройки"
  }
  "Shell": {
    label: "Общая навигация"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Recovery_codes": "POST /login/second-factor"
"YourspaceAppPages"."Recovery_codes" -> "YourspaceAppAccounts": "verifySecondFactor возвращает recoveryCodes; HTML-ответ содержит их один раз"
"Colleague" -> "YourspaceAppPages"."Shell": "GET /"
"YourspaceAppPages"."Recovery_codes" -> "YourspaceAppPages"."Shell": "«Я сохранил коды» → локальный return; по умолчанию /"
"YourspaceAppPages"."Shell" -> "YourspaceAppAccounts": "GET / читает сессию; POST /logout прекращает текущий сеанс"
`;case`ys_page_forgot_password`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Forgot_password": {
    label: "Восстановление по почте"
  }
  "Reset_password": {
    label: "Новый пароль по ссылке"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"Smtp": {
  label: "SMTP доставки писем"
}

"Colleague" -> "YourspaceAppPages"."Forgot_password": "GET /forgot-password"
"YourspaceAppPages"."Forgot_password" -> "YourspaceAppAccounts": "POST /forgot-password: Origin, requestEmailLink, лимит"
"YourspaceAppPages"."Forgot_password" -> "Smtp": "Письмо с одноразовой ссылкой, если доступно"
"YourspaceAppAccounts" -> "Smtp": "Опциональные письма"
"Colleague" -> "YourspaceAppPages"."Reset_password": "GET /reset-password"
"YourspaceAppPages"."Forgot_password" -> "YourspaceAppPages"."Reset_password": "Переход по ссылке из письма"
"YourspaceAppPages"."Reset_password" -> "YourspaceAppAccounts": "POST /reset-password: Origin, redeemLink, пароль, отзыв сессий"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Forgot_password" -> "YourspaceAppPages"."Login": "«Вернуться ко входу»"
"YourspaceAppPages"."Reset_password" -> "YourspaceAppPages"."Login": "После успеха — «Войти»; из формы — «Вернуться ко входу»"
"YourspaceAppPages"."Login" -> "YourspaceAppPages"."Forgot_password": "Ссылка «Забыли пароль?»"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
`;case`ys_page_reset_password`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Reset_password": {
    label: "Новый пароль по ссылке"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAssets": {
  label: "Локальные CSS и JS"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Reset_password": "GET /reset-password"
"YourspaceAppPages"."Reset_password" -> "YourspaceAssets": "reset.js переносит токен из URL fragment в форму и очищает адрес"
"YourspaceAppPages"."Reset_password" -> "YourspaceAppAccounts": "POST /reset-password: Origin, redeemLink, пароль, отзыв сессий"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Reset_password" -> "YourspaceAppPages"."Login": "После успеха — «Войти»; из формы — «Вернуться ко входу»"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
`;case`ys_page_invite`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Invite": {
    label: "Регистрация по приглашению"
  }
  "Account": {
    label: "Настройки и аккаунт"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Invite": "GET /invite/:token"
"YourspaceAppPages"."Invite" -> "YourspaceAppAccounts": "GET проверяет приглашение; POST проверяет Origin, создаёт аккаунт и сессию"
"Colleague" -> "YourspaceAppPages"."Account": "GET /account"
"YourspaceAppPages"."Invite" -> "YourspaceAppPages"."Account": "303 /account?welcome=1 после регистрации"
"YourspaceAppPages"."Account" -> "YourspaceAppAccounts": "POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Invite" -> "YourspaceAppPages"."Login": "Ссылка со страницы недействительного приглашения"
"YourspaceAppPages"."Account" -> "YourspaceAppPages"."Login": "Выход со всех устройств или завершение текущего → 303 /login"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
`;case`ys_page_people`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "People": {
    label: "Справочник людей"
  }
  "Profile": {
    label: "Профиль человека"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."People": "GET /people"
"YourspaceAppPages"."People" -> "YourspaceAppAccounts": "Context.require читает сессию"
"YourspaceAppPages"."People" -> "YourspaceAppDirectory": "Profiles.people и фильтры q/status в GET /people"
"Colleague" -> "YourspaceAppPages"."Profile": "GET /people/:id"
"YourspaceAppPages"."People" -> "YourspaceAppPages"."Profile": "Щелчок по строке → /people/:id"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."People": "Хлебная крошка «Люди»"
"YourspaceAppPages"."Profile" -> "YourspaceAppAccounts": "Context.require; изменение Google, пароля и MFA по доступным действиям"
"YourspaceAppPages"."Profile" -> "YourspaceAppDirectory": "Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."People" -> "YourspaceAppPages"."Login": "Без сессии → /login с return"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
`;case`ys_page_profile`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Profile": {
    label: "Профиль человека"
  }
  "People": {
    label: "Справочник людей"
  }
  "Edit_contacts": {
    label: "Контакты и работа — редактирование"
  }
  "Edit_participation": {
    label: "Участие — редактирование"
  }
  "Account": {
    label: "Настройки и аккаунт"
  }
}
"YourspaceAppTaskOrg": {
  label: "Клиент оргданных YourTask"
}
"YourtaskApiIntegration": {
  label: "Делегирование и продуктовые API"
}
"YourspaceAppHtml": {
  label: "HTML, локализация и навигация"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}

"Colleague" -> "YourspaceAppPages"."Profile": "GET /people/:id"
"YourspaceAppPages"."Profile" -> "YourspaceAppAccounts": "Context.require; изменение Google, пароля и MFA по доступным действиям"
"YourspaceAppPages"."Profile" -> "YourspaceAppDirectory": "Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания"
"YourspaceAppPages"."Profile" -> "YourspaceAppTaskOrg": "loadProfile запрашивает оргданные со связанными viewer и target"
"YourspaceAppPages"."Profile" -> "YourspaceAppHtml": "profilePage + page; подключает локальный CSS SDK"
"Colleague" -> "YourspaceAppPages"."People": "GET /people"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."People": "Хлебная крошка «Люди»"
"YourspaceAppPages"."People" -> "YourspaceAppPages"."Profile": "Щелчок по строке → /people/:id"
"YourspaceAppPages"."People" -> "YourspaceAppAccounts": "Context.require читает сессию"
"YourspaceAppPages"."People" -> "YourspaceAppDirectory": "Profiles.people и фильтры q/status в GET /people"
"Colleague" -> "YourspaceAppPages"."Edit_contacts": "GET /people/:id/edit?section=contacts"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."Edit_contacts": "«Изменить» при разрешённых контактах"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppPages"."Profile": "Отмена или успешный POST → /people/:id?saved=1"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppAccounts": "Context.require; POST требует Origin и CSRF"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppDirectory": "GET строит whitelist полей; POST /people/:id проверяет доступ и значения"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppHtml": "editForm показывает поля, ошибки и «Как у нас»"
"Colleague" -> "YourspaceAppPages"."Edit_participation": "GET /people/:id/edit?section=participation"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."Edit_participation": "«Изменить» при разрешённых полях участия"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppPages"."Profile": "Отмена или успешный POST → /people/:id?saved=1"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppAccounts": "Context.require; POST требует Origin и CSRF"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppDirectory": "GET строит whitelist полей; POST /people/:id проверяет доступ и значения"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppHtml": "editForm показывает поля, ошибки и «Как у нас»"
"Colleague" -> "YourspaceAppPages"."Account": "GET /account"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."Account": "Устройства в своём профиле → /account#sessions"
"YourspaceAppPages"."Account" -> "YourspaceAppAccounts": "POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery"
"YourspaceAppPages"."Account" -> "YourspaceAppDirectory": "GET /account/export читает собственные данные и отправляет JSON вложением"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"YourspaceAppDirectory" -> "YourspaceDatabase": "Профили и журнал просмотра"
"YourspaceAppTaskOrg" -> "YourtaskApiIntegration": "profile-org:read, viewer и target"
`;case`ys_page_edit_contacts`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Edit_contacts": {
    label: "Контакты и работа — редактирование"
  }
  "Profile": {
    label: "Профиль человека"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourspaceAppHtml": {
  label: "HTML, локализация и навигация"
}

"Colleague" -> "YourspaceAppPages"."Edit_contacts": "GET /people/:id/edit?section=contacts"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppAccounts": "Context.require; POST требует Origin и CSRF"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppDirectory": "GET строит whitelist полей; POST /people/:id проверяет доступ и значения"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppHtml": "editForm показывает поля, ошибки и «Как у нас»"
"Colleague" -> "YourspaceAppPages"."Profile": "GET /people/:id"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppPages"."Profile": "Отмена или успешный POST → /people/:id?saved=1"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."Edit_contacts": "«Изменить» при разрешённых контактах"
"YourspaceAppPages"."Profile" -> "YourspaceAppAccounts": "Context.require; изменение Google, пароля и MFA по доступным действиям"
"YourspaceAppPages"."Profile" -> "YourspaceAppDirectory": "Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания"
"YourspaceAppPages"."Profile" -> "YourspaceAppHtml": "profilePage + page; подключает локальный CSS SDK"
`;case`ys_page_edit_participation`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Edit_participation": {
    label: "Участие — редактирование"
  }
  "Profile": {
    label: "Профиль человека"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourspaceAppHtml": {
  label: "HTML, локализация и навигация"
}

"Colleague" -> "YourspaceAppPages"."Edit_participation": "GET /people/:id/edit?section=participation"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppAccounts": "Context.require; POST требует Origin и CSRF"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppDirectory": "GET строит whitelist полей; POST /people/:id проверяет доступ и значения"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppHtml": "editForm показывает поля, ошибки и «Как у нас»"
"Colleague" -> "YourspaceAppPages"."Profile": "GET /people/:id"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppPages"."Profile": "Отмена или успешный POST → /people/:id?saved=1"
"YourspaceAppPages"."Profile" -> "YourspaceAppPages"."Edit_participation": "«Изменить» при разрешённых полях участия"
"YourspaceAppPages"."Profile" -> "YourspaceAppAccounts": "Context.require; изменение Google, пароля и MFA по доступным действиям"
"YourspaceAppPages"."Profile" -> "YourspaceAppDirectory": "Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания"
"YourspaceAppPages"."Profile" -> "YourspaceAppHtml": "profilePage + page; подключает локальный CSS SDK"
`;case`ys_page_account`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Account": {
    label: "Настройки и аккаунт"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourspaceAssets": {
  label: "Локальные CSS и JS"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"Google": {
  label: "Google Identity / Drive"
}

"Colleague" -> "YourspaceAppPages"."Account": "GET /account"
"YourspaceAppPages"."Account" -> "YourspaceAppAccounts": "POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery"
"YourspaceAppPages"."Account" -> "YourspaceAppDirectory": "GET /account/export читает собственные данные и отправляет JSON вложением"
"YourspaceAppPages"."Account" -> "YourspaceAssets": "Тема и движение читаются и сохраняются локально"
"YourspaceAppPages"."Account" -> "Google": "/google/start?purpose=link и callback, если настроено"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Account" -> "YourspaceAppPages"."Login": "Выход со всех устройств или завершение текущего → 303 /login"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
"YourspaceAppPages"."Login" -> "Google": "GET /google/start?purpose=login: при настройке; callback обменивает код"
`;case`ys_page_admin_unlinked`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_unlinked": {
    label: "Google не привязан"
  }
  "Profile": {
    label: "Профиль человека"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}

"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceDatabase": "Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"Colleague" -> "YourspaceAppPages"."Profile": "GET /people/:id"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppPages"."Profile": "Профиль человека или ответ формы выдачи ссылки"
"YourspaceAppPages"."Profile" -> "YourspaceAppAccounts": "Context.require; изменение Google, пароля и MFA по доступным действиям"
`;case`ys_page_admin_invitations`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_invitations": {
    label: "Приглашения"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
  "Invite": {
    label: "Регистрация по приглашению"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}

"Colleague" -> "YourspaceAppPages"."Admin_invitations": "GET /admin?tab=invitations"
"YourspaceAppPages"."Admin_invitations" -> "YourspaceAppAccounts": "Context.require; проверка роли, а у POST также Origin и CSRF"
"YourspaceAppPages"."Admin_invitations" -> "YourspaceDatabase": "Чтение invitations и создателей; POST /admin/invitations и /admin/invitations/:id/revoke"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_invitations" -> "YourspaceAppPages"."Admin_unlinked": "Общие вкладки «Управление»"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceDatabase": "Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль"
"Colleague" -> "YourspaceAppPages"."Invite": "GET /invite/:token"
"YourspaceAppPages"."Admin_invitations" -> "YourspaceAppPages"."Invite": "Скопированная ссылка открывает регистрацию"
"YourspaceAppPages"."Invite" -> "YourspaceAppAccounts": "GET проверяет приглашение; POST проверяет Origin, создаёт аккаунт и сессию"
`;case`ys_page_admin_import`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_import": {
    label: "Импорт из таблиц"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
}
"YourspaceAppDirectory": {
  label: "Каталог, маскирование и импорт"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}

"Colleague" -> "YourspaceAppPages"."Admin_import": "GET /admin?tab=import"
"YourspaceAppPages"."Admin_import" -> "YourspaceAppAccounts": "Context.require; проверка роли, а у POST также Origin и CSRF"
"YourspaceAppPages"."Admin_import" -> "YourspaceAppDirectory": "import.js → POST /api/admin/people-import с CSRF; dry run либо применение"
"YourspaceAppPages"."Admin_import" -> "YourspaceDatabase": "Импорт участников и сверка статусов/дат; применённые изменения и аудит в SQLite"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"YourspaceAppDirectory" -> "YourspaceDatabase": "Профили и журнал просмотра"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_import" -> "YourspaceAppPages"."Admin_unlinked": "Общие вкладки «Управление»"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceDatabase": "Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль"
`;case`ys_page_admin_log`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_log": {
    label: "Журнал безопасности"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}

"Colleague" -> "YourspaceAppPages"."Admin_log": "GET /admin?tab=log"
"YourspaceAppPages"."Admin_log" -> "YourspaceAppAccounts": "Context.require; проверка роли, а у POST также Origin и CSRF"
"YourspaceAppPages"."Admin_log" -> "YourspaceDatabase": "readSecurityLog: до 100 записей; before — курсор следующей страницы"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_log" -> "YourspaceAppPages"."Admin_unlinked": "Общие вкладки «Управление»"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceDatabase": "Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль"
`;case`ys_page_admin_clients`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_clients": {
    label: "Подключённые продукты"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Admin_clients": "GET /admin?tab=clients"
"YourspaceAppPages"."Admin_clients" -> "YourspaceAppAccounts": "Context.require; проверка роли, а у POST также Origin и CSRF"
"YourspaceAppPages"."Admin_clients" -> "YourspaceAppOidc": "ctx.oidc.clients читает регистрации; показывается адрес discovery"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_clients" -> "YourspaceAppPages"."Admin_unlinked": "Общие вкладки «Управление»"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
`;case`ys_page_admin_keys`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_keys": {
    label: "Сервисные ключи"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}

"Colleague" -> "YourspaceAppPages"."Admin_keys": "GET /admin?tab=keys"
"YourspaceAppPages"."Admin_keys" -> "YourspaceAppAccounts": "Context.require; проверка роли, а у POST также Origin и CSRF"
"YourspaceAppPages"."Admin_keys" -> "YourspaceDatabase": "ServiceKeys.list/create/revoke; POST /admin/service-keys[/:id/revoke]"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_keys" -> "YourspaceAppPages"."Admin_unlinked": "Общие вкладки «Управление»"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceDatabase": "Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль"
`;case`ys_page_admin_external_tokens`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_external_tokens": {
    label: "Внешние API-токены"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
}
"YourspaceAppApiTokens": {
  label: "Внешний API-токен суперадмина"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Admin_external_tokens": "GET /admin?tab=external-tokens"
"YourspaceAppPages"."Admin_external_tokens" -> "YourspaceAppAccounts": "Context.require; проверка роли, а у POST также Origin и CSRF"
"YourspaceAppPages"."Admin_external_tokens" -> "YourspaceAppApiTokens": "POST /admin/external-tokens и /:id/revoke; срок, область и аудит"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_external_tokens" -> "YourspaceAppPages"."Admin_unlinked": "Общие вкладки «Управление»"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
`;case`ys_page_admin_how`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Admin_how": {
    label: "Как у нас"
  }
  "Admin_unlinked": {
    label: "Google не привязан"
  }
  "Edit_contacts": {
    label: "Контакты и работа — редактирование"
  }
  "Edit_participation": {
    label: "Участие — редактирование"
  }
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"YourspaceDatabase": {
  label: "БД аккаунтов и каталога"
}

"Colleague" -> "YourspaceAppPages"."Admin_how": "GET /admin?tab=how"
"YourspaceAppPages"."Admin_how" -> "YourspaceAppAccounts": "Context.require; проверка роли, а у POST также Origin и CSRF"
"YourspaceAppPages"."Admin_how" -> "YourspaceDatabase": "Learning.notes; POST /admin/how-we-work сохраняет RU/EN и URL правила"
"YourspaceAppAccounts" -> "YourspaceDatabase": "Пользователь, версия доступа и сессия"
"Colleague" -> "YourspaceAppPages"."Admin_unlinked": "GET /admin?tab=unlinked"
"YourspaceAppPages"."Admin_how" -> "YourspaceAppPages"."Admin_unlinked": "Общие вкладки «Управление»"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceAppAccounts": "[...]"
"YourspaceAppPages"."Admin_unlinked" -> "YourspaceDatabase": "Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль"
"Colleague" -> "YourspaceAppPages"."Edit_contacts": "GET /people/:id/edit?section=contacts"
"YourspaceAppPages"."Admin_how" -> "YourspaceAppPages"."Edit_contacts": "Правило видно рядом с полем"
"YourspaceAppPages"."Edit_contacts" -> "YourspaceAppAccounts": "Context.require; POST требует Origin и CSRF"
"Colleague" -> "YourspaceAppPages"."Edit_participation": "GET /people/:id/edit?section=participation"
"YourspaceAppPages"."Admin_how" -> "YourspaceAppPages"."Edit_participation": "Правило видно рядом с полем"
"YourspaceAppPages"."Edit_participation" -> "YourspaceAppAccounts": "Context.require; POST требует Origin и CSRF"
`;case`ys_page_oauth_authorize`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Oauth_authorize": {
    label: "Вход из подключённого продукта"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}
"Google": {
  label: "Google Identity / Drive"
}

"Colleague" -> "YourspaceAppPages"."Oauth_authorize": "GET /oauth/authorize"
"YourspaceAppPages"."Oauth_authorize" -> "YourspaceAppOidc": "parseAuthorize проверяет клиента, redirect URI и PKCE; issueCode создаёт одноразовый код"
"YourspaceAppPages"."Oauth_authorize" -> "YourspaceAppAccounts": "Проверяет вход, prompt и необходимость MFA"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Oauth_authorize" -> "YourspaceAppPages"."Login": "303 на повторный вход и возврат к authorize"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
"YourspaceAppPages"."Oauth_authorize" -> "Google": "Выбранный Google при настроенной интеграции"
"YourspaceAppPages"."Login" -> "Google": "GET /google/start?purpose=login: при настройке; callback обменивает код"
`;case`ys_page_oauth_logout`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Oauth_logout": {
    label: "Выход из подключённого продукта"
  }
  "Login": {
    label: "Вход"
  }
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}
"YourspaceAppAccounts": {
  label: "Сессии и аккаунты"
}

"Colleague" -> "YourspaceAppPages"."Oauth_logout": "GET /oauth/logout"
"YourspaceAppPages"."Oauth_logout" -> "YourspaceAppAccounts": "Отзывает текущую сессию и очищает cookie"
"YourspaceAppPages"."Oauth_logout" -> "YourspaceAppOidc": "Проверяет client_id и зарегистрированный post_logout_redirect_uri"
"Colleague" -> "YourspaceAppPages"."Login": "GET /login"
"YourspaceAppPages"."Oauth_logout" -> "YourspaceAppPages"."Login": "«Войти снова» с HTML-подтверждения"
"YourspaceAppPages"."Login" -> "YourspaceAppAccounts": "GET /login и POST /login: сессия или passwordSignIn, Origin и лимит"
`;case`ys_page_error`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourspaceAppPages": {
  label: "Пользовательские страницы"

  "Error": {
    label: "Ошибка или недоступная страница"
  }
  "Shell": {
    label: "Общая навигация"
  }
  "People": {
    label: "Справочник людей"
  }
  "Account": {
    label: "Настройки и аккаунт"
  }
}
"YourspaceAppHtml": {
  label: "HTML, локализация и навигация"
}

"Colleague" -> "YourspaceAppPages"."Error": "HTML-обработчики Fastify и страницы ошибок действий"
"YourspaceAppPages"."Error" -> "YourspaceAppHtml": "Статус HTTP и локализованное сообщение; 5xx включает ID запроса"
"Colleague" -> "YourspaceAppPages"."Shell": "GET /"
"YourspaceAppPages"."Error" -> "YourspaceAppPages"."Shell": "«На главную» → /"
"YourspaceAppPages"."Shell" -> "YourspaceAppHtml": "page, productBar: локаль, подключённые продукты и меню"
"Colleague" -> "YourspaceAppPages"."People": "GET /people"
"YourspaceAppPages"."Error" -> "YourspaceAppPages"."People": "Локальная ошибка профиля возвращает к людям"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."People": "Ссылка «Люди»"
"Colleague" -> "YourspaceAppPages"."Account": "GET /account"
"YourspaceAppPages"."Error" -> "YourspaceAppPages"."Account": "Ошибка завершения устройства может вернуть к /account#sessions"
"YourspaceAppPages"."Shell" -> "YourspaceAppPages"."Account": "Ссылка «Настройки и аккаунт»"
`;case`yourtask_pages`:return`direction: right

"YourtaskPageMapWebPage_router": {
  label: "Маршрутизация YourTask"
}
"YourtaskPageMapWebPage_group_work": {
  label: "Пространства, доски и тикеты"
}
"YourtaskPageMapWebPage_group_admin": {
  label: "Вход, аккаунт, доступ и эксплуатация"
}
"YourtaskPageMapWebPage_group_directory": {
  label: "Организационные справочники"
}
"YourtaskPageMapWebPage_group_setup": {
  label: "Конструктор и настройка процесса"
}

"YourtaskPageMapWebPage_router" -> "YourtaskPageMapWebPage_group_work": "Маршруты: Пространства, доски и тикеты"
"YourtaskPageMapWebPage_router" -> "YourtaskPageMapWebPage_group_admin": "Маршруты: Вход, аккаунт, доступ и эксплуатация"
"YourtaskPageMapWebPage_router" -> "YourtaskPageMapWebPage_group_directory": "Маршруты: Организационные справочники"
"YourtaskPageMapWebPage_router" -> "YourtaskPageMapWebPage_group_setup": "Маршруты: Конструктор и настройка процесса"
`;case`yourtask_pages_work`:return`direction: right

"YourtaskPageMapWebPage_group_work": {
  label: "Пространства, доски и тикеты"
}
"YourtaskPageMapWebPage_spaces_slug_tree_branch": {
  label: "Ветка тикета"
}
"YourtaskPageMapWebPage_boards_id_mine": {
  label: "Личная доска «Мои задачи»"
}
"YourtaskPageMapWebPage_link_document": {
  label: "Связать документ YourWiki с карточками"
}
"YourtaskPageMapWebPage_trash": {
  label: "Корзина"
}
"YourtaskPageMapWebPage_spaces": {
  label: "Пространства"
}
"YourtaskPageMapWebPage_spaces_slug": {
  label: "Обзор пространства"
}
"YourtaskPageMapWebPage_spaces_slug_boards": {
  label: "Доски пространства"
}
"YourtaskPageMapWebPage_spaces_slug_tickets": {
  label: "Тикеты пространства"
}
"YourtaskPageMapWebPage_boards": {
  label: "Доски"
}
"YourtaskPageMapWebPage_spaces_slug_milestones": {
  label: "Вехи пространства"
}
"YourtaskPageMapWebPage_boards_id": {
  label: "Доска"
}
"YourtaskPageMapWebPage_spaces_slug_links": {
  label: "Закреплённые ссылки"
}
"YourtaskPageMapWebPage_tickets_key_drawer": {
  label: "Карточка поверх доски"
}
"YourtaskPageMapWebPage_search": {
  label: "Поиск TQL"
}
"YourtaskPageMapWebPage_spaces_slug_settings": {
  label: "Настройки пространства"
}
"YourtaskPageMapWebPage_spaces_slug_tree": {
  label: "Дерево пространства"
}
"YourtaskPageMapWebPage_tickets_key": {
  label: "Карточка тикета"
}

"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces": "/"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug": "/spaces/:slug"
"YourtaskPageMapWebPage_spaces" -> "YourtaskPageMapWebPage_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWebPage_spaces_slug" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug_boards": "/spaces/:slug?tab=boards"
"YourtaskPageMapWebPage_spaces_slug" -> "YourtaskPageMapWebPage_spaces_slug_boards": "Доски"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_spaces_slug": "Обзор"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "/spaces/:slug?tab=tickets"
"YourtaskPageMapWebPage_spaces_slug" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_spaces_slug": "Обзор"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_spaces_slug_boards": "Доски"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "/spaces/:slug?tab=milestones"
"YourtaskPageMapWebPage_spaces_slug" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_spaces_slug": "Обзор"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_spaces_slug_boards": "Доски"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug_links": "/spaces/:slug?tab=links"
"YourtaskPageMapWebPage_spaces_slug" -> "YourtaskPageMapWebPage_spaces_slug_links": "Ссылки"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_spaces_slug_links": "Ссылки"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_spaces_slug_links": "Ссылки"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_spaces_slug_links": "Ссылки"
"YourtaskPageMapWebPage_spaces_slug_links" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_spaces_slug_links" -> "YourtaskPageMapWebPage_spaces_slug": "Обзор"
"YourtaskPageMapWebPage_spaces_slug_links" -> "YourtaskPageMapWebPage_spaces_slug_boards": "Доски"
"YourtaskPageMapWebPage_spaces_slug_links" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWebPage_spaces_slug_links" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug_settings": "/spaces/:slug?tab=settings"
"YourtaskPageMapWebPage_spaces_slug" -> "YourtaskPageMapWebPage_spaces_slug_settings": "Настройки"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_spaces_slug_settings": "Настройки"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_spaces_slug_settings": "Настройки"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_spaces_slug_settings": "Настройки"
"YourtaskPageMapWebPage_spaces_slug_links" -> "YourtaskPageMapWebPage_spaces_slug_settings": "Настройки"
"YourtaskPageMapWebPage_spaces_slug_settings" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_spaces_slug_settings" -> "YourtaskPageMapWebPage_spaces_slug": "Обзор"
"YourtaskPageMapWebPage_spaces_slug_settings" -> "YourtaskPageMapWebPage_spaces_slug_boards": "Доски"
"YourtaskPageMapWebPage_spaces_slug_settings" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWebPage_spaces_slug_settings" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWebPage_spaces_slug_settings" -> "YourtaskPageMapWebPage_spaces_slug_links": "Ссылки"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug_tree": "/spaces/:slug/tree"
"YourtaskPageMapWebPage_spaces_slug" -> "YourtaskPageMapWebPage_spaces_slug_tree": "Дерево"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_spaces_slug_tree": "Дерево"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_spaces_slug_tree": "Дерево"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_spaces_slug_tree": "Дерево"
"YourtaskPageMapWebPage_spaces_slug_links" -> "YourtaskPageMapWebPage_spaces_slug_tree": "Дерево"
"YourtaskPageMapWebPage_spaces_slug_settings" -> "YourtaskPageMapWebPage_spaces_slug_tree": "Дерево"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_spaces_slug": "Обзор"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_spaces_slug_boards": "Доски"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_spaces_slug_links": "Ссылки"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_spaces_slug_settings": "Настройки"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_spaces_slug_tree_branch": "/spaces/:slug/tree?root=:key"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_spaces": "Все пространства"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_spaces_slug": "Обзор"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_spaces_slug_boards": "Доски"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_spaces_slug_links": "Ссылки"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_spaces_slug_settings": "Настройки"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_boards": "/boards"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_boards": "Все доски"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_boards_id": "/boards/:id"
"YourtaskPageMapWebPage_spaces_slug_boards" -> "YourtaskPageMapWebPage_boards_id": "Открыть доску пространства"
"YourtaskPageMapWebPage_boards" -> "YourtaskPageMapWebPage_boards_id": "Открыть доску или результат создания"
"YourtaskPageMapWebPage_boards_id" -> "YourtaskPageMapWebPage_spaces_slug": "Пространство-владелец"
"YourtaskPageMapWebPage_boards_id" -> "YourtaskPageMapWebPage_boards": "Список досок"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_boards_id_mine": "/boards/:id"
"YourtaskPageMapWebPage_boards_id_mine" -> "YourtaskPageMapWebPage_boards": "Список досок"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_tickets_key": "/tickets/:key"
"YourtaskPageMapWebPage_spaces_slug_tickets" -> "YourtaskPageMapWebPage_tickets_key": "Открыть тикет или результат создания"
"YourtaskPageMapWebPage_spaces_slug_milestones" -> "YourtaskPageMapWebPage_tickets_key": "Открыть тикет вехи"
"YourtaskPageMapWebPage_spaces_slug_tree" -> "YourtaskPageMapWebPage_tickets_key": "Открыть узел"
"YourtaskPageMapWebPage_spaces_slug_tree_branch" -> "YourtaskPageMapWebPage_tickets_key": "Вернуться к корню или открыть узел"
"YourtaskPageMapWebPage_boards_id_mine" -> "YourtaskPageMapWebPage_tickets_key": "Открыть баг, фичу или карточку"
"YourtaskPageMapWebPage_tickets_key" -> "YourtaskPageMapWebPage_spaces_slug": "Вернуться к пространству"
"YourtaskPageMapWebPage_tickets_key" -> "YourtaskPageMapWebPage_spaces_slug_tree_branch": "Открыть ветку тикета"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_tickets_key_drawer": "/tickets/:key"
"YourtaskPageMapWebPage_boards_id" -> "YourtaskPageMapWebPage_tickets_key_drawer": "Открыть карточку поверх доски"
"YourtaskPageMapWebPage_tickets_key_drawer" -> "YourtaskPageMapWebPage_boards_id": "Закрыть и вернуться на доску"
"YourtaskPageMapWebPage_tickets_key_drawer" -> "YourtaskPageMapWebPage_tickets_key": "Развернуть на всю страницу"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_search": "/search"
"YourtaskPageMapWebPage_boards_id" -> "YourtaskPageMapWebPage_search": "Поиск и нагрузка участника"
"YourtaskPageMapWebPage_search" -> "YourtaskPageMapWebPage_tickets_key": "Открыть результат"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_link_document": "/link-document"
"YourtaskPageMapWebPage_link_document" -> "YourtaskPageMapWebPage_tickets_key": "Открыть связанную карточку"
"YourtaskPageMapWebPage_group_work" -> "YourtaskPageMapWebPage_trash": "/trash"
"YourtaskPageMapWebPage_trash" -> "YourtaskPageMapWebPage_spaces_slug_tickets": "Открыть тикеты пространства по следу родителя"
`;case`yourtask_pages_admin`:return`direction: right

"YourtaskPageMapWebPage_group_admin": {
  label: "Вход, аккаунт, доступ и эксплуатация"
}
"YourtaskPageMapWebPage_login": {
  label: "Вход"
}
"YourtaskPageMapWebPage_help": {
  label: "Справка"
}
"YourtaskPageMapWebPage_access_profiles_id": {
  label: "Карточка профиля прав"
}
"YourtaskPageMapWebPage_settings_notifications": {
  label: "Настройки уведомлений"
}
"YourtaskPageMapWebPage_settings_backup": {
  label: "Резервное копирование"
}
"YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id": {
  label: "Bot и подтверждение карточек"
}
"YourtaskPageMapWebPage_people": {
  label: "Люди"
}
"YourtaskPageMapWebPage_people_id_self": {
  label: "Свой профиль"
}
"YourtaskPageMapWebPage_access": {
  label: "Права, участники и роли"
}
"YourtaskPageMapWebPage_people_catalog_report": {
  label: "Сверка справочника"
}
"YourtaskPageMapWebPage_settings_sessions": {
  label: "Сеансы"
}
"YourtaskPageMapWebPage_integrations_ys_ai": {
  label: "Bot и подключение"
}
"YourtaskPageMapWebPage_people_id": {
  label: "Карточка участника"
}

"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_login": "/login"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_help": "/help"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_access": "/access"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_access_profiles_id": "/access/profiles/:id"
"YourtaskPageMapWebPage_access_profiles_id" -> "YourtaskPageMapWebPage_access": "Назад к профилям и выдачам"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_settings_notifications": "/settings/notifications"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_settings_sessions": "/settings/sessions"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_settings_backup": "/settings/backup"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_integrations_ys_ai": "/integrations/ys-ai"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id": "/integrations/ys-ai/ticket-plans/:id"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_people": "/people"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_people_catalog_report": "/people/catalog-report"
"YourtaskPageMapWebPage_people" -> "YourtaskPageMapWebPage_people_catalog_report": "Отчёт каталога для суперадмина"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_people_id": "/people/:id"
"YourtaskPageMapWebPage_people" -> "YourtaskPageMapWebPage_people_id": "Открыть участника"
"YourtaskPageMapWebPage_people_catalog_report" -> "YourtaskPageMapWebPage_people_id": "Открыть карточку участника из отчёта"
"YourtaskPageMapWebPage_people_id" -> "YourtaskPageMapWebPage_people": "Назад к каталогу"
"YourtaskPageMapWebPage_people_id" -> "YourtaskPageMapWebPage_people_catalog_report": "Открыть отчёт каталога при наличии права"
"YourtaskPageMapWebPage_group_admin" -> "YourtaskPageMapWebPage_people_id_self": "/people/:id"
"YourtaskPageMapWebPage_people_id_self" -> "YourtaskPageMapWebPage_settings_sessions": "Открыть сеансы"
"YourtaskPageMapWebPage_people_id_self" -> "YourtaskPageMapWebPage_integrations_ys_ai": "Управлять доступом бота"
`;case`yourtask_pages_directory`:return`direction: right

"YourtaskPageMapWebPage_group_directory": {
  label: "Организационные справочники"
}
"YourtaskPageMapWebPage_guilds": {
  label: "Колодцы"
}
"YourtaskPageMapWebPage_teams": {
  label: "Фичекоманды"
}
"YourtaskPageMapWebPage_dimensions": {
  label: "Измерения"
}
"YourtaskPageMapWebPage_guilds_id": {
  label: "Колодец"
}
"YourtaskPageMapWebPage_teams_id": {
  label: "Фичекоманда"
}
"YourtaskPageMapWebPage_dimensions_id": {
  label: "Карточка измерения"
}

"YourtaskPageMapWebPage_group_directory" -> "YourtaskPageMapWebPage_guilds": "/guilds"
"YourtaskPageMapWebPage_group_directory" -> "YourtaskPageMapWebPage_guilds_id": "/guilds/:id"
"YourtaskPageMapWebPage_guilds" -> "YourtaskPageMapWebPage_guilds_id": "Открыть карточку группы"
"YourtaskPageMapWebPage_guilds_id" -> "YourtaskPageMapWebPage_guilds": "К списку групп"
"YourtaskPageMapWebPage_group_directory" -> "YourtaskPageMapWebPage_teams": "/teams"
"YourtaskPageMapWebPage_group_directory" -> "YourtaskPageMapWebPage_teams_id": "/teams/:id"
"YourtaskPageMapWebPage_teams" -> "YourtaskPageMapWebPage_teams_id": "Открыть карточку группы"
"YourtaskPageMapWebPage_teams_id" -> "YourtaskPageMapWebPage_teams": "К списку групп"
"YourtaskPageMapWebPage_group_directory" -> "YourtaskPageMapWebPage_dimensions": "/dimensions"
"YourtaskPageMapWebPage_group_directory" -> "YourtaskPageMapWebPage_dimensions_id": "/dimensions/:id"
"YourtaskPageMapWebPage_dimensions" -> "YourtaskPageMapWebPage_dimensions_id": "Открыть измерение"
"YourtaskPageMapWebPage_dimensions_id" -> "YourtaskPageMapWebPage_dimensions": "К списку измерений"
`;case`yourtask_pages_setup`:return`direction: right

"YourtaskPageMapWebPage_group_setup": {
  label: "Конструктор и настройка процесса"
}
"YourtaskPageMapWebPage_process_hints": {
  label: "Как у нас"
}
"YourtaskPageMapWebPage_types": {
  label: "Типы тикетов"
}
"YourtaskPageMapWebPage_types_id_scheme_space": {
  label: "Схема статусов пространства"
}
"YourtaskPageMapWebPage_fields": {
  label: "Поля тикетов"
}
"YourtaskPageMapWebPage_estimates": {
  label: "Шкалы оценок"
}
"YourtaskPageMapWebPage_estimates_space": {
  label: "Конвертер оценок пространства"
}
"YourtaskPageMapWebPage_link_types": {
  label: "Типы связей"
}
"YourtaskPageMapWebPage_tags": {
  label: "Теги"
}
"YourtaskPageMapWebPage_attachment_settings": {
  label: "Ограничения вложений"
}
"YourtaskPageMapWebPage_types_id": {
  label: "Настройка типа"
}
"YourtaskPageMapWebPage_fields_id": {
  label: "Настройка поля"
}
"YourtaskPageMapWebPage_types_id_scheme": {
  label: "Схема статусов"
}
"YourtaskPageMapWebPage_templates_id": {
  label: "Шаблон тикета"
}

"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_process_hints": "/process-hints"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_types": "/types"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_types_id": "/types/:id"
"YourtaskPageMapWebPage_types" -> "YourtaskPageMapWebPage_types_id": "Открыть или создать тип"
"YourtaskPageMapWebPage_types_id" -> "YourtaskPageMapWebPage_types": "К списку типов"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_types_id_scheme": "/types/:id/scheme"
"YourtaskPageMapWebPage_types" -> "YourtaskPageMapWebPage_types_id_scheme": "Открыть схему статусов"
"YourtaskPageMapWebPage_types_id" -> "YourtaskPageMapWebPage_types_id_scheme": "Открыть схему статусов"
"YourtaskPageMapWebPage_types_id_scheme" -> "YourtaskPageMapWebPage_types_id": "Назад к типу тикета"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_types_id_scheme_space": "/types/:id/scheme?space=:spaceId"
"YourtaskPageMapWebPage_types_id_scheme_space" -> "YourtaskPageMapWebPage_types_id": "Назад к типу тикета"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_templates_id": "/templates/:id"
"YourtaskPageMapWebPage_types" -> "YourtaskPageMapWebPage_templates_id": "Открыть шаблон типа"
"YourtaskPageMapWebPage_types_id" -> "YourtaskPageMapWebPage_templates_id": "Открыть редактор шаблона"
"YourtaskPageMapWebPage_templates_id" -> "YourtaskPageMapWebPage_types_id": "Вернуться к типу"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_fields": "/fields"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_fields_id": "/fields/:id"
"YourtaskPageMapWebPage_fields" -> "YourtaskPageMapWebPage_fields_id": "Открыть свойства поля"
"YourtaskPageMapWebPage_fields_id" -> "YourtaskPageMapWebPage_fields": "К списку полей"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_estimates": "/estimates"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_estimates_space": "/estimates?space=:spaceId"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_link_types": "/link-types"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_tags": "/tags"
"YourtaskPageMapWebPage_group_setup" -> "YourtaskPageMapWebPage_attachment_settings": "/attachment-settings"
`;case`yourtask_page_spaces`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_1": {
    label: "Основной API"
  }
  "Page_spaces_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapApi"."Page_spaces_1": "GET /api/v1/spaces; POST /api/v1/spaces"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapApi"."Page_spaces_2": "GET /api/v1/space-templates; POST /api/v1/space-templates/:id/instantiate"
"YourtaskPageMapApi"."Page_spaces_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
`;case`yourtask_page_spaces_slug`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces_slug_tree": {
    label: "Дерево пространства"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
  "Page_spaces": {
    label: "Пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapApi"."Page_spaces_slug_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapApi"."Page_spaces_slug_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
`;case`yourtask_page_spaces_slug_boards`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_boards": {
    label: "Доски"
  }
  "Page_boards_id": {
    label: "Доска"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces_slug_tree": {
    label: "Дерево пространства"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_boards_1": {
    label: "Основной API"
  }
  "Page_spaces_slug_boards_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapApi"."Page_spaces_slug_boards_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapApi"."Page_spaces_slug_boards_2": "GET /api/v1/boards"
"YourtaskPageMapApi"."Page_spaces_slug_boards_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_boards_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_boards": "Все доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_boards_id": "Открыть доску пространства"
"YourtaskPageMapWeb"."Page_boards" -> "YourtaskPageMapWeb"."Page_boards_id": "Открыть доску или результат создания"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Пространство-владелец"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_boards": "Список досок"
`;case`yourtask_page_spaces_slug_tickets`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces_slug_tree": {
    label: "Дерево пространства"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_tickets_1": {
    label: "Основной API"
  }
  "Page_spaces_slug_tickets_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapApi"."Page_spaces_slug_tickets_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapApi"."Page_spaces_slug_tickets_2": "GET /api/v1/tickets?spaceId=:id; POST /api/v1/tickets; POST /api/v1/tickets/bulk"
"YourtaskPageMapApi"."Page_spaces_slug_tickets_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_tickets_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет или результат создания"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть узел"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет вехи"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Вернуться к пространству"
`;case`yourtask_page_spaces_slug_milestones`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces_slug_tree": {
    label: "Дерево пространства"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_milestones_1": {
    label: "Основной API"
  }
  "Page_spaces_slug_milestones_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapApi"."Page_spaces_slug_milestones_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapApi"."Page_spaces_slug_milestones_2": "GET /api/v1/spaces/:id/milestones; DELETE /api/v1/spaces/:id/milestones/:ticketKey"
"YourtaskPageMapApi"."Page_spaces_slug_milestones_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_milestones_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет или результат создания"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть узел"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Вернуться к пространству"
`;case`yourtask_page_spaces_slug_links`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces_slug_tree": {
    label: "Дерево пространства"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_links_1": {
    label: "Основной API"
  }
  "Page_spaces_slug_links_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapApi"."Page_spaces_slug_links_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapApi"."Page_spaces_slug_links_2": "GET /api/v1/spaces/:id/pinned-links; POST /api/v1/spaces/:id/pinned-links; DELETE /api/v1/pinned-links/:id"
"YourtaskPageMapApi"."Page_spaces_slug_links_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_links_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
`;case`yourtask_page_spaces_slug_settings`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_types_id_scheme_space": {
    label: "Схема статусов пространства"
  }
  "Page_estimates_space": {
    label: "Конвертер оценок пространства"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces_slug_tree": {
    label: "Дерево пространства"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_settings_1": {
    label: "Основной API"
  }
  "Page_spaces_slug_settings_2": {
    label: "Дополнительный API"
  }
  "Page_spaces_slug_settings_3": {
    label: "Связанный API"
  }
  "Page_spaces_slug_settings_4": {
    label: "API 4"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapApi"."Page_spaces_slug_settings_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapApi"."Page_spaces_slug_settings_2": "PATCH /api/v1/spaces/:id"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapApi"."Page_spaces_slug_settings_3": "GET /api/v1/spaces/:id/export"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapApi"."Page_spaces_slug_settings_4": "GET /api/v1/space-templates; POST /api/v1/spaces/:id/templates; PATCH /api/v1/space-templates/:id; DELETE /api/v1/space-templates/:id"
"YourtaskPageMapApi"."Page_spaces_slug_settings_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_settings_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_settings_3" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_settings_4" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id_scheme_space": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_types_id_scheme_space": "Схема типа в пространстве"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_estimates_space": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_estimates_space": "Конвертер оценок пространства"
`;case`yourtask_page_spaces_slug_tree`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug_tree": {
    label: "Дерево пространства"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_tree_1": {
    label: "Основной API"
  }
  "Page_spaces_slug_tree_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapApi"."Page_spaces_slug_tree_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapApi"."Page_spaces_slug_tree_2": "GET /api/v1/tree?spaceId=:id; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap"
"YourtaskPageMapApi"."Page_spaces_slug_tree_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_tree_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree": "Дерево"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть узел"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет или результат создания"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет вехи"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Вернуться к пространству"
`;case`yourtask_page_spaces_slug_tree_branch`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_spaces_slug_tree_branch": {
    label: "Ветка тикета"
  }
  "Page_spaces": {
    label: "Пространства"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_spaces_slug_boards": {
    label: "Доски пространства"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
  "Page_spaces_slug_milestones": {
    label: "Вехи пространства"
  }
  "Page_spaces_slug_links": {
    label: "Закреплённые ссылки"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
  "Page_spaces_slug_settings": {
    label: "Настройки пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_spaces_slug_tree_branch_1": {
    label: "Основной API"
  }
  "Page_spaces_slug_tree_branch_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree_branch": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapApi"."Page_spaces_slug_tree_branch_1": "GET /api/v1/spaces/:slug"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapApi"."Page_spaces_slug_tree_branch_2": "GET /api/v1/tree?rootKey=:key; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap"
"YourtaskPageMapApi"."Page_spaces_slug_tree_branch_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_spaces_slug_tree_branch_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открыть карточку или созданное пространство"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_boards" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_links" -> "YourtaskPageMapWeb"."Page_spaces_slug_settings": "Настройки"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces": "Все пространства"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_boards": "Доски"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Тикеты"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_milestones": "Вехи"
"YourtaskPageMapWeb"."Page_spaces_slug_settings" -> "YourtaskPageMapWeb"."Page_spaces_slug_links": "Ссылки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_tickets_key": "Вернуться к корню или открыть узел"
"YourtaskPageMapWeb"."Page_spaces_slug_tickets" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет или результат создания"
"YourtaskPageMapWeb"."Page_spaces_slug_milestones" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть тикет вехи"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree_branch": "Открыть ветку тикета"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Вернуться к пространству"
`;case`yourtask_page_boards`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_boards": {
    label: "Доски"
  }
  "Page_boards_id": {
    label: "Доска"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_boards_1": {
    label: "Основной API"
  }
  "Page_boards_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards" -> "YourtaskPageMapApi"."Page_boards_1": "GET /api/v1/boards; POST /api/v1/boards"
"YourtaskPageMapWeb"."Page_boards" -> "YourtaskPageMapApi"."Page_boards_2": "GET /api/v1/board-templates; POST /api/v1/board-templates/:id/instantiate"
"YourtaskPageMapApi"."Page_boards_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_boards_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards" -> "YourtaskPageMapWeb"."Page_boards_id": "Открыть доску или результат создания"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_boards": "Список досок"
`;case`yourtask_page_boards_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_boards_id": {
    label: "Доска"
  }
  "Page_boards": {
    label: "Доски"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
  "Page_search": {
    label: "Поиск TQL"
  }
  "Page_tickets_key_drawer": {
    label: "Карточка поверх доски"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_boards_id_1": {
    label: "Основной API"
  }
  "Page_boards_id_2": {
    label: "Дополнительный API"
  }
  "Page_boards_id_3": {
    label: "Связанный API"
  }
  "Page_boards_id_4": {
    label: "API 4"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapApi"."Page_boards_id_1": "GET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapApi"."Page_boards_id_2": "PATCH /api/v1/boards/:id; PUT /api/v1/boards/:id/zones; POST /api/v1/boards/:id/tickets"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapApi"."Page_boards_id_3": "GET /api/v1/events"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapApi"."Page_boards_id_4": "POST /api/v1/boards/:id/order"
"YourtaskPageMapApi"."Page_boards_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_boards_id_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_boards_id_4" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_boards": "Список досок"
"YourtaskPageMapWeb"."Page_boards" -> "YourtaskPageMapWeb"."Page_boards_id": "Открыть доску или результат создания"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Пространство-владелец"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_search": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_search": "Поиск и нагрузка участника"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key_drawer": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_tickets_key_drawer": "Открыть карточку поверх доски"
"YourtaskPageMapWeb"."Page_tickets_key_drawer" -> "YourtaskPageMapWeb"."Page_boards_id": "Закрыть и вернуться на доску"
`;case`yourtask_page_boards_id_mine`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_boards_id_mine": {
    label: "Личная доска «Мои задачи»"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
  "Page_boards": {
    label: "Доски"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_boards_id_mine_1": {
    label: "Основной API"
  }
  "Page_boards_id_mine_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards_id_mine": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id_mine" -> "YourtaskPageMapApi"."Page_boards_id_mine_1": "GET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move"
"YourtaskPageMapWeb"."Page_boards_id_mine" -> "YourtaskPageMapApi"."Page_boards_id_mine_2": "GET /api/v1/rework/mine"
"YourtaskPageMapApi"."Page_boards_id_mine_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_boards_id_mine_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id_mine" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть баг, фичу или карточку"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_boards_id_mine" -> "YourtaskPageMapWeb"."Page_boards": "Список досок"
`;case`yourtask_page_tickets_key`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
  "Page_spaces_slug_tree_branch": {
    label: "Ветка тикета"
  }
  "Page_spaces_slug": {
    label: "Обзор пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_tickets_key_1": {
    label: "Основной API"
  }
  "Page_tickets_key_2": {
    label: "Дополнительный API"
  }
  "Page_tickets_key_3": {
    label: "Связанный API"
  }
  "Page_tickets_key_4": {
    label: "API 4"
  }
  "Page_tickets_key_5": {
    label: "API 5"
  }
}
"YourtaskAttachments": {
  label: "Хранилище вложений"
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapApi"."Page_tickets_key_1": "GET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapApi"."Page_tickets_key_2": "GET /api/v1/tickets/:key/history; GET/POST /api/v1/tickets/:key/comments"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapApi"."Page_tickets_key_3": "GET/POST /api/v1/tickets/:key/links; GET/POST /api/v1/tickets/:key/web-links"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapApi"."Page_tickets_key_4": "GET /api/v1/tickets/:key/attachments; POST /api/v1/tickets/:key/uploads; GET/DELETE /api/v1/attachments/:id"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapApi"."Page_tickets_key_5": "GET /api/v1/tickets/:key/rework; POST /api/v1/tickets/:key/test-bugs"
"YourtaskPageMapApi"."Page_tickets_key_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_tickets_key_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_tickets_key_3" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_tickets_key_4" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_tickets_key_5" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Вернуться к пространству"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree_branch": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_tickets_key" -> "YourtaskPageMapWeb"."Page_spaces_slug_tree_branch": "Открыть ветку тикета"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_tickets_key": "Вернуться к корню или открыть узел"
"YourtaskPageMapWeb"."Page_spaces_slug_tree_branch" -> "YourtaskPageMapWeb"."Page_spaces_slug": "Обзор"
"YourtaskPageMapApi"."Page_tickets_key_4" -> "YourtaskAttachments": "Читает и сохраняет содержимое вложений по правам"
`;case`yourtask_page_tickets_key_drawer`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_tickets_key_drawer": {
    label: "Карточка поверх доски"
  }
  "Page_boards_id": {
    label: "Доска"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_tickets_key_drawer_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key_drawer": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_tickets_key_drawer" -> "YourtaskPageMapApi"."Page_tickets_key_drawer_1": "GET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility"
"YourtaskPageMapApi"."Page_tickets_key_drawer_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_boards_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_tickets_key_drawer" -> "YourtaskPageMapWeb"."Page_boards_id": "Закрыть и вернуться на доску"
"YourtaskPageMapWeb"."Page_boards_id" -> "YourtaskPageMapWeb"."Page_tickets_key_drawer": "Открыть карточку поверх доски"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_tickets_key_drawer" -> "YourtaskPageMapWeb"."Page_tickets_key": "Развернуть на всю страницу"
`;case`yourtask_page_search`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_search": {
    label: "Поиск TQL"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_search_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_search": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_search" -> "YourtaskPageMapApi"."Page_search_1": "GET /api/v1/search; GET /api/v1/search/vocabulary; GET /api/v1/filters; POST /api/v1/filters; DELETE /api/v1/filters/:id"
"YourtaskPageMapApi"."Page_search_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_search" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть результат"
`;case`yourtask_page_link_document`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_link_document": {
    label: "Связать документ YourWiki с карточками"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_link_document_1": {
    label: "Основной API"
  }
  "Page_link_document_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_link_document": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_link_document" -> "YourtaskPageMapApi"."Page_link_document_1": "GET /api/v1/wiki-link-targets"
"YourtaskPageMapWeb"."Page_link_document" -> "YourtaskPageMapApi"."Page_link_document_2": "POST /api/v1/wiki-link-targets"
"YourtaskPageMapApi"."Page_link_document_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_link_document_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_link_document" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть связанную карточку"
`;case`yourtask_page_trash`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_trash": {
    label: "Корзина"
  }
  "Page_spaces_slug_tickets": {
    label: "Тикеты пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_trash_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_trash": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_trash" -> "YourtaskPageMapApi"."Page_trash_1": "GET /api/v1/trash; POST /api/v1/trash/restore; POST /api/v1/trash/purge; POST /api/v1/traces/relink; GET /api/v1/trash-settings; PUT /api/v1/trash-settings"
"YourtaskPageMapApi"."Page_trash_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_trash" -> "YourtaskPageMapWeb"."Page_spaces_slug_tickets": "Открыть тикеты пространства по следу родителя"
`;case`yourtask_page_login`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_login": {
    label: "Вход"
  }
  "Page_spaces": {
    label: "Пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_login_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_login": "Показывает посетителю без сессии"
"YourtaskPageMapWeb"."Page_login" -> "YourtaskPageMapApi"."Page_login_1": "GET /api/v1/auth/config; GET /api/v1/auth/login; GET /api/v1/auth/callback"
"YourtaskPageMapApi"."Page_login_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_spaces": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_login" -> "YourtaskPageMapWeb"."Page_spaces": "Продолжить на главную при действующей сессии"
"YourtaskPageMapApi"."Page_login_1" -> "YourspaceAppOidc": "Переход к YourSpace и обмен кода OIDC"
`;case`yourtask_page_help`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_help": {
    label: "Справка"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_help": "Открывает компонент после проверки сессии"
`;case`yourtask_page_access`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_access": {
    label: "Права, участники и роли"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_access_1": {
    label: "Основной API"
  }
  "Page_access_2": {
    label: "Дополнительный API"
  }
  "Page_access_3": {
    label: "Связанный API"
  }
  "Page_access_4": {
    label: "API 4"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_access": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_access" -> "YourtaskPageMapApi"."Page_access_1": "GET /api/v1/access/roles, GET /api/v1/access/roles/eligible, PUT /api/v1/access/roles"
"YourtaskPageMapWeb"."Page_access" -> "YourtaskPageMapApi"."Page_access_2": "POST /api/v1/access/roles/profiles, PATCH и DELETE /api/v1/access/roles/profiles/:id"
"YourtaskPageMapWeb"."Page_access" -> "YourtaskPageMapApi"."Page_access_3": "PUT /api/v1/access/roles/pm-claim, PUT /api/v1/access/roles/policy, PUT /api/v1/access/roles/administrator"
"YourtaskPageMapWeb"."Page_access" -> "YourtaskPageMapApi"."Page_access_4": "GET /api/v1/access/log, GET и POST /api/v1/access/grants, DELETE /api/v1/access/grants/:id"
"YourtaskPageMapApi"."Page_access_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_access_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_access_3" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_access_4" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_access_profiles_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_access_profiles_id": {
    label: "Карточка профиля прав"
  }
  "Page_access": {
    label: "Права, участники и роли"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_access_profiles_id_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_access_profiles_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_access_profiles_id" -> "YourtaskPageMapApi"."Page_access_profiles_id_1": "GET /api/v1/access/profiles; PATCH/DELETE /api/v1/access/profiles/:id"
"YourtaskPageMapApi"."Page_access_profiles_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_access": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_access_profiles_id" -> "YourtaskPageMapWeb"."Page_access": "Назад к профилям и выдачам"
`;case`yourtask_page_settings_notifications`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_settings_notifications": {
    label: "Настройки уведомлений"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_settings_notifications_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_settings_notifications": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_settings_notifications" -> "YourtaskPageMapApi"."Page_settings_notifications_1": "GET/PUT /api/v1/me/notification-settings"
"YourtaskPageMapApi"."Page_settings_notifications_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_settings_sessions`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_settings_sessions": {
    label: "Сеансы"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_settings_sessions_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_settings_sessions": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_settings_sessions" -> "YourtaskPageMapApi"."Page_settings_sessions_1": "GET /api/v1/me/sessions; DELETE /api/v1/me/sessions/:sessionId; POST /api/v1/me/sessions/revoke-all; POST /api/v1/me/sessions/revoke-others"
"YourtaskPageMapApi"."Page_settings_sessions_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_settings_backup`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_settings_backup": {
    label: "Резервное копирование"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_settings_backup_1": {
    label: "Основной API"
  }
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_settings_backup": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_settings_backup" -> "YourtaskPageMapApi"."Page_settings_backup_1": "GET/PATCH /api/v1/admin/backup; POST /api/v1/admin/backup/run"
`;case`yourtask_page_integrations_ys_ai`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_integrations_ys_ai": {
    label: "Bot и подключение"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_integrations_ys_ai_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_integrations_ys_ai": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_integrations_ys_ai" -> "YourtaskPageMapApi"."Page_integrations_ys_ai_1": "POST/DELETE /api/v1/me/bot-ticket-credentials"
"YourtaskPageMapApi"."Page_integrations_ys_ai_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_integrations_ys_ai_ticket_plans_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_integrations_ys_ai_ticket_plans_id": {
    label: "Bot и подтверждение карточек"
  }
  "Page_tickets_key": {
    label: "Карточка тикета"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_integrations_ys_ai_ticket_plans_id_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_integrations_ys_ai_ticket_plans_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_integrations_ys_ai_ticket_plans_id" -> "YourtaskPageMapApi"."Page_integrations_ys_ai_ticket_plans_id_1": "GET /api/v1/me/bot-ticket-plans/:id; POST /api/v1/me/bot-ticket-plans/:id/confirm"
"YourtaskPageMapApi"."Page_integrations_ys_ai_ticket_plans_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_integrations_ys_ai_ticket_plans_id" -> "YourtaskPageMapWeb"."Page_tickets_key": "Открыть исходный тикет"
`;case`yourtask_page_people`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_people": {
    label: "Люди"
  }
  "Page_people_id": {
    label: "Карточка участника"
  }
  "Page_people_catalog_report": {
    label: "Сверка справочника"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_people_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people" -> "YourtaskPageMapApi"."Page_people_1": "GET /api/v1/people"
"YourtaskPageMapApi"."Page_people_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people" -> "YourtaskPageMapWeb"."Page_people_id": "Открыть участника"
"YourtaskPageMapWeb"."Page_people_id" -> "YourtaskPageMapWeb"."Page_people": "Назад к каталогу"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Отчёт каталога для суперадмина"
"YourtaskPageMapWeb"."Page_people_id" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Открыть отчёт каталога при наличии права"
"YourtaskPageMapWeb"."Page_people_catalog_report" -> "YourtaskPageMapWeb"."Page_people_id": "Открыть карточку участника из отчёта"
`;case`yourtask_page_people_catalog_report`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_people_catalog_report": {
    label: "Сверка справочника"
  }
  "Page_people_id": {
    label: "Карточка участника"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_people_catalog_report_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_catalog_report" -> "YourtaskPageMapApi"."Page_people_catalog_report_1": "GET /api/v1/catalog/report; POST /api/v1/catalog/sync; POST /api/v1/catalog/report/:userId/resolve"
"YourtaskPageMapApi"."Page_people_catalog_report_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_catalog_report" -> "YourtaskPageMapWeb"."Page_people_id": "Открыть карточку участника из отчёта"
"YourtaskPageMapWeb"."Page_people_id" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Открыть отчёт каталога при наличии права"
`;case`yourtask_page_people_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_people_id": {
    label: "Карточка участника"
  }
  "Page_people": {
    label: "Люди"
  }
  "Page_people_catalog_report": {
    label: "Сверка справочника"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_people_id_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_id" -> "YourtaskPageMapApi"."Page_people_id_1": "GET/PATCH /api/v1/people/:id"
"YourtaskPageMapApi"."Page_people_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_id" -> "YourtaskPageMapWeb"."Page_people": "Назад к каталогу"
"YourtaskPageMapWeb"."Page_people" -> "YourtaskPageMapWeb"."Page_people_id": "Открыть участника"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_id" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Открыть отчёт каталога при наличии права"
"YourtaskPageMapWeb"."Page_people" -> "YourtaskPageMapWeb"."Page_people_catalog_report": "Отчёт каталога для суперадмина"
"YourtaskPageMapWeb"."Page_people_catalog_report" -> "YourtaskPageMapWeb"."Page_people_id": "Открыть карточку участника из отчёта"
`;case`yourtask_page_people_id_self`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_people_id_self": {
    label: "Свой профиль"
  }
  "Page_settings_sessions": {
    label: "Сеансы"
  }
  "Page_integrations_ys_ai": {
    label: "Bot и подключение"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_people_id_self_1": {
    label: "Основной API"
  }
  "Page_people_id_self_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_people_id_self": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_id_self" -> "YourtaskPageMapApi"."Page_people_id_self_1": "GET /api/v1/people/:id"
"YourtaskPageMapWeb"."Page_people_id_self" -> "YourtaskPageMapApi"."Page_people_id_self_2": "GET/PATCH /api/v1/me"
"YourtaskPageMapApi"."Page_people_id_self_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_people_id_self_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_settings_sessions": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_id_self" -> "YourtaskPageMapWeb"."Page_settings_sessions": "Открыть сеансы"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_integrations_ys_ai": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_people_id_self" -> "YourtaskPageMapWeb"."Page_integrations_ys_ai": "Управлять доступом бота"
`;case`yourtask_page_guilds`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_guilds": {
    label: "Колодцы"
  }
  "Page_guilds_id": {
    label: "Колодец"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_guilds_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_guilds": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_guilds" -> "YourtaskPageMapApi"."Page_guilds_1": "GET/POST /api/v1/guilds"
"YourtaskPageMapApi"."Page_guilds_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_guilds_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_guilds" -> "YourtaskPageMapWeb"."Page_guilds_id": "Открыть карточку группы"
"YourtaskPageMapWeb"."Page_guilds_id" -> "YourtaskPageMapWeb"."Page_guilds": "К списку групп"
`;case`yourtask_page_guilds_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_guilds_id": {
    label: "Колодец"
  }
  "Page_guilds": {
    label: "Колодцы"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_guilds_id_1": {
    label: "Основной API"
  }
  "Page_guilds_id_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_guilds_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_guilds_id" -> "YourtaskPageMapApi"."Page_guilds_id_1": "GET/PATCH/DELETE /api/v1/guilds/:id"
"YourtaskPageMapWeb"."Page_guilds_id" -> "YourtaskPageMapApi"."Page_guilds_id_2": "GET /api/v1/people"
"YourtaskPageMapApi"."Page_guilds_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_guilds_id_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_guilds": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_guilds_id" -> "YourtaskPageMapWeb"."Page_guilds": "К списку групп"
"YourtaskPageMapWeb"."Page_guilds" -> "YourtaskPageMapWeb"."Page_guilds_id": "Открыть карточку группы"
`;case`yourtask_page_teams`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_teams": {
    label: "Фичекоманды"
  }
  "Page_teams_id": {
    label: "Фичекоманда"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_teams_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_teams": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_teams" -> "YourtaskPageMapApi"."Page_teams_1": "GET/POST /api/v1/feature-teams"
"YourtaskPageMapApi"."Page_teams_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_teams_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_teams" -> "YourtaskPageMapWeb"."Page_teams_id": "Открыть карточку группы"
"YourtaskPageMapWeb"."Page_teams_id" -> "YourtaskPageMapWeb"."Page_teams": "К списку групп"
`;case`yourtask_page_teams_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_teams_id": {
    label: "Фичекоманда"
  }
  "Page_teams": {
    label: "Фичекоманды"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_teams_id_1": {
    label: "Основной API"
  }
  "Page_teams_id_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_teams_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_teams_id" -> "YourtaskPageMapApi"."Page_teams_id_1": "GET/PATCH/DELETE /api/v1/feature-teams/:id"
"YourtaskPageMapWeb"."Page_teams_id" -> "YourtaskPageMapApi"."Page_teams_id_2": "GET /api/v1/people"
"YourtaskPageMapApi"."Page_teams_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_teams_id_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_teams": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_teams_id" -> "YourtaskPageMapWeb"."Page_teams": "К списку групп"
"YourtaskPageMapWeb"."Page_teams" -> "YourtaskPageMapWeb"."Page_teams_id": "Открыть карточку группы"
`;case`yourtask_page_dimensions`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_dimensions": {
    label: "Измерения"
  }
  "Page_dimensions_id": {
    label: "Карточка измерения"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_dimensions_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_dimensions": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_dimensions" -> "YourtaskPageMapApi"."Page_dimensions_1": "GET/POST /api/v1/dimensions"
"YourtaskPageMapApi"."Page_dimensions_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_dimensions_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_dimensions" -> "YourtaskPageMapWeb"."Page_dimensions_id": "Открыть измерение"
"YourtaskPageMapWeb"."Page_dimensions_id" -> "YourtaskPageMapWeb"."Page_dimensions": "К списку измерений"
`;case`yourtask_page_dimensions_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_dimensions_id": {
    label: "Карточка измерения"
  }
  "Page_dimensions": {
    label: "Измерения"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_dimensions_id_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_dimensions_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_dimensions_id" -> "YourtaskPageMapApi"."Page_dimensions_id_1": "GET/PATCH/DELETE /api/v1/dimensions/:id"
"YourtaskPageMapApi"."Page_dimensions_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_dimensions": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_dimensions_id" -> "YourtaskPageMapWeb"."Page_dimensions": "К списку измерений"
"YourtaskPageMapWeb"."Page_dimensions" -> "YourtaskPageMapWeb"."Page_dimensions_id": "Открыть измерение"
`;case`yourtask_page_process_hints`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_process_hints": {
    label: "Как у нас"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_process_hints_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_process_hints": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_process_hints" -> "YourtaskPageMapApi"."Page_process_hints_1": "GET /api/v1/process-hints; PUT, DELETE /api/v1/process-hints/:kind/:targetId"
"YourtaskPageMapApi"."Page_process_hints_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_types`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_types": {
    label: "Типы тикетов"
  }
  "Page_types_id": {
    label: "Настройка типа"
  }
  "Page_types_id_scheme": {
    label: "Схема статусов"
  }
  "Page_templates_id": {
    label: "Шаблон тикета"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_types_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types" -> "YourtaskPageMapApi"."Page_types_1": "GET, POST /api/v1/ticket-types"
"YourtaskPageMapApi"."Page_types_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types" -> "YourtaskPageMapWeb"."Page_types_id": "Открыть или создать тип"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_types": "К списку типов"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открыть схему статусов"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открыть схему статусов"
"YourtaskPageMapWeb"."Page_types_id_scheme" -> "YourtaskPageMapWeb"."Page_types_id": "Назад к типу тикета"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_templates_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types" -> "YourtaskPageMapWeb"."Page_templates_id": "Открыть шаблон типа"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_templates_id": "Открыть редактор шаблона"
"YourtaskPageMapWeb"."Page_templates_id" -> "YourtaskPageMapWeb"."Page_types_id": "Вернуться к типу"
`;case`yourtask_page_types_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_types_id": {
    label: "Настройка типа"
  }
  "Page_types": {
    label: "Типы тикетов"
  }
  "Page_types_id_scheme": {
    label: "Схема статусов"
  }
  "Page_templates_id": {
    label: "Шаблон тикета"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_types_id_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapApi"."Page_types_id_1": "GET, PATCH, DELETE /api/v1/ticket-types/:id; GET, POST /api/v1/ticket-types/:id/templates"
"YourtaskPageMapApi"."Page_types_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_types": "К списку типов"
"YourtaskPageMapWeb"."Page_types" -> "YourtaskPageMapWeb"."Page_types_id": "Открыть или создать тип"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открыть схему статусов"
"YourtaskPageMapWeb"."Page_types" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открыть схему статусов"
"YourtaskPageMapWeb"."Page_types_id_scheme" -> "YourtaskPageMapWeb"."Page_types_id": "Назад к типу тикета"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_templates_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_templates_id": "Открыть редактор шаблона"
"YourtaskPageMapWeb"."Page_types" -> "YourtaskPageMapWeb"."Page_templates_id": "Открыть шаблон типа"
"YourtaskPageMapWeb"."Page_templates_id" -> "YourtaskPageMapWeb"."Page_types_id": "Вернуться к типу"
`;case`yourtask_page_types_id_scheme`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_types_id_scheme": {
    label: "Схема статусов"
  }
  "Page_types_id": {
    label: "Настройка типа"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_types_id_scheme_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id_scheme" -> "YourtaskPageMapApi"."Page_types_id_scheme_1": "GET/PUT /api/v1/ticket-types/:id/scheme"
"YourtaskPageMapApi"."Page_types_id_scheme_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id_scheme" -> "YourtaskPageMapWeb"."Page_types_id": "Назад к типу тикета"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_types_id_scheme": "Открыть схему статусов"
`;case`yourtask_page_types_id_scheme_space`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_types_id_scheme_space": {
    label: "Схема статусов пространства"
  }
  "Page_types_id": {
    label: "Настройка типа"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_types_id_scheme_space_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id_scheme_space": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id_scheme_space" -> "YourtaskPageMapApi"."Page_types_id_scheme_space_1": "GET/DELETE /api/v1/ticket-types/:id/scheme?spaceId=:spaceId; PUT /api/v1/ticket-types/:id/scheme с spaceId"
"YourtaskPageMapApi"."Page_types_id_scheme_space_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_types_id_scheme_space" -> "YourtaskPageMapWeb"."Page_types_id": "Назад к типу тикета"
`;case`yourtask_page_templates_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_templates_id": {
    label: "Шаблон тикета"
  }
  "Page_types_id": {
    label: "Настройка типа"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_templates_id_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_templates_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_templates_id" -> "YourtaskPageMapApi"."Page_templates_id_1": "GET, PATCH, DELETE /api/v1/ticket-templates/:id"
"YourtaskPageMapApi"."Page_templates_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_types_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_templates_id" -> "YourtaskPageMapWeb"."Page_types_id": "Вернуться к типу"
"YourtaskPageMapWeb"."Page_types_id" -> "YourtaskPageMapWeb"."Page_templates_id": "Открыть редактор шаблона"
`;case`yourtask_page_fields`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_fields": {
    label: "Поля тикетов"
  }
  "Page_fields_id": {
    label: "Настройка поля"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_fields_1": {
    label: "Основной API"
  }
  "Page_fields_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_fields": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_fields" -> "YourtaskPageMapApi"."Page_fields_1": "GET/POST /api/v1/fields"
"YourtaskPageMapWeb"."Page_fields" -> "YourtaskPageMapApi"."Page_fields_2": "GET /api/v1/ticket-types"
"YourtaskPageMapApi"."Page_fields_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_fields_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_fields_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_fields" -> "YourtaskPageMapWeb"."Page_fields_id": "Открыть свойства поля"
"YourtaskPageMapWeb"."Page_fields_id" -> "YourtaskPageMapWeb"."Page_fields": "К списку полей"
`;case`yourtask_page_fields_id`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_fields_id": {
    label: "Настройка поля"
  }
  "Page_fields": {
    label: "Поля тикетов"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_fields_id_1": {
    label: "Основной API"
  }
  "Page_fields_id_2": {
    label: "Дополнительный API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_fields_id": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_fields_id" -> "YourtaskPageMapApi"."Page_fields_id_1": "GET, PATCH, DELETE /api/v1/fields/:id"
"YourtaskPageMapWeb"."Page_fields_id" -> "YourtaskPageMapApi"."Page_fields_id_2": "GET /api/v1/access/masks; PUT /api/v1/access/masks/:id"
"YourtaskPageMapApi"."Page_fields_id_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapApi"."Page_fields_id_2" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_fields": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_fields_id" -> "YourtaskPageMapWeb"."Page_fields": "К списку полей"
"YourtaskPageMapWeb"."Page_fields" -> "YourtaskPageMapWeb"."Page_fields_id": "Открыть свойства поля"
`;case`yourtask_page_estimates`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_estimates": {
    label: "Шкалы оценок"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_estimates_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_estimates": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_estimates" -> "YourtaskPageMapApi"."Page_estimates_1": "GET, POST /api/v1/estimate-scales; PATCH, DELETE /api/v1/estimate-scales/:id; GET, PUT /api/v1/estimate-converter"
"YourtaskPageMapApi"."Page_estimates_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_estimates_space`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_estimates_space": {
    label: "Конвертер оценок пространства"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_estimates_space_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_estimates_space": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_estimates_space" -> "YourtaskPageMapApi"."Page_estimates_space_1": "GET, PUT, DELETE /api/v1/spaces/:id/estimate-converter"
"YourtaskPageMapApi"."Page_estimates_space_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_link_types`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_link_types": {
    label: "Типы связей"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_link_types_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_link_types": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_link_types" -> "YourtaskPageMapApi"."Page_link_types_1": "GET, POST /api/v1/link-types; PATCH, DELETE /api/v1/link-types/:id"
"YourtaskPageMapApi"."Page_link_types_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_tags`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_tags": {
    label: "Теги"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_tags_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_tags": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_tags" -> "YourtaskPageMapApi"."Page_tags_1": "GET /api/v1/tags?q=:query; POST /api/v1/tags/replace"
"YourtaskPageMapApi"."Page_tags_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`yourtask_page_attachment_settings`:return`direction: right

"YourtaskPageMapWeb": {
  label: "Интерфейс и маршруты"

  "Page_router": {
    label: "Маршрутизация YourTask"
  }
  "Page_attachment_settings": {
    label: "Ограничения вложений"
  }
}
"YourtaskPageMapApi": {
  label: "API и данные экранов"

  "Page_context": {
    label: "Сессия и контекст оболочки"
  }
  "Page_attachment_settings_1": {
    label: "Основной API"
  }
}
"YourtaskDatabase": {
  label: "Продуктовая БД · SQLite или PostgreSQL"
}

"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapApi"."Page_context": "Запрашивает сессию и данные оболочки"
"YourtaskPageMapWeb"."Page_router" -> "YourtaskPageMapWeb"."Page_attachment_settings": "Открывает компонент после проверки сессии"
"YourtaskPageMapWeb"."Page_attachment_settings" -> "YourtaskPageMapApi"."Page_attachment_settings_1": "GET, PUT /api/v1/attachment-settings"
"YourtaskPageMapApi"."Page_attachment_settings_1" -> "YourtaskDatabase": "Использует продуктовые данные YourTask"
`;case`wikiv_pages`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsSso": {
  label: "Вход через YourSpace или OIDC"
}
"WikiPageFlowsLegacy": {
  label: "Перенаправление старой главной"
}
"WikiPageFlowsSetup": {
  label: "Отдельный интерфейс установки"
}
"WikiPageFlowsLegal": {
  label: "Отдельное включение сайта nginx"
}
"WikiPageFlowsRecent": {
  label: "Недавние"
}
"WikiPageFlowsAccount": {
  label: "Аккаунт"
}
"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsHome": {
  label: "Главная"
}
"WikiPageFlowsTerms": {
  label: "Условия использования"
}
"WikiPageFlowsPrivacy": {
  label: "Политика конфиденциальности"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}
"WikiPageFlowsFolder": {
  label: "Страница папки"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}

"WikiPageFlowsNav" -> "WikiPageFlowsHome": "Главная"
"WikiPageFlowsLegacy" -> "WikiPageFlowsHome": "308 на /main или replaceState"
"WikiPageFlowsNav" -> "WikiPageFlowsLibrary": "Документы"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFolder": "Открыть папку отдельной страницей"
"WikiPageFlowsFolder" -> "WikiPageFlowsLibrary": "Хлебные крошки: все документы"
"WikiPageFlowsNav" -> "WikiPageFlowsRecent": "Недавние"
"WikiPageFlowsLibrary" -> "WikiPageFlowsDocument": "Открыть документ из дерева или поиска"
"WikiPageFlowsFolder" -> "WikiPageFlowsDocument": "Открыть файл внутри папки"
"WikiPageFlowsRecent" -> "WikiPageFlowsDocument": "Открыть доступный документ"
"WikiPageFlowsDocument" -> "WikiPageFlowsLibrary": "Назад к документам"
"WikiPageFlowsNav" -> "WikiPageFlowsAccount": "Меню аккаунта"
"WikiPageFlowsNav" -> "WikiPageFlowsSettings": "Настройки при роли администратора"
"WikiPageFlowsLegal" -> "WikiPageFlowsTerms": "Отдаёт HTML по /terms"
"WikiPageFlowsTerms" -> "WikiPageFlowsLibrary": "Ссылка YourWiki на корень"
"WikiPageFlowsLegal" -> "WikiPageFlowsPrivacy": "Отдаёт HTML по /privacy"
"WikiPageFlowsTerms" -> "WikiPageFlowsPrivacy": "Перейти к политике конфиденциальности"
"WikiPageFlowsPrivacy" -> "WikiPageFlowsLibrary": "Ссылка YourWiki на корень"
"WikiPageFlowsPrivacy" -> "WikiPageFlowsTerms": "Перейти к условиям использования"
`;case`wikiv_nav`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsSso": {
  label: "Вход через YourSpace или OIDC"
}
"WikiPageFlowsHome": {
  label: "Главная"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}
"WikiPageFlowsRecent": {
  label: "Недавние"
}
"WikiPageFlowsAccount": {
  label: "Аккаунт"
}
"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsCatalogue": {
  label: "Каталог продуктов и кеш"
}
"WikiPageFlowsShell": {
  label: "HTML и проверка сессии"
}

"WikiPageFlowsNav" -> "WikiPageFlowsHome": "Главная"
"WikiPageFlowsNav" -> "WikiPageFlowsLibrary": "Документы"
"WikiPageFlowsNav" -> "WikiPageFlowsRecent": "Недавние"
"WikiPageFlowsNav" -> "WikiPageFlowsAccount": "Меню аккаунта"
"WikiPageFlowsNav" -> "WikiPageFlowsSettings": "Настройки при роли администратора"
"WikiPageFlowsNav" -> "WikiPageFlowsShell": "HTML, затем GET /api/account"
"WikiPageFlowsSso" -> "WikiPageFlowsShell": "Читает /api/account и проверяет варианты входа"
"WikiPageFlowsShell" -> "WikiPageFlowsSso": "Нет сессии: показывает экран входа"
"WikiPageFlowsNav" -> "WikiPageFlowsCatalogue": "Открывает SSR-переключатель продуктов"
`;case`wikiv_sso`:return`direction: down

"WikiPageFlowsSso": {
  label: "Вход через YourSpace или OIDC"
}
"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsWikiAuth": {
  label: "Вход и проверка OIDC в Wiki"
}
"WikiPageFlowsShell": {
  label: "HTML и проверка сессии"
}
"WikiPageFlowsSpaceOidc": {
  label: "YourSpace OIDC"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSso" -> "WikiPageFlowsShell": "Читает /api/account и проверяет варианты входа"
"WikiPageFlowsNav" -> "WikiPageFlowsShell": "HTML, затем GET /api/account"
"WikiPageFlowsShell" -> "WikiPageFlowsSso": "Нет сессии: показывает экран входа"
"WikiPageFlowsSso" -> "WikiPageFlowsWikiAuth": "GET /api/auth/options, OIDC start"
"WikiPageFlowsWikiAuth" -> "WikiPageFlowsSpaceOidc": "OIDC Authorization Code, PKCE и UserInfo"
"WikiPageFlowsShell" -> "WikiPageFlowsWikiDatabase": "Сессия и локальная учётная запись"
"WikiPageFlowsWikiAuth" -> "WikiPageFlowsWikiDatabase": "Находит участника и создаёт сеанс Wiki"
`;case`wikiv_home`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsHome": {
  label: "Главная"
}
"WikiPageFlowsMarkup": {
  label: "Markdown и текст"
}
"WikiPageFlowsTextapi": {
  label: "TextDocuments и Markdown preview"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsNav" -> "WikiPageFlowsHome": "Главная"
"WikiPageFlowsHome" -> "WikiPageFlowsMarkup": "Открывает MarkdownWorkspace в режиме главной"
"WikiPageFlowsHome" -> "WikiPageFlowsTextapi": "GET /api/dashboard и операции /text при правке"
"WikiPageFlowsMarkup" -> "WikiPageFlowsTextapi": "GET/PUT /text и POST /text/preview"
"WikiPageFlowsTextapi" -> "WikiPageFlowsWikiDatabase": "Версии текста и журнал сохранений"
"WikiPageFlowsTextapi" -> "WikiPageFlowsWikiBlobs": "Версии текста и Markdown preview"
`;case`wikiv_legacy`:return`direction: down

"WikiPageFlowsLegacy": {
  label: "Перенаправление старой главной"
}
"WikiPageFlowsHome": {
  label: "Главная"
}
"WikiPageFlowsShell": {
  label: "HTML и проверка сессии"
}

"WikiPageFlowsLegacy" -> "WikiPageFlowsHome": "308 на /main или replaceState"
`;case`wikiv_library`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsEvents": {
  label: "SSE уведомления ChangeFeed"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}
"WikiPageFlowsFolder": {
  label: "Страница папки"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsNav" -> "WikiPageFlowsLibrary": "Документы"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFolder": "Открыть папку отдельной страницей"
"WikiPageFlowsFolder" -> "WikiPageFlowsLibrary": "Хлебные крошки: все документы"
"WikiPageFlowsLibrary" -> "WikiPageFlowsDocument": "Открыть документ из дерева или поиска"
"WikiPageFlowsFolder" -> "WikiPageFlowsDocument": "Открыть файл внутри папки"
"WikiPageFlowsDocument" -> "WikiPageFlowsLibrary": "Назад к документам"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFileapi": "GET /api/library, поиск /api/documents"
"WikiPageFlowsFolder" -> "WikiPageFlowsFileapi": "GET /api/library?parent, операции файла и папки"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsEvents" -> "WikiPageFlowsLibrary": "SSE /api/changes: перечитать видимые данные"
"WikiPageFlowsEvents" -> "WikiPageFlowsFolder": "SSE /api/changes: перечитать видимые данные"
"WikiPageFlowsFileapi" -> "WikiPageFlowsWikiDatabase": "Каталог документов, права, processing и recent"
"WikiPageFlowsEvents" -> "WikiPageFlowsWikiDatabase": "События с проверкой ACL"
`;case`wikiv_folder`:return`direction: down

"WikiPageFlowsEvents": {
  label: "SSE уведомления ChangeFeed"
}
"WikiPageFlowsFolder": {
  label: "Страница папки"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsAcl": {
  label: "Настройки файла или папки"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsFolder" -> "WikiPageFlowsLibrary": "Хлебные крошки: все документы"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFolder": "Открыть папку отдельной страницей"
"WikiPageFlowsFolder" -> "WikiPageFlowsDocument": "Открыть файл внутри папки"
"WikiPageFlowsLibrary" -> "WikiPageFlowsDocument": "Открыть документ из дерева или поиска"
"WikiPageFlowsDocument" -> "WikiPageFlowsLibrary": "Назад к документам"
"WikiPageFlowsFolder" -> "WikiPageFlowsAcl": "Открыть настройки прав ресурса"
"WikiPageFlowsLibrary" -> "WikiPageFlowsAcl": "Открыть настройки прав ресурса"
"WikiPageFlowsDocument" -> "WikiPageFlowsAcl": "Открыть настройки прав ресурса"
"WikiPageFlowsFolder" -> "WikiPageFlowsFileapi": "GET /api/library?parent, операции файла и папки"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFileapi": "GET /api/library, поиск /api/documents"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsEvents" -> "WikiPageFlowsFolder": "SSE /api/changes: перечитать видимые данные"
"WikiPageFlowsEvents" -> "WikiPageFlowsLibrary": "SSE /api/changes: перечитать видимые данные"
"WikiPageFlowsFileapi" -> "WikiPageFlowsWikiDatabase": "Каталог документов, права, processing и recent"
"WikiPageFlowsEvents" -> "WikiPageFlowsWikiDatabase": "События с проверкой ACL"
`;case`wikiv_recent`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsRecent": {
  label: "Недавние"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsNav" -> "WikiPageFlowsRecent": "Недавние"
"WikiPageFlowsRecent" -> "WikiPageFlowsDocument": "Открыть доступный документ"
"WikiPageFlowsRecent" -> "WikiPageFlowsFileapi": "GET /api/recent"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsFileapi" -> "WikiPageFlowsWikiDatabase": "Каталог документов, права, processing и recent"
`;case`wikiv_account`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsAccount": {
  label: "Аккаунт"
}
"WikiPageFlowsPreferences": {
  label: "Личные настройки и подсказки"
}
"WikiPageFlowsSessions": {
  label: "Сеансы YourWiki"
}
"WikiPageFlowsIdentity": {
  label: "Личная связь Google"
}
"WikiPageFlowsSpaceProfile": {
  label: "Профиль в YourSpace"
}
"WikiPageFlowsLocal": {
  label: "Локальные настройки браузера"
}
"WikiPageFlowsAccountapi": {
  label: "Сессии, предпочтения, профиль"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsNav" -> "WikiPageFlowsAccount": "Меню аккаунта"
"WikiPageFlowsAccount" -> "WikiPageFlowsPreferences": "Изменить вид и профиль"
"WikiPageFlowsAccount" -> "WikiPageFlowsSessions": "Открыть сеансы"
"WikiPageFlowsAccount" -> "WikiPageFlowsIdentity": "Открыть личную интеграцию по условиям"
"WikiPageFlowsAccount" -> "WikiPageFlowsAccountapi": "Читает /api/account, обновляет preferences и sessions"
"WikiPageFlowsPreferences" -> "WikiPageFlowsAccountapi": "PUT /api/account/preferences с rev"
"WikiPageFlowsSessions" -> "WikiPageFlowsAccountapi": "Читает и отзывает собственные сеансы"
"WikiPageFlowsAccount" -> "WikiPageFlowsLocal": "Включает и сбрасывает подсказки"
"WikiPageFlowsPreferences" -> "WikiPageFlowsLocal": "Сохранить видимость подсказок в браузере"
"WikiPageFlowsAccountapi" -> "WikiPageFlowsWikiDatabase": "Настройки, состояние сессий и роль"
"WikiPageFlowsAccount" -> "WikiPageFlowsSpaceProfile": "Ссылка на профиль YourSpace для связанного сеанса"
`;case`wikiv_settings`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsDenied": {
  label: "Отказ в настройках"
}
"WikiPageFlowsAccountapi": {
  label: "Сессии, предпочтения, профиль"
}
"WikiPageFlowsPeople": {
  label: "Пользователи и доступ"
}
"WikiPageFlowsSite": {
  label: "Сайт"
}
"WikiPageFlowsIntegration": {
  label: "Административные API AI и плагинов"
}

"WikiPageFlowsNav" -> "WikiPageFlowsSettings": "Настройки при роли администратора"
"WikiPageFlowsSettings" -> "WikiPageFlowsDenied": "Для member показывает отказ"
"WikiPageFlowsSettings" -> "WikiPageFlowsAccountapi": "Роль и feature flags из /api/account"
"WikiPageFlowsSettings" -> "WikiPageFlowsPeople": "Выбирает категорию, если доступна"
"WikiPageFlowsSettings" -> "WikiPageFlowsSite": "Выбирает категорию, если доступна"
`;case`wikiv_denied`:return`direction: down

"WikiPageFlowsNav": {
  label: "Общая навигация и переключатель"
}
"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsDenied": {
  label: "Отказ в настройках"
}
"WikiPageFlowsAccountapi": {
  label: "Сессии, предпочтения, профиль"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsDenied": "Для member показывает отказ"
"WikiPageFlowsNav" -> "WikiPageFlowsSettings": "Настройки при роли администратора"
"WikiPageFlowsSettings" -> "WikiPageFlowsAccountapi": "Роль и feature flags из /api/account"
`;case`wikiv_people`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsPeople": {
  label: "Пользователи и доступ"
}
"WikiPageFlowsGroups": {
  label: "Группы и права"
}
"WikiPageFlowsAdminapi": {
  label: "Административный API и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsPeople": "Выбирает категорию, если доступна"
"WikiPageFlowsPeople" -> "WikiPageFlowsGroups": "Открыть группу по плашке или выбрать вкладку"
"WikiPageFlowsPeople" -> "WikiPageFlowsAdminapi": "Обзор участников и PATCH /api/admin/users/:id"
"WikiPageFlowsGroups" -> "WikiPageFlowsAdminapi": "GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members"
"WikiPageFlowsAdminapi" -> "WikiPageFlowsWikiDatabase": "Пользователи, группы, права, корзина и параметры"
`;case`wikiv_groups`:return`direction: down

"WikiPageFlowsPeople": {
  label: "Пользователи и доступ"
}
"WikiPageFlowsGroups": {
  label: "Группы и права"
}
"WikiPageFlowsAcl": {
  label: "Настройки файла или папки"
}
"WikiPageFlowsAdminapi": {
  label: "Административный API и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsPeople" -> "WikiPageFlowsGroups": "Открыть группу по плашке или выбрать вкладку"
"WikiPageFlowsGroups" -> "WikiPageFlowsAcl": "Открыть настройки прав ресурса"
"WikiPageFlowsGroups" -> "WikiPageFlowsAdminapi": "GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members"
"WikiPageFlowsPeople" -> "WikiPageFlowsAdminapi": "Обзор участников и PATCH /api/admin/users/:id"
"WikiPageFlowsAcl" -> "WikiPageFlowsAdminapi": "GET/PUT /api/admin/resources/:id/acl"
"WikiPageFlowsAdminapi" -> "WikiPageFlowsWikiDatabase": "Пользователи, группы, права, корзина и параметры"
`;case`wikiv_acl`:return`direction: down

"WikiPageFlowsGroups": {
  label: "Группы и права"
}
"WikiPageFlowsFolder": {
  label: "Страница папки"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsAcl": {
  label: "Настройки файла или папки"
}
"WikiPageFlowsAdminapi": {
  label: "Административный API и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsGroups" -> "WikiPageFlowsAcl": "Открыть настройки прав ресурса"
"WikiPageFlowsFolder" -> "WikiPageFlowsAcl": "Открыть настройки прав ресурса"
"WikiPageFlowsFolder" -> "WikiPageFlowsDocument": "Открыть файл внутри папки"
"WikiPageFlowsDocument" -> "WikiPageFlowsAcl": "Открыть настройки прав ресурса"
"WikiPageFlowsAcl" -> "WikiPageFlowsAdminapi": "GET/PUT /api/admin/resources/:id/acl"
"WikiPageFlowsGroups" -> "WikiPageFlowsAdminapi": "GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members"
"WikiPageFlowsAdminapi" -> "WikiPageFlowsWikiDatabase": "Пользователи, группы, права, корзина и параметры"
`;case`wikiv_site`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsSite": {
  label: "Сайт"
}
"WikiPageFlowsAdminapi": {
  label: "Административный API и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsSite": "Выбирает категорию, если доступна"
"WikiPageFlowsSite" -> "WikiPageFlowsAdminapi": "Читает и сохраняет конфигурацию сайта"
"WikiPageFlowsAdminapi" -> "WikiPageFlowsWikiDatabase": "Пользователи, группы, права, корзина и параметры"
`;case`wikiv_historySetting`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsHistory": {
  label: "Версии и восстановление"
}
"WikiPageFlowsHistorySetting": {
  label: "Файлы и история"
}
"WikiPageFlowsHistoryapi": {
  label: "История, подготовка и восстановление версий"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsHistorySetting": "Выбирает категорию, если доступна"
"WikiPageFlowsHistorySetting" -> "WikiPageFlowsHistoryapi": "Читает и меняет политику истории"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryapi": "Метаданные, оригинал, предпросмотр, архив, восстановление"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiDatabase": "Версии, политика и задания восстановления"
`;case`wikiv_drive`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsStorage": {
  label: "Хранилища"
}
"WikiPageFlowsDrive": {
  label: "Google Drive"
}
"WikiPageFlowsDriveFiles": {
  label: "Просмотр и импорт файлов Google"
}
"WikiPageFlowsDriveOperations": {
  label: "Операции с файлами Google"
}
"WikiPageFlowsDriveAccess": {
  label: "Права и корзина Google"
}
"WikiPageFlowsDriveCallback": {
  label: "Возврат OAuth хранилища"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}
"WikiPageFlowsRcloneProvider": {
  label: "rclone backend"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsDrive": "Выбирает категорию, если доступна"
"WikiPageFlowsSettings" -> "WikiPageFlowsStorage": "Выбирает категорию, если доступна"
"WikiPageFlowsStorage" -> "WikiPageFlowsDrive": "Кнопка настройки Google Drive"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveFiles": "Открывает вложенную панель при наличии возможности"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveOperations": "Открывает вложенную панель при наличии возможности"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveAccess": "Открывает вложенную панель при наличии возможности"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveCallback": "Начинает OAuth и показывает экран результата по возвращении"
"WikiPageFlowsDriveCallback" -> "WikiPageFlowsSettings": "Ссылка назад в настройки"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveapi": "Настраивает и проверяет Google Drive"
"WikiPageFlowsStorage" -> "WikiPageFlowsDriveapi": "Читает и меняет provider-connections, импорт"
"WikiPageFlowsDriveFiles" -> "WikiPageFlowsDriveapi": "Просмотр источника и импорт"
"WikiPageFlowsDriveOperations" -> "WikiPageFlowsDriveapi": "Создание, перемещение и переименование"
"WikiPageFlowsDriveAccess" -> "WikiPageFlowsDriveapi": "Права и корзина Google"
"WikiPageFlowsDriveCallback" -> "WikiPageFlowsDriveapi": "POST /connect/complete и /connect/result"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
"WikiPageFlowsGoogleProvider" -> "WikiPageFlowsDriveCallback": "OAuth redirect для хранилища"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsRcloneProvider": "Каталог и файловые операции при rclone backend"
`;case`wikiv_storage`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsStorage": {
  label: "Хранилища"
}
"WikiPageFlowsDrive": {
  label: "Google Drive"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsRcloneProvider": {
  label: "rclone backend"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsStorage": "Выбирает категорию, если доступна"
"WikiPageFlowsStorage" -> "WikiPageFlowsDrive": "Кнопка настройки Google Drive"
"WikiPageFlowsSettings" -> "WikiPageFlowsDrive": "Выбирает категорию, если доступна"
"WikiPageFlowsStorage" -> "WikiPageFlowsDriveapi": "Читает и меняет provider-connections, импорт"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveapi": "Настраивает и проверяет Google Drive"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsRcloneProvider": "Каталог и файловые операции при rclone backend"
`;case`wikiv_backup`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsBackup": {
  label: "Резервные копии"
}
"WikiPageFlowsBackupapi": {
  label: "API резервного копирования"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsBackup": "Выбирает категорию, если доступна"
"WikiPageFlowsBackup" -> "WikiPageFlowsBackupapi": "Проверяет назначение, создаёт и проверяет копии"
"WikiPageFlowsBackupapi" -> "WikiPageFlowsWikiDatabase": "Настройки назначения и история копий"
"WikiPageFlowsBackupapi" -> "WikiPageFlowsWikiBlobs": "Архивирует разрешённые данные"
`;case`wikiv_ai`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsAi": {
  label: "Искусственный интеллект"
}
"WikiPageFlowsIntegration": {
  label: "Административные API AI и плагинов"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsAi": "Выбирает категорию, если доступна"
"WikiPageFlowsAi" -> "WikiPageFlowsIntegration": "GET/PUT /api/admin/ai-settings и диагностика"
"WikiPageFlowsIntegration" -> "WikiPageFlowsWikiDatabase": "Конфигурации и наблюдаемость"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
`;case`wikiv_plugins`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsPlugins": {
  label: "Плагины"
}
"WikiPageFlowsIntegration": {
  label: "Административные API AI и плагинов"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsPlugins": "Выбирает категорию, если доступна"
"WikiPageFlowsPlugins" -> "WikiPageFlowsIntegration": "Список, установка, настройка и запуск действия"
"WikiPageFlowsIntegration" -> "WikiPageFlowsWikiDatabase": "Конфигурации и наблюдаемость"
`;case`wikiv_trash`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsTrash": {
  label: "Корзина"
}
"WikiPageFlowsAdminapi": {
  label: "Административный API и ACL"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsTrash": "Выбирает категорию, если доступна"
"WikiPageFlowsTrash" -> "WikiPageFlowsAdminapi": "GET списка, подтверждение, восстановление и удаление"
"WikiPageFlowsAdminapi" -> "WikiPageFlowsWikiDatabase": "Пользователи, группы, права, корзина и параметры"
"WikiPageFlowsTrash" -> "WikiPageFlowsDriveapi": "Статус операций удаления и восстановления Google"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
`;case`wikiv_process`:return`direction: down

"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsProcess": {
  label: "Как у нас"
}
"WikiPageFlowsAdminapi": {
  label: "Административный API и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSettings" -> "WikiPageFlowsProcess": "Выбирает категорию, если доступна"
"WikiPageFlowsProcess" -> "WikiPageFlowsAdminapi": "Читает и обновляет процессные подсказки"
"WikiPageFlowsAdminapi" -> "WikiPageFlowsWikiDatabase": "Пользователи, группы, права, корзина и параметры"
`;case`wikiv_document`:return`direction: down

"WikiPageFlowsRecent": {
  label: "Недавние"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsInformation": {
  label: "Информация о файле"
}
"WikiPageFlowsFullscreen": {
  label: "Полноэкранный режим"
}
"WikiPageFlowsRename": {
  label: "Переименование документа"
}
"WikiPageFlowsBlocked": {
  label: "Недоступный документ"
}
"WikiPageFlowsMarkup": {
  label: "Markdown и текст"
}
"WikiPageFlowsOffice": {
  label: "Встроенный офисный редактор"
}
"WikiPageFlowsPdf": {
  label: "PDF"
}
"WikiPageFlowsGraph": {
  label: "Canvas"
}
"WikiPageFlowsDiagram": {
  label: "draw.io"
}
"WikiPageFlowsPreview": {
  label: "Предпросмотр без редактора"
}
"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}
"WikiPageFlowsFolder": {
  label: "Страница папки"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsInformation": "Открыть информацию о файле"
"WikiPageFlowsDocument" -> "WikiPageFlowsFullscreen": "Развернуть редактор или предпросмотр"
"WikiPageFlowsFullscreen" -> "WikiPageFlowsDocument": "Escape или выход из полного экрана"
"WikiPageFlowsDocument" -> "WikiPageFlowsRename": "Переименовать по праву write"
"WikiPageFlowsDocument" -> "WikiPageFlowsLibrary": "Назад к документам"
"WikiPageFlowsLibrary" -> "WikiPageFlowsDocument": "Открыть документ из дерева или поиска"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFolder": "Открыть папку отдельной страницей"
"WikiPageFlowsFolder" -> "WikiPageFlowsDocument": "Открыть файл внутри папки"
"WikiPageFlowsFolder" -> "WikiPageFlowsLibrary": "Хлебные крошки: все документы"
"WikiPageFlowsRecent" -> "WikiPageFlowsDocument": "Открыть доступный документ"
"WikiPageFlowsDocument" -> "WikiPageFlowsBlocked": "Отказ чтения"
"WikiPageFlowsBlocked" -> "WikiPageFlowsLibrary": "Вернуться к списку документов"
"WikiPageFlowsDocument" -> "WikiPageFlowsMarkup": "Markdown или текст"
"WikiPageFlowsDocument" -> "WikiPageFlowsOffice": "Офисный режим при доступной конфигурации"
"WikiPageFlowsDocument" -> "WikiPageFlowsPdf": "PDF-манифест"
"WikiPageFlowsDocument" -> "WikiPageFlowsGraph": "Canvas-манифест"
"WikiPageFlowsDocument" -> "WikiPageFlowsDiagram": "draw.io-манифест"
"WikiPageFlowsDocument" -> "WikiPageFlowsPreview": "Ожидание, ошибка или подготовленный просмотр"
"WikiPageFlowsDocument" -> "WikiPageFlowsSidebar": "Открыть боковую панель"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsRename" -> "WikiPageFlowsFileapi": "PATCH /api/documents/:id с title и baseTitle"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFileapi": "GET /api/library, поиск /api/documents"
"WikiPageFlowsFolder" -> "WikiPageFlowsFileapi": "GET /api/library?parent, операции файла и папки"
"WikiPageFlowsRecent" -> "WikiPageFlowsFileapi": "GET /api/recent"
"WikiPageFlowsBlocked" -> "WikiPageFlowsFileapi": "GET /view: NOT_FOUND или ACCESS_DENIED"
"WikiPageFlowsPdf" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/pdf и PUT /pdf/layer"
"WikiPageFlowsPreview" -> "WikiPageFlowsFileapi": "Читает /view, /processing и артефакты"
`;case`wikiv_information`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsInformation": {
  label: "Информация о файле"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}
"WikiPageFlowsSource": {
  label: "Внешние изменения и оригинал"
}
"WikiPageFlowsRecovery": {
  label: "Копии восстановления Office"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsInformation": "Открыть информацию о файле"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsInformation" -> "WikiPageFlowsSource": "Внешние изменения и оригинал"
"WikiPageFlowsInformation" -> "WikiPageFlowsRecovery": "Копии восстановления Office"
`;case`wikiv_fullscreen`:return`direction: down

"WikiPageFlowsFullscreen": {
  label: "Полноэкранный режим"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}

"WikiPageFlowsFullscreen" -> "WikiPageFlowsDocument": "Escape или выход из полного экрана"
"WikiPageFlowsDocument" -> "WikiPageFlowsFullscreen": "Развернуть редактор или предпросмотр"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
`;case`wikiv_rename`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsRename": {
  label: "Переименование документа"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsRename": "Переименовать по праву write"
"WikiPageFlowsRename" -> "WikiPageFlowsFileapi": "PATCH /api/documents/:id с title и baseTitle"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
`;case`wikiv_blocked`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsBlocked": {
  label: "Недоступный документ"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsBlocked": "Отказ чтения"
"WikiPageFlowsBlocked" -> "WikiPageFlowsLibrary": "Вернуться к списку документов"
"WikiPageFlowsDocument" -> "WikiPageFlowsLibrary": "Назад к документам"
"WikiPageFlowsLibrary" -> "WikiPageFlowsDocument": "Открыть документ из дерева или поиска"
"WikiPageFlowsBlocked" -> "WikiPageFlowsFileapi": "GET /view: NOT_FOUND или ACCESS_DENIED"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsLibrary" -> "WikiPageFlowsFileapi": "GET /api/library, поиск /api/documents"
"WikiPageFlowsFileapi" -> "WikiPageFlowsWikiDatabase": "Каталог документов, права, processing и recent"
`;case`wikiv_markup`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsHome": {
  label: "Главная"
}
"WikiPageFlowsMarkup": {
  label: "Markdown и текст"
}
"WikiPageFlowsTextapi": {
  label: "TextDocuments и Markdown preview"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsMarkup": "Markdown или текст"
"WikiPageFlowsHome" -> "WikiPageFlowsMarkup": "Открывает MarkdownWorkspace в режиме главной"
"WikiPageFlowsMarkup" -> "WikiPageFlowsTextapi": "GET/PUT /text и POST /text/preview"
"WikiPageFlowsHome" -> "WikiPageFlowsTextapi": "GET /api/dashboard и операции /text при правке"
"WikiPageFlowsTextapi" -> "WikiPageFlowsWikiDatabase": "Версии текста и журнал сохранений"
"WikiPageFlowsTextapi" -> "WikiPageFlowsWikiBlobs": "Версии текста и Markdown preview"
`;case`wikiv_office`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsOffice": {
  label: "Встроенный офисный редактор"
}
"WikiPageFlowsRecovery": {
  label: "Копии восстановления Office"
}
"WikiPageFlowsOfficeExternal": {
  label: "OnlyOffice или Collabora"
}
"WikiPageFlowsOfficeapi": {
  label: "WOPI, офисные сессии и восстановление"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}
"WikiPageFlowsRcloneProvider": {
  label: "rclone backend"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsOffice": "Офисный режим при доступной конфигурации"
"WikiPageFlowsOffice" -> "WikiPageFlowsRecovery": "Открыть копии восстановления"
"WikiPageFlowsOffice" -> "WikiPageFlowsOfficeapi": "POST /office-opening и POST /api/office/:id/status"
"WikiPageFlowsRecovery" -> "WikiPageFlowsOfficeapi": "Читает состояние и содержимое разрешённых копий"
"WikiPageFlowsOffice" -> "WikiPageFlowsOfficeExternal": "Открывает iframe редактора"
"WikiPageFlowsOfficeExternal" -> "WikiPageFlowsOfficeapi": "WOPI: чтение, блокировки и запись"
"WikiPageFlowsOfficeapi" -> "WikiPageFlowsWikiDatabase": "Сессии, журнал и recovery"
"WikiPageFlowsOfficeapi" -> "WikiPageFlowsWikiBlobs": "Исходные и восстановительные данные"
"WikiPageFlowsOfficeapi" -> "WikiPageFlowsRcloneProvider": "Верифицирует источник при проверке конфликта"
`;case`wikiv_recovery`:return`direction: down

"WikiPageFlowsOffice": {
  label: "Встроенный офисный редактор"
}
"WikiPageFlowsInformation": {
  label: "Информация о файле"
}
"WikiPageFlowsRecovery": {
  label: "Копии восстановления Office"
}
"WikiPageFlowsOfficeapi": {
  label: "WOPI, офисные сессии и восстановление"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsOffice" -> "WikiPageFlowsRecovery": "Открыть копии восстановления"
"WikiPageFlowsInformation" -> "WikiPageFlowsRecovery": "Копии восстановления Office"
"WikiPageFlowsRecovery" -> "WikiPageFlowsOfficeapi": "Читает состояние и содержимое разрешённых копий"
"WikiPageFlowsOffice" -> "WikiPageFlowsOfficeapi": "POST /office-opening и POST /api/office/:id/status"
"WikiPageFlowsOfficeapi" -> "WikiPageFlowsWikiDatabase": "Сессии, журнал и recovery"
"WikiPageFlowsOfficeapi" -> "WikiPageFlowsWikiBlobs": "Исходные и восстановительные данные"
`;case`wikiv_pdf`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsPdf": {
  label: "PDF"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsPdf": "PDF-манифест"
"WikiPageFlowsPdf" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/pdf и PUT /pdf/layer"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsFileapi" -> "WikiPageFlowsWikiDatabase": "Каталог документов, права, processing и recent"
"WikiPageFlowsFileapi" -> "WikiPageFlowsWikiBlobs": "Разрешённый контент и артефакты"
`;case`wikiv_graph`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsGraph": {
  label: "Canvas"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsGraph": "Canvas-манифест"
"WikiPageFlowsGraph" -> "WikiPageFlowsParity": "GET/PUT /graph с baseRevision"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiBlobs": "Графы, вложения и данные PDF"
`;case`wikiv_diagram`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsDiagram": {
  label: "draw.io"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsDiagram": "draw.io-манифест"
"WikiPageFlowsDiagram" -> "WikiPageFlowsParity": "Локальный iframe и GET/PUT /graph"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiBlobs": "Графы, вложения и данные PDF"
`;case`wikiv_preview`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsPreview": {
  label: "Предпросмотр без редактора"
}
"WikiPageFlowsFileapi": {
  label: "Документы, дерево, загрузка и ACL"
}
"WikiPageFlowsConverter": {
  label: "Очередь и подготовка предпросмотра"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsPreview": "Ожидание, ошибка или подготовленный просмотр"
"WikiPageFlowsPreview" -> "WikiPageFlowsFileapi": "Читает /view, /processing и артефакты"
"WikiPageFlowsDocument" -> "WikiPageFlowsFileapi": "GET /api/documents/:id/view, GET /processing и POST /visit"
"WikiPageFlowsFileapi" -> "WikiPageFlowsConverter": "Ревизия и задание подготовки предпросмотра"
"WikiPageFlowsFileapi" -> "WikiPageFlowsWikiBlobs": "Разрешённый контент и артефакты"
"WikiPageFlowsConverter" -> "WikiPageFlowsWikiBlobs": "Читает разрешённый источник и сохраняет артефакты"
`;case`wikiv_sidebar`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsHistory": {
  label: "Версии и восстановление"
}
"WikiPageFlowsRecovery": {
  label: "Копии восстановления Office"
}
"WikiPageFlowsDiscussion": {
  label: "Комментарии и предложения"
}
"WikiPageFlowsContributors": {
  label: "Участники документа"
}
"WikiPageFlowsAttachments": {
  label: "Вложения"
}
"WikiPageFlowsAiSummary": {
  label: "Сводка AI"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsSidebar": "Открыть боковую панель"
"WikiPageFlowsSidebar" -> "WikiPageFlowsHistory": "Открыть версии при включённой истории"
"WikiPageFlowsSidebar" -> "WikiPageFlowsDiscussion": "Открыть обсуждения"
"WikiPageFlowsSidebar" -> "WikiPageFlowsContributors": "Показать участников"
"WikiPageFlowsSidebar" -> "WikiPageFlowsAttachments": "Открыть вложения"
"WikiPageFlowsSidebar" -> "WikiPageFlowsAiSummary": "Показать сводку при доступности провайдера"
"WikiPageFlowsSidebar" -> "WikiPageFlowsParity": "Обсуждения, участники, вложения и AI"
"WikiPageFlowsDiscussion" -> "WikiPageFlowsParity": "Открыть обсуждения через API Wiki"
"WikiPageFlowsContributors" -> "WikiPageFlowsParity": "Показать участников через API Wiki"
"WikiPageFlowsAttachments" -> "WikiPageFlowsParity": "Открыть вложения через API Wiki"
"WikiPageFlowsAiSummary" -> "WikiPageFlowsParity": "Показать сводку при доступности провайдера через API Wiki"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiBlobs": "Графы, вложения и данные PDF"
`;case`wikiv_history`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsHistory": {
  label: "Версии и восстановление"
}
"WikiPageFlowsHistoryPreview": {
  label: "Предпросмотр исторической версии"
}
"WikiPageFlowsHistoryRestore": {
  label: "Восстановление версии"
}
"WikiPageFlowsHistoryImport": {
  label: "Импорт истории"
}
"WikiPageFlowsHistoryapi": {
  label: "История, подготовка и восстановление версий"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsSidebar": "Открыть боковую панель"
"WikiPageFlowsSidebar" -> "WikiPageFlowsHistory": "Открыть версии при включённой истории"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryPreview": "Открыть предпросмотр"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryRestore": "Восстановить версию"
"WikiPageFlowsHistoryRestore" -> "WikiPageFlowsDocument": "Перечитывает документ после подтверждённой ревизии"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryImport": "Импортировать архив версий"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryapi": "Метаданные, оригинал, предпросмотр, архив, восстановление"
"WikiPageFlowsHistoryPreview" -> "WikiPageFlowsHistoryapi": "Открыть предпросмотр через API истории"
"WikiPageFlowsHistoryRestore" -> "WikiPageFlowsHistoryapi": "Восстановить версию через API истории"
"WikiPageFlowsHistoryImport" -> "WikiPageFlowsHistoryapi": "Импортировать архив версий через API истории"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiDatabase": "Версии, политика и задания восстановления"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiBlobs": "Версии и артефакты"
`;case`wikiv_source`:return`direction: down

"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsSource": {
  label: "Внешние изменения и оригинал"
}
"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}
"WikiPageFlowsRcloneProvider": {
  label: "rclone backend"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsDocument" -> "WikiPageFlowsSidebar": "Открыть боковую панель"
"WikiPageFlowsSource" -> "WikiPageFlowsDriveapi": "Статус доставки, снимок и доступ к оригиналу"
"WikiPageFlowsSource" -> "WikiPageFlowsGoogleProvider": "Открывает оригинал, если сервер разрешил redirect"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsRcloneProvider": "Каталог и файловые операции при rclone backend"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
`;case`wikiv_driveCallback`:return`direction: down

"WikiPageFlowsDrive": {
  label: "Google Drive"
}
"WikiPageFlowsDriveCallback": {
  label: "Возврат OAuth хранилища"
}
"WikiPageFlowsSettings": {
  label: "Оболочка настроек Wiki"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsDrive" -> "WikiPageFlowsDriveCallback": "Начинает OAuth и показывает экран результата по возвращении"
"WikiPageFlowsDriveCallback" -> "WikiPageFlowsSettings": "Ссылка назад в настройки"
"WikiPageFlowsSettings" -> "WikiPageFlowsDrive": "Выбирает категорию, если доступна"
"WikiPageFlowsDriveCallback" -> "WikiPageFlowsDriveapi": "POST /connect/complete и /connect/result"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveapi": "Настраивает и проверяет Google Drive"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
"WikiPageFlowsGoogleProvider" -> "WikiPageFlowsDriveCallback": "OAuth redirect для хранилища"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
`;case`wikiv_identityCallback`:return`direction: down

"WikiPageFlowsIdentityCallback": {
  label: "Возврат личной привязки Google"
}
"WikiPageFlowsAccount": {
  label: "Аккаунт"
}
"WikiPageFlowsSource": {
  label: "Внешние изменения и оригинал"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsIdentityCallback" -> "WikiPageFlowsDriveapi": "POST /identity/complete и /identity/result"
"WikiPageFlowsSource" -> "WikiPageFlowsDriveapi": "Статус доставки, снимок и доступ к оригиналу"
"WikiPageFlowsSource" -> "WikiPageFlowsGoogleProvider": "Открывает оригинал, если сервер разрешил redirect"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
"WikiPageFlowsGoogleProvider" -> "WikiPageFlowsIdentityCallback": "OAuth redirect личной привязки"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
`;case`wikiv_terms`:return`direction: down

"WikiPageFlowsLegal": {
  label: "Отдельное включение сайта nginx"
}
"WikiPageFlowsTerms": {
  label: "Условия использования"
}
"WikiPageFlowsPrivacy": {
  label: "Политика конфиденциальности"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}

"WikiPageFlowsLegal" -> "WikiPageFlowsTerms": "Отдаёт HTML по /terms"
"WikiPageFlowsTerms" -> "WikiPageFlowsPrivacy": "Перейти к политике конфиденциальности"
"WikiPageFlowsLegal" -> "WikiPageFlowsPrivacy": "Отдаёт HTML по /privacy"
"WikiPageFlowsPrivacy" -> "WikiPageFlowsTerms": "Перейти к условиям использования"
"WikiPageFlowsTerms" -> "WikiPageFlowsLibrary": "Ссылка YourWiki на корень"
"WikiPageFlowsPrivacy" -> "WikiPageFlowsLibrary": "Ссылка YourWiki на корень"
`;case`wikiv_privacy`:return`direction: down

"WikiPageFlowsLegal": {
  label: "Отдельное включение сайта nginx"
}
"WikiPageFlowsPrivacy": {
  label: "Политика конфиденциальности"
}
"WikiPageFlowsTerms": {
  label: "Условия использования"
}
"WikiPageFlowsLibrary": {
  label: "Документы и поиск"
}

"WikiPageFlowsLegal" -> "WikiPageFlowsPrivacy": "Отдаёт HTML по /privacy"
"WikiPageFlowsPrivacy" -> "WikiPageFlowsTerms": "Перейти к условиям использования"
"WikiPageFlowsLegal" -> "WikiPageFlowsTerms": "Отдаёт HTML по /terms"
"WikiPageFlowsTerms" -> "WikiPageFlowsPrivacy": "Перейти к политике конфиденциальности"
"WikiPageFlowsPrivacy" -> "WikiPageFlowsLibrary": "Ссылка YourWiki на корень"
"WikiPageFlowsTerms" -> "WikiPageFlowsLibrary": "Ссылка YourWiki на корень"
`;case`wikiv_setup`:return`direction: down

"WikiPageFlowsSetup": {
  label: "Отдельный интерфейс установки"
}
"WikiPageFlowsInstaller": {
  label: "Создание, перенос и восстановление workspace"
}

"WikiPageFlowsSetup" -> "WikiPageFlowsInstaller": "POST /setup, /migrate или /restore"
`;case`wikiv_preferences`:return`direction: down

"WikiPageFlowsAccount": {
  label: "Аккаунт"
}
"WikiPageFlowsPreferences": {
  label: "Личные настройки и подсказки"
}
"WikiPageFlowsAccountapi": {
  label: "Сессии, предпочтения, профиль"
}
"WikiPageFlowsLocal": {
  label: "Локальные настройки браузера"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsAccount" -> "WikiPageFlowsPreferences": "Изменить вид и профиль"
"WikiPageFlowsPreferences" -> "WikiPageFlowsAccountapi": "PUT /api/account/preferences с rev"
"WikiPageFlowsAccount" -> "WikiPageFlowsAccountapi": "Читает /api/account, обновляет preferences и sessions"
"WikiPageFlowsPreferences" -> "WikiPageFlowsLocal": "Сохранить видимость подсказок в браузере"
"WikiPageFlowsAccount" -> "WikiPageFlowsLocal": "Включает и сбрасывает подсказки"
"WikiPageFlowsAccountapi" -> "WikiPageFlowsWikiDatabase": "Настройки, состояние сессий и роль"
`;case`wikiv_sessions`:return`direction: down

"WikiPageFlowsAccount": {
  label: "Аккаунт"
}
"WikiPageFlowsSessions": {
  label: "Сеансы YourWiki"
}
"WikiPageFlowsSso": {
  label: "Вход через YourSpace или OIDC"
}
"WikiPageFlowsAccountapi": {
  label: "Сессии, предпочтения, профиль"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsAccount" -> "WikiPageFlowsSessions": "Открыть сеансы"
"WikiPageFlowsSessions" -> "WikiPageFlowsSso": "Возвращается ко входу после отзыва текущей сессии"
"WikiPageFlowsSessions" -> "WikiPageFlowsAccountapi": "Читает и отзывает собственные сеансы"
"WikiPageFlowsAccount" -> "WikiPageFlowsAccountapi": "Читает /api/account, обновляет preferences и sessions"
"WikiPageFlowsAccountapi" -> "WikiPageFlowsWikiDatabase": "Настройки, состояние сессий и роль"
`;case`wikiv_identity`:return`direction: down

"WikiPageFlowsAccount": {
  label: "Аккаунт"
}
"WikiPageFlowsIdentity": {
  label: "Личная связь Google"
}
"WikiPageFlowsIdentityCallback": {
  label: "Возврат личной привязки Google"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsAccount" -> "WikiPageFlowsIdentity": "Открыть личную интеграцию по условиям"
"WikiPageFlowsIdentity" -> "WikiPageFlowsIdentityCallback": "Браузер возвращается после Google OAuth"
"WikiPageFlowsIdentity" -> "WikiPageFlowsDriveapi": "Читает личную привязку, начинает или отключает её"
"WikiPageFlowsIdentityCallback" -> "WikiPageFlowsDriveapi": "POST /identity/complete и /identity/result"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
"WikiPageFlowsGoogleProvider" -> "WikiPageFlowsIdentityCallback": "OAuth redirect личной привязки"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
`;case`wikiv_driveFiles`:return`direction: down

"WikiPageFlowsDrive": {
  label: "Google Drive"
}
"WikiPageFlowsDriveFiles": {
  label: "Просмотр и импорт файлов Google"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}
"WikiPageFlowsRcloneProvider": {
  label: "rclone backend"
}

"WikiPageFlowsDrive" -> "WikiPageFlowsDriveFiles": "Открывает вложенную панель при наличии возможности"
"WikiPageFlowsDriveFiles" -> "WikiPageFlowsDriveapi": "Просмотр источника и импорт"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveapi": "Настраивает и проверяет Google Drive"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsRcloneProvider": "Каталог и файловые операции при rclone backend"
`;case`wikiv_driveOperations`:return`direction: down

"WikiPageFlowsDrive": {
  label: "Google Drive"
}
"WikiPageFlowsDriveOperations": {
  label: "Операции с файлами Google"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}

"WikiPageFlowsDrive" -> "WikiPageFlowsDriveOperations": "Открывает вложенную панель при наличии возможности"
"WikiPageFlowsDriveOperations" -> "WikiPageFlowsDriveapi": "Создание, перемещение и переименование"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveapi": "Настраивает и проверяет Google Drive"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
`;case`wikiv_driveAccess`:return`direction: down

"WikiPageFlowsDrive": {
  label: "Google Drive"
}
"WikiPageFlowsTrash": {
  label: "Корзина"
}
"WikiPageFlowsDriveAccess": {
  label: "Права и корзина Google"
}
"WikiPageFlowsDriveapi": {
  label: "OAuth, файловые провайдеры, импорт и доставка"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsGoogleProvider": {
  label: "Google Identity и Drive"
}

"WikiPageFlowsDrive" -> "WikiPageFlowsDriveAccess": "Открывает вложенную панель при наличии возможности"
"WikiPageFlowsDriveAccess" -> "WikiPageFlowsDriveapi": "Права и корзина Google"
"WikiPageFlowsDrive" -> "WikiPageFlowsDriveapi": "Настраивает и проверяет Google Drive"
"WikiPageFlowsTrash" -> "WikiPageFlowsDriveapi": "Статус операций удаления и восстановления Google"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsWikiDatabase": "Подключения, привязки источников, очереди и статусы"
"WikiPageFlowsDriveapi" -> "WikiPageFlowsGoogleProvider": "Аутентификация и операции Google там, где включены"
`;case`wikiv_discussion`:return`direction: down

"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsDiscussion": {
  label: "Комментарии и предложения"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSidebar" -> "WikiPageFlowsDiscussion": "Открыть обсуждения"
"WikiPageFlowsDiscussion" -> "WikiPageFlowsParity": "Открыть обсуждения через API Wiki"
"WikiPageFlowsSidebar" -> "WikiPageFlowsParity": "Обсуждения, участники, вложения и AI"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
`;case`wikiv_contributors`:return`direction: down

"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsContributors": {
  label: "Участники документа"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSidebar" -> "WikiPageFlowsContributors": "Показать участников"
"WikiPageFlowsContributors" -> "WikiPageFlowsParity": "Показать участников через API Wiki"
"WikiPageFlowsSidebar" -> "WikiPageFlowsParity": "Обсуждения, участники, вложения и AI"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
`;case`wikiv_attachments`:return`direction: down

"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsAttachments": {
  label: "Вложения"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsSidebar" -> "WikiPageFlowsAttachments": "Открыть вложения"
"WikiPageFlowsAttachments" -> "WikiPageFlowsParity": "Открыть вложения через API Wiki"
"WikiPageFlowsSidebar" -> "WikiPageFlowsParity": "Обсуждения, участники, вложения и AI"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiBlobs": "Графы, вложения и данные PDF"
`;case`wikiv_aiSummary`:return`direction: down

"WikiPageFlowsSidebar": {
  label: "Боковая панель файла"
}
"WikiPageFlowsAiSummary": {
  label: "Сводка AI"
}
"WikiPageFlowsParity": {
  label: "Графы, PDF, обсуждения, вложения и AI"
}
"WikiPageFlowsConfiguredAi": {
  label: "Настроенный AI-провайдер"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsSidebar" -> "WikiPageFlowsAiSummary": "Показать сводку при доступности провайдера"
"WikiPageFlowsAiSummary" -> "WikiPageFlowsParity": "Показать сводку при доступности провайдера через API Wiki"
"WikiPageFlowsSidebar" -> "WikiPageFlowsParity": "Обсуждения, участники, вложения и AI"
"WikiPageFlowsParity" -> "WikiPageFlowsConfiguredAi": "Отправляет разрешённый извлечённый текст на сводку"
"WikiPageFlowsParity" -> "WikiPageFlowsWikiDatabase": "Обсуждения, описание вложений, слои PDF и ревизии"
`;case`wikiv_historyPreview`:return`direction: down

"WikiPageFlowsHistory": {
  label: "Версии и восстановление"
}
"WikiPageFlowsHistoryPreview": {
  label: "Предпросмотр исторической версии"
}
"WikiPageFlowsHistoryapi": {
  label: "История, подготовка и восстановление версий"
}
"WikiPageFlowsConverter": {
  label: "Очередь и подготовка предпросмотра"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}

"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryPreview": "Открыть предпросмотр"
"WikiPageFlowsHistoryPreview" -> "WikiPageFlowsHistoryapi": "Открыть предпросмотр через API истории"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryapi": "Метаданные, оригинал, предпросмотр, архив, восстановление"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsConverter": "Готовит предпросмотр выбранной исторической версии"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiBlobs": "Версии и артефакты"
"WikiPageFlowsConverter" -> "WikiPageFlowsWikiBlobs": "Читает разрешённый источник и сохраняет артефакты"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiDatabase": "Версии, политика и задания восстановления"
"WikiPageFlowsConverter" -> "WikiPageFlowsWikiDatabase": "Обновляет состояние задания и публикует манифест"
`;case`wikiv_historyRestore`:return`direction: down

"WikiPageFlowsHistory": {
  label: "Версии и восстановление"
}
"WikiPageFlowsHistoryRestore": {
  label: "Восстановление версии"
}
"WikiPageFlowsDocument": {
  label: "Оболочка документа"
}
"WikiPageFlowsHistoryapi": {
  label: "История, подготовка и восстановление версий"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryRestore": "Восстановить версию"
"WikiPageFlowsHistoryRestore" -> "WikiPageFlowsDocument": "Перечитывает документ после подтверждённой ревизии"
"WikiPageFlowsHistoryRestore" -> "WikiPageFlowsHistoryapi": "Восстановить версию через API истории"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryapi": "Метаданные, оригинал, предпросмотр, архив, восстановление"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiDatabase": "Версии, политика и задания восстановления"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiBlobs": "Версии и артефакты"
`;case`wikiv_historyImport`:return`direction: down

"WikiPageFlowsHistory": {
  label: "Версии и восстановление"
}
"WikiPageFlowsHistoryImport": {
  label: "Импорт истории"
}
"WikiPageFlowsHistoryapi": {
  label: "История, подготовка и восстановление версий"
}
"WikiPageFlowsWikiDatabase": {
  label: "SQLite метаданных, ACL и заданий"
}
"WikiPageFlowsWikiBlobs": {
  label: "BlobStore оригиналов и артефактов"
}

"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryImport": "Импортировать архив версий"
"WikiPageFlowsHistoryImport" -> "WikiPageFlowsHistoryapi": "Импортировать архив версий через API истории"
"WikiPageFlowsHistory" -> "WikiPageFlowsHistoryapi": "Метаданные, оригинал, предпросмотр, архив, восстановление"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiDatabase": "Версии, политика и задания восстановления"
"WikiPageFlowsHistoryapi" -> "WikiPageFlowsWikiBlobs": "Версии и артефакты"
`;case`yourdash_pages_source_setup`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourdashFrontend": {
  label: "Страницы портала и аналитики"

  "Screens": {
    label: "Рабочие страницы YourDash"

    "SourceSetup": {
      label: "Источники автономной установки · /admin"
    }
    "Gantt": {
      label: "Гант · /gant"
    }
  }
}
"YourdashGateway": {
  label: "Fastify gateway"

  "PageAccess": {
    label: "Маршрут и допуск страницы"
  }
  "TicketReads": {
    label: "API рабочих тикетов"
  }
}

"YourdashFrontend"."Screens"."SourceSetup" -> "YourdashGateway"."PageAccess": "Standalone: проверяет сеанс и локальную роль admin"
"YourdashFrontend"."Screens"."SourceSetup" -> "YourdashGateway"."TicketReads": "Сохранённые снимки читаются через общие API тикетов"
"YourdashFrontend"."Screens"."SourceSetup" -> "YourdashFrontend"."Screens"."Gantt": "Рабочее пространство → /gant"
"YourdashFrontend"."Screens"."Gantt" -> "YourdashGateway"."TicketReads": "GET tickets с TQL, детали и status-history"
`;case`yourdash_pages_activity`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "Screens": {
      label: "Рабочие страницы YourDash"

      "Nav": {
        label: "Портал и продуктовая навигация"
      }
      "Activity": {
        label: "Активность · /activity"
      }
      "ActivityCell": {
        label: "Детали клетки рабочей активности"
      }
    }
  }
  "Gateway": {
    label: "Fastify gateway"

    "Activity": {
      label: "Вычисление активности"
    }
    "Delegation": {
      label: "Подписанные запросы в YourTask"
    }
  }
}
"Yourtask": {
  label: "YourTask"

  "ApiIntegration": {
    label: "Делегирование и продуктовые API"
  }
}

"Yourdash"."Frontend"."Screens"."Nav" -> "Yourdash"."Frontend"."Screens"."Activity": "Активность: /activity"
"Yourdash"."Frontend"."Screens"."Activity" -> "Yourdash"."Frontend"."Screens"."ActivityCell": "Открытие клетки из данных ответа"
"Yourdash"."Frontend"."Screens"."Activity" -> "Yourdash"."Gateway"."Activity": "GET /api/yourtask/activity?from&to"
"Yourdash"."Gateway"."Activity" -> "Yourdash"."Gateway"."Delegation": "Тикеты и история статусов"
"Yourdash"."Gateway"."Delegation" -> "Yourtask"."ApiIntegration": "Подписанные directory/work запросы"
`;case`yourdash_pages_board`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "Screens": {
      label: "Рабочие страницы YourDash"

      "Nav": {
        label: "Портал и продуктовая навигация"
      }
      "Board": {
        label: "Доска · /board"
      }
    }
  }
  "Gateway": {
    label: "Fastify gateway"

    "TicketReads": {
      label: "API рабочих тикетов"
    }
    "Delegation": {
      label: "Подписанные запросы в YourTask"
    }
  }
}
"Yourtask": {
  label: "YourTask"

  "ApiIntegration": {
    label: "Делегирование и продуктовые API"
  }
}

"Yourdash"."Frontend"."Screens"."Nav" -> "Yourdash"."Frontend"."Screens"."Board": "Доска: /board"
"Yourdash"."Frontend"."Screens"."Board" -> "Yourdash"."Gateway"."TicketReads": "GET tickets с TQL, детали и status-history для полных записей"
"Yourdash"."Gateway"."TicketReads" -> "Yourdash"."Gateway"."Delegation": "Подпись заявления work:read от текущего пользователя"
"Yourdash"."Gateway"."Delegation" -> "Yourtask"."ApiIntegration": "Подписанные directory/work запросы"
`;case`yourdash_pages_dashboard`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "Screens": {
      label: "Рабочие страницы YourDash"

      "Nav": {
        label: "Портал и продуктовая навигация"
      }
      "Dash": {
        label: "Дашборды · /dash"
      }
    }
  }
  "Gateway": {
    label: "Fastify gateway"

    "TicketReads": {
      label: "API рабочих тикетов"
    }
    "Delegation": {
      label: "Подписанные запросы в YourTask"
    }
  }
}
"Yourtask": {
  label: "YourTask"

  "ApiIntegration": {
    label: "Делегирование и продуктовые API"
  }
}

"Yourdash"."Frontend"."Screens"."Nav" -> "Yourdash"."Frontend"."Screens"."Dash": "Дашборды: /dash"
"Yourdash"."Frontend"."Screens"."Dash" -> "Yourdash"."Gateway"."TicketReads": "GET tickets и status-history по кнопке"
"Yourdash"."Gateway"."TicketReads" -> "Yourdash"."Gateway"."Delegation": "Подпись заявления work:read от текущего пользователя"
"Yourdash"."Gateway"."Delegation" -> "Yourtask"."ApiIntegration": "Подписанные directory/work запросы"
`;case`yourdash_pages_gantt`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "Screens": {
      label: "Рабочие страницы YourDash"

      "Nav": {
        label: "Портал и продуктовая навигация"
      }
      "Gantt": {
        label: "Гант · /gant"
      }
      "Journal": {
        label: "Журнал тикета на рабочем Ганте"
      }
    }
  }
  "Gateway": {
    label: "Fastify gateway"

    "TicketReads": {
      label: "API рабочих тикетов"
    }
    "Delegation": {
      label: "Подписанные запросы в YourTask"
    }
  }
}
"Yourtask": {
  label: "YourTask"

  "ApiIntegration": {
    label: "Делегирование и продуктовые API"
  }
}

"Yourdash"."Frontend"."Screens"."Nav" -> "Yourdash"."Frontend"."Screens"."Gantt": "Гант: /gant"
"Yourdash"."Frontend"."Screens"."Gantt" -> "Yourdash"."Frontend"."Screens"."Journal": "Действие История в строке с полным доступом"
"Yourdash"."Frontend"."Screens"."Gantt" -> "Yourdash"."Gateway"."TicketReads": "GET tickets с TQL, детали и status-history"
"Yourdash"."Frontend"."Screens"."Journal" -> "Yourdash"."Gateway"."TicketReads": "GET /api/yourtask/tickets/:key/history"
"Yourdash"."Gateway"."TicketReads" -> "Yourdash"."Gateway"."Delegation": "Подпись заявления work:read от текущего пользователя"
"Yourdash"."Gateway"."Delegation" -> "Yourtask"."ApiIntegration": "Подписанные directory/work запросы"
`;case`yourdash_pages_profile`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "Screens": {
      label: "Рабочие страницы YourDash"

      "Nav": {
        label: "Портал и продуктовая навигация"
      }
      "Account": {
        label: "Профиль · /profile"
      }
      "SessionPanel": {
        label: "Сеансы в рабочем профиле"
      }
    }
  }
  "Preferences": {
    label: "Параметры вкладки и браузера"
  }
  "Gateway": {
    label: "Fastify gateway"

    "SessionReads": {
      label: "API собственных сеансов"
    }
  }
  "Sessions": {
    label: "Хранилище сессий установки"
  }
}
"Yourspace": {
  label: "YourSpace"

  "AppProfile": {
    label: "Профиль человека"
  }
}

"Yourdash"."Frontend"."Screens"."Nav" -> "Yourdash"."Frontend"."Screens"."Account": "Аватар: /profile"
"Yourdash"."Frontend"."Screens"."Account" -> "Yourdash"."Frontend"."Screens"."SessionPanel": "Показывает сеансы и действия"
"Yourdash"."Frontend"."Screens"."Account" -> "Yourdash"."Preferences": "Язык, тема, движение, подсказки"
"Yourdash"."Frontend"."Screens"."Account" -> "Yourdash"."Gateway"."SessionReads": "POST /auth/logout из нативной формы"
"Yourdash"."Frontend"."Screens"."SessionPanel" -> "Yourdash"."Gateway"."SessionReads": "GET sessions, POST revoke"
"Yourdash"."Gateway"."SessionReads" -> "Yourdash"."Sessions": "Список и отзыв сеансов своего subject"
"Yourdash"."Frontend"."Screens"."Account" -> "Yourspace"."AppProfile": "Открывает собственный профиль"
`;case`yourdash_pages_directory`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Frontend": {
    label: "Страницы портала и аналитики"

    "DemoPages": {
      label: "Демо и автономный YourDash"

      "Shell": {
        label: "Переключение демо-экранов"
      }
    }
    "Screens": {
      label: "Рабочие страницы YourDash"

      "Nav": {
        label: "Портал и продуктовая навигация"
      }
      "People": {
        label: "Справочник · /directory"
      }
    }
  }
  "Gateway": {
    label: "Fastify gateway"

    "PeopleReads": {
      label: "API справочника"
    }
    "Delegation": {
      label: "Подписанные запросы в YourTask"
    }
  }
}
"Yourspace": {
  label: "YourSpace"

  "App": {
    label: "Fastify и серверные страницы"

    "Profile": {
      label: "Профиль человека"
    }
    "Directory": {
      label: "Каталог, маскирование и импорт"
    }
  }
}
"Yourtask": {
  label: "YourTask"

  "ApiIntegration": {
    label: "Делегирование и продуктовые API"
  }
}

"Yourdash"."Frontend"."Screens"."Nav" -> "Yourdash"."Frontend"."Screens"."People": "Справочник: /directory"
"Yourdash"."Frontend"."DemoPages"."Shell" -> "Yourdash"."Frontend"."Screens"."People": "Справочник в защищённом демо: рабочий /directory"
"Yourdash"."Frontend"."Screens"."People" -> "Yourdash"."Gateway"."PeopleReads": "GET /api/directory/people с expanded и метаданными зрителя"
"Yourdash"."Gateway"."PeopleReads" -> "Yourdash"."Gateway"."Delegation": "people:read определяет область зрителя в YourTask"
"Yourdash"."Gateway"."PeopleReads" -> "Yourspace"."App"."Directory": "Читает защищённый каталог, профили и маски"
"Yourdash"."Frontend"."Screens"."People" -> "Yourspace"."App"."Profile": "Открывает центральный профиль видимого участника"
"Yourspace"."App"."Profile" -> "Yourspace"."App"."Directory": "Загрузка и маскирование профиля"
"Yourdash"."Gateway"."Delegation" -> "Yourtask"."ApiIntegration": "Подписанные directory/work запросы"
`;case`wiki_api_login`:return`direction: right

"Colleague": {
  label: "Участник команды"
}
"YourwikiServer": {
  label: "Fastify API"
}
"YourspaceAppOidc": {
  label: "OIDC и делегированные токены"
}

"Colleague" -> "YourwikiServer": "Открывает /API без сеанса"
"YourwikiServer" -> "Colleague": "Предлагает войти с возвратом на /API"
"Colleague" -> "YourspaceAppOidc": "Проходит вход у провайдера"
"Colleague" -> "YourwikiServer": "Браузер следует на callback с кодом"
"YourwikiServer" -> "YourspaceAppOidc": "Обменивает код и проверяет идентичность"
"Colleague" -> "YourwikiServer": "Возвращается на /API с сеансом Wiki"
"YourwikiServer" -> "Colleague": "200 и форма для суперадминистратора, 403 для участника"
`;case`local_api_keys`:return`direction: right

"Yourdash": {
  label: "YourDash"

  "Gateway": {
    label: "Fastify gateway"
  }
}
"Yourspace": {
  label: "YourSpace"

  "App": {
    label: "Fastify и серверные страницы"
  }
}
"Yourtask": {
  label: "YourTask"

  "Api": {
    label: "Fastify API"
  }
}
"Yourwiki": {
  label: "YourWiki"

  "Server": {
    label: "Fastify API"
  }
}
"AccessSdk": {
  label: "Шаблоны SDK в сборке продукта"

  "Keys": {
    label: "Форма управления ключами"
  }
}

"Yourspace"."App" -> "Yourtask"."Api": "profile-org:read, viewer и target"
"Yourtask"."Api" -> "Yourspace"."App": "[...]"
"Yourtask"."Api" -> "Yourwiki"."Server": "Приватные метаданные от имени участника"
"Yourwiki"."Server" -> "Yourspace"."App": "[...]"
"Yourdash"."Gateway" -> "Yourspace"."App": "[...]"
"Yourdash"."Gateway" -> "Yourtask"."Api": "Подписанные directory/work запросы"
"Yourspace"."App" -> "AccessSdk"."Keys": "Использует на /API"
"Yourtask"."Api" -> "AccessSdk"."Keys": "Использует на /API"
"Yourwiki"."Server" -> "AccessSdk"."Keys": "Использует на /API"
"Yourdash"."Gateway" -> "AccessSdk"."Keys": "Использует на /API"
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};