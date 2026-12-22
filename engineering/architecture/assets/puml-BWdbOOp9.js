var e=e=>{switch(e){case`index`:return`@startuml
title "Экосистема четырёх подтверждённых продуктов"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourdash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourspace>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourtask>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Smtp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourwiki>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Google>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OfficeEngine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Rclone>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "==YourDash\\n\\nReact-клиенты страниц и Fastify gateway. Канонические данные задач приходят из YourTask." <<Yourdash>> as Yourdash
rectangle "==YourSpace\\n\\nОдин аккаунт, OIDC, общий каталог. Node + Fastify, серверный HTML. Источник: ../YourSpace/src/app.ts, buildApp." <<Yourspace>> as Yourspace
rectangle "==YourTask\\n\\nReact SPA и Fastify API, общий каталог из Space, задачи и пространства в собственной БД." <<Yourtask>> as Yourtask
rectangle "==SMTP доставки писем\\n\\nОпциональная отправка восстановления и уведомлений." <<Smtp>> as Smtp
rectangle "==YourWiki\\n\\nReact web, Fastify API, локальная ACL, SQLite или PostgreSQL и файловые провайдеры." <<Yourwiki>> as Yourwiki
rectangle "==Google Identity / Drive\\n\\nОпциональные интеграции. Конфигурация и поведение подтверждены исходниками, доступность внешнего сервиса здесь не проверялась." <<Google>> as Google
rectangle "==Офисный движок\\n\\nOnlyOffice / Collabora выбираются конфигурацией Wiki, полнота режима определяется его настройками." <<OfficeEngine>> as OfficeEngine
rectangle "==rclone / файловый backend\\n\\nПровайдер Wiki. Конкретный remote и облачная доступность этой картой не установлены." <<Rclone>> as Rclone

Colleague .[#8D8D8D,thickness=2].> Yourspace : <color:#8D8D8D>[...]
Colleague .[#8D8D8D,thickness=2].> Yourtask : <color:#8D8D8D>Работает с задачами и пространствами
Yourspace .[#8D8D8D,thickness=2].> Yourtask : <color:#8D8D8D>profile-org:read, viewer и target
Yourtask .[#8D8D8D,thickness=2].> Yourspace : <color:#8D8D8D>[...]
Colleague .[#8D8D8D,thickness=2].> Yourwiki : <color:#8D8D8D>Открывает документы
Yourtask .[#8D8D8D,thickness=2].> Yourwiki : <color:#8D8D8D>Приватные метаданные от имени участника
Yourwiki .[#8D8D8D,thickness=2].> Yourspace : <color:#8D8D8D>[...]
Colleague .[#8D8D8D,thickness=2].> Yourdash : <color:#8D8D8D>[...]
Yourdash .[#8D8D8D,thickness=2].> Yourspace : <color:#8D8D8D>[...]
Yourdash .[#8D8D8D,thickness=2].> Yourtask : <color:#8D8D8D>[...]
Yourdash .[#8D8D8D,thickness=2].> Yourwiki : <color:#8D8D8D>Переключатель сервиса: YourWiki
Yourspace .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>[...]
Yourwiki .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>Drive API и права исходника
Yourspace .[#8D8D8D,thickness=2].> Smtp : <color:#8D8D8D>[...]
Yourwiki .[#8D8D8D,thickness=2].> OfficeEngine : <color:#8D8D8D>Сессия редактирования
Yourwiki .[#8D8D8D,thickness=2].> Rclone : <color:#8D8D8D>Обмен с файловым провайдером
@enduml
`;case`yourspace`:return`@startuml
title "YourSpace — аккаунт и профиль"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourwiki>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourdash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMap>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceApp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceBackup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAssets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Google>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Smtp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AccessSdk>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "==YourWiki\\n\\nReact web, Fastify API, локальная ACL, SQLite или PostgreSQL и файловые провайдеры." <<Yourwiki>> as Yourwiki
rectangle "==YourDash\\n\\nReact-клиенты страниц и Fastify gateway. Канонические данные задач приходят из YourTask." <<Yourdash>> as Yourdash
rectangle "==YourTask · пользовательские страницы" <<YourtaskPageMap>> as YourtaskPageMap
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==Fastify и серверные страницы\\n<size:10>[TypeScript / Fastify]</size>" <<YourspaceApp>> as YourspaceApp
  rectangle "==Резервное копирование" <<YourspaceBackup>> as YourspaceBackup
  rectangle "==Локальные CSS и JS" <<YourspaceAssets>> as YourspaceAssets
  rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase
}
rectangle "==Google Identity / Drive\\n\\nОпциональные интеграции. Конфигурация и поведение подтверждены исходниками, доступность внешнего сервиса здесь не проверялась." <<Google>> as Google
rectangle "==SMTP доставки писем\\n\\nОпциональная отправка восстановления и уведомлений." <<Smtp>> as Smtp
rectangle "==Шаблоны SDK в сборке продукта" <<AccessSdk>> as AccessSdk
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
}

Colleague .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>Входит и открывает профиль
Yourwiki .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>[...]
Yourdash .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>[...]
YourtaskPageMap .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>Переход к YourSpace и обмен кода OIDC
YourspaceApp .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>[...]
YourspaceApp .[#8D8D8D,thickness=2].> YourspaceAssets : <color:#8D8D8D>Выдача /static
YourspaceBackup .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Снимок и восстановление
YourspaceApp .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>[...]
YourspaceApp .[#8D8D8D,thickness=2].> Smtp : <color:#8D8D8D>[...]
YourspaceApp .[#8D8D8D,thickness=2].> AccessSdk : <color:#8D8D8D>Использует на /API
YourspaceApp .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>profile-org:read, viewer и target
Yourdash .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
YourtaskApiIntegration .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>Обмен токена на audience yourwiki
YourtaskApiIntegration .[#8D8D8D,thickness=2].> Yourwiki : <color:#8D8D8D>Приватные метаданные от имени участника
Yourwiki .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>Drive API и права исходника
@enduml
`;case`yourspace_profile`:return`@startuml
title "YourSpace — открытие профиля"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourspaceAppProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppTaskOrg>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppHtml>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Профиль человека\\n\\nGET /people/:id → Context.require → loadProfile → Profiles.profile → profilePage." <<YourspaceAppProfile>> as YourspaceAppProfile
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==Клиент оргданных YourTask\\n\\nПодпись Ed25519 с viewer и target, тайм-аут, отказ раскрывать телефон при ошибке." <<YourspaceAppTaskOrg>> as YourspaceAppTaskOrg
rectangle "==HTML, локализация и навигация" <<YourspaceAppHtml>> as YourspaceAppHtml
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase
rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration

YourspaceAppProfile .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require на каждом запросе
YourspaceAppProfile .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Загрузка и маскирование профиля
YourspaceAppProfile .[#8D8D8D,thickness=2].> YourspaceAppTaskOrg : <color:#8D8D8D>Опциональные оргданные
YourspaceAppProfile .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>Серверный HTML
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
YourspaceAppDirectory .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Профили и журнал просмотра
YourspaceAppTaskOrg .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>profile-org:read, viewer и target
@enduml
`;case`yourtask`:return`@startuml
title "YourTask — пространства и задачи"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourdash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMap>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWeb>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskAttachments>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AccessSdk>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServerLinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "==YourDash\\n\\nReact-клиенты страниц и Fastify gateway. Канонические данные задач приходят из YourTask." <<Yourdash>> as Yourdash
rectangle "==YourTask · пользовательские страницы" <<YourtaskPageMap>> as YourtaskPageMap
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==React SPA\\n<size:10>[React / React Router / TanStack Query]</size>" <<YourtaskWeb>> as YourtaskWeb
  rectangle "==Fastify API" <<YourtaskApi>> as YourtaskApi
  rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase
  rectangle "==Хранилище вложений" <<YourtaskAttachments>> as YourtaskAttachments
}
rectangle "==Шаблоны SDK в сборке продукта" <<AccessSdk>> as AccessSdk
rectangle "YourWiki" <<Yourwiki>> as Yourwiki {
  skinparam RectangleBorderColor<<Yourwiki>> #3b82f6
  skinparam RectangleFontColor<<Yourwiki>> #3b82f6
  skinparam RectangleBorderStyle<<Yourwiki>> dashed

  rectangle "==Метаданные для внешних продуктов" <<YourwikiServerLinked>> as YourwikiServerLinked
}
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
  rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
}

Colleague .[#8D8D8D,thickness=2].> YourtaskWeb : <color:#8D8D8D>Работает с задачами и пространствами
Yourdash .[#8D8D8D,thickness=2].> YourtaskWeb : <color:#8D8D8D>Переключатель сервиса: YourTask
Yourdash .[#8D8D8D,thickness=2].> YourtaskApi : <color:#8D8D8D>Подписанные directory/work запросы
YourtaskPageMap .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMap .[#8D8D8D,thickness=2].> YourtaskAttachments : <color:#8D8D8D>Читает и сохраняет содержимое вложений по правам
YourtaskWeb .[#8D8D8D,thickness=2].> YourtaskApi : <color:#8D8D8D>[...]
YourtaskApi .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>[...]
YourtaskApi .[#8D8D8D,thickness=2].> YourtaskAttachments : <color:#8D8D8D>Вложения через API
YourtaskApi .[#8D8D8D,thickness=2].> AccessSdk : <color:#8D8D8D>Использует на /API
YourtaskApi .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>[...]
Yourdash .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>[...]
YourtaskPageMap .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Переход к YourSpace и обмен кода OIDC
YourtaskApi .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Общий справочник и события
Yourdash .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>[...]
YourtaskApi .[#8D8D8D,thickness=2].> YourwikiServerLinked : <color:#8D8D8D>Приватные метаданные от имени участника
YourwikiServerLinked .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Приватная introspection для токена YourTask
@enduml
`;case`yourtask_role_assignment`:return`@startuml
title "YourTask · Назначение ролей"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskWebRoles>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiRoles>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiChecks>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "React SPA" <<YourtaskWeb>> as YourtaskWeb {
  skinparam RectangleBorderColor<<YourtaskWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskWeb>> dashed

  rectangle "==Люди и роли\\n\\nВыбор пространства, список участников, несколько ролей на человека и проверка права на конкретной карточке." <<YourtaskWebRoles>> as YourtaskWebRoles
}
rectangle "Fastify API" <<YourtaskApi>> as YourtaskApi {
  skinparam RectangleBorderColor<<YourtaskApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskApi>> dashed

  rectangle "==Назначение ролей\\n\\nСверяет актуальные роли с ожидаемыми. Проверяет старшинство, область полномочий и доступ к защищённым пространствам." <<YourtaskApiRoles>> as YourtaskApiRoles
  rectangle "==OIDC, cookie-сессия и права" <<YourtaskApiAuth>> as YourtaskApiAuth
  rectangle "==Эффективные права\\n\\nСобирает действующие назначения в выбранном пространстве. Права складываются в разрешённой области." <<YourtaskApiChecks>> as YourtaskApiChecks
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskWebRoles .[#8D8D8D,thickness=2].> YourtaskApiRoles : <color:#8D8D8D>GET и PUT /api/v1/access/roles
YourtaskApiRoles .[#8D8D8D,thickness=2].> YourtaskApiAuth : <color:#8D8D8D>Кто меняет назначения
YourtaskApiRoles .[#8D8D8D,thickness=2].> YourtaskApiChecks : <color:#8D8D8D>Кем и где можно управлять
YourtaskApiRoles .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Атомарная запись изменений
YourtaskApiChecks .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Политика пространства и действующие роли
@enduml
`;case`yourtask_lane_creation`:return`@startuml
title "YourTask · От ячейки доски до карточки"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskWebBoard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebLane>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebDrawer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiBoards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiTickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiChecks>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "React SPA" <<YourtaskWeb>> as YourtaskWeb {
  skinparam RectangleBorderColor<<YourtaskWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskWeb>> dashed

  rectangle "==Страница доски\\n\\nProtected → useMe → BoardPage → useBoard → BoardScreen. Источник, runtime-проверка описана отдельно." <<YourtaskWebBoard>> as YourtaskWebBoard
  rectangle "==Создание в дорожке\\n\\nФорма получает выбранную колонку и параметры дорожки. При необходимости предлагает стартовый статус." <<YourtaskWebLane>> as YourtaskWebLane
  rectangle "==Карточка поверх доски\\n\\nУ карточки один адрес для панели и полной страницы. Вариант определяет контекст перехода." <<YourtaskWebDrawer>> as YourtaskWebDrawer
}
rectangle "Fastify API" <<YourtaskApi>> as YourtaskApi {
  skinparam RectangleBorderColor<<YourtaskApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskApi>> dashed

  rectangle "==Загрузка доски и фильтр тикетов\\n\\nboardRoutes → boardService.view/load. Проверка видимости доски и прав на выбранные тикеты." <<YourtaskApiBoards>> as YourtaskApiBoards
  rectangle "==Тикеты, дерево, доски и TQL" <<YourtaskApiTickets>> as YourtaskApiTickets
  rectangle "==Эффективные права\\n\\nСобирает действующие назначения в выбранном пространстве. Права складываются в разрешённой области." <<YourtaskApiChecks>> as YourtaskApiChecks
}

YourtaskWebBoard .[#8D8D8D,thickness=2].> YourtaskWebLane : <color:#8D8D8D>Место создания
YourtaskWebBoard .[#8D8D8D,thickness=2].> YourtaskWebDrawer : <color:#8D8D8D>Открытие карточки
YourtaskWebLane .[#8D8D8D,thickness=2].> YourtaskApiBoards : <color:#8D8D8D>POST /api/v1/boards/:id/tickets
YourtaskWebDrawer .[#8D8D8D,thickness=2].> YourtaskApiTickets : <color:#8D8D8D>Содержимое, статус, связи и комментарии
YourtaskApiBoards .[#8D8D8D,thickness=2].> YourtaskApiTickets : <color:#8D8D8D>TQL и full-доступ на карточки
YourtaskApiBoards .[#8D8D8D,thickness=2].> YourtaskApiChecks : <color:#8D8D8D>Условия видимости и перемещения
YourtaskApiTickets .[#8D8D8D,thickness=2].> YourtaskApiChecks : <color:#8D8D8D>Доступ к карточке и отдельным действиям
@enduml
`;case`yourtask_access_upgrade`:return`@startuml
title "YourTask · Первый запуск и последующие изменения прав"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskApiRoles>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiBootstrap>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiChecks>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Fastify API" <<YourtaskApi>> as YourtaskApi {
  skinparam RectangleBorderColor<<YourtaskApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskApi>> dashed

  rectangle "==Назначение ролей\\n\\nСверяет актуальные роли с ожидаемыми. Проверяет старшинство, область полномочий и доступ к защищённым пространствам." <<YourtaskApiRoles>> as YourtaskApiRoles
  rectangle "==Обновление данных при запуске\\n\\nСначала миграции выбранной базы, затем однократный перенос защиты пространств и прежних выдач руководителей." <<YourtaskApiBootstrap>> as YourtaskApiBootstrap
  rectangle "==Эффективные права\\n\\nСобирает действующие назначения в выбранном пространстве. Права складываются в разрешённой области." <<YourtaskApiChecks>> as YourtaskApiChecks
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskApiRoles .[#8D8D8D,thickness=2].> YourtaskApiChecks : <color:#8D8D8D>Кем и где можно управлять
YourtaskApiBootstrap .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Изменения схемы и отметки переноса
YourtaskApiRoles .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Атомарная запись изменений
YourtaskApiChecks .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Политика пространства и действующие роли
@enduml
`;case`yourtask_spaces`:return`@startuml
title "YourTask — загрузка пространств"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskWebBoard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebSpaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebLane>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebDrawer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebHooks>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebRoles>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiSpaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "React SPA" <<YourtaskWeb>> as YourtaskWeb {
  skinparam RectangleBorderColor<<YourtaskWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskWeb>> dashed

  rectangle "==Страница доски\\n\\nProtected → useMe → BoardPage → useBoard → BoardScreen. Источник, runtime-проверка описана отдельно." <<YourtaskWebBoard>> as YourtaskWebBoard
  rectangle "==Страница пространств" <<YourtaskWebSpaces>> as YourtaskWebSpaces
  rectangle "==Создание в дорожке\\n\\nФорма получает выбранную колонку и параметры дорожки. При необходимости предлагает стартовый статус." <<YourtaskWebLane>> as YourtaskWebLane
  rectangle "==Карточка поверх доски\\n\\nУ карточки один адрес для панели и полной страницы. Вариант определяет контекст перехода." <<YourtaskWebDrawer>> as YourtaskWebDrawer
  rectangle "==API hooks и обработка загрузки" <<YourtaskWebHooks>> as YourtaskWebHooks
  rectangle "==Люди и роли\\n\\nВыбор пространства, список участников, несколько ролей на человека и проверка права на конкретной карточке." <<YourtaskWebRoles>> as YourtaskWebRoles
}
rectangle "Fastify API" <<YourtaskApi>> as YourtaskApi {
  skinparam RectangleBorderColor<<YourtaskApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskApi>> dashed

  rectangle "==Пространства и шаблоны" <<YourtaskApiSpaces>> as YourtaskApiSpaces
  rectangle "==OIDC, cookie-сессия и права" <<YourtaskApiAuth>> as YourtaskApiAuth
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskWebBoard .[#8D8D8D,thickness=2].> YourtaskWebLane : <color:#8D8D8D>Место создания
YourtaskWebBoard .[#8D8D8D,thickness=2].> YourtaskWebDrawer : <color:#8D8D8D>Открытие карточки
YourtaskWebBoard .[#8D8D8D,thickness=2].> YourtaskWebHooks : <color:#8D8D8D>useMe и useBoard
YourtaskWebSpaces .[#8D8D8D,thickness=2].> YourtaskWebHooks : <color:#8D8D8D>useSpaces и mutation
YourtaskWebHooks .[#8D8D8D,thickness=2].> YourtaskApiSpaces : <color:#8D8D8D>HTTP /api/v1/spaces
YourtaskApiSpaces .[#8D8D8D,thickness=2].> YourtaskApiAuth : <color:#8D8D8D>Доступ к пространству и роль
YourtaskApiSpaces .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Настройки пространства
@enduml
`;case`yourtask_board`:return`@startuml
title "YourTask — загрузка доски"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskWebBoard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskWebHooks>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiBoards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiTickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Страница доски\\n\\nProtected → useMe → BoardPage → useBoard → BoardScreen. Источник, runtime-проверка описана отдельно." <<YourtaskWebBoard>> as YourtaskWebBoard
rectangle "==API hooks и обработка загрузки" <<YourtaskWebHooks>> as YourtaskWebHooks
rectangle "==Загрузка доски и фильтр тикетов\\n\\nboardRoutes → boardService.view/load. Проверка видимости доски и прав на выбранные тикеты." <<YourtaskApiBoards>> as YourtaskApiBoards
rectangle "==OIDC, cookie-сессия и права" <<YourtaskApiAuth>> as YourtaskApiAuth
rectangle "==Тикеты, дерево, доски и TQL" <<YourtaskApiTickets>> as YourtaskApiTickets
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskWebBoard .[#8D8D8D,thickness=2].> YourtaskWebHooks : <color:#8D8D8D>useMe и useBoard
YourtaskWebHooks .[#8D8D8D,thickness=2].> YourtaskApiBoards : <color:#8D8D8D>HTTP /api/v1/boards/:id
YourtaskApiBoards .[#8D8D8D,thickness=2].> YourtaskApiAuth : <color:#8D8D8D>requireAuth и объектные права
YourtaskApiBoards .[#8D8D8D,thickness=2].> YourtaskApiTickets : <color:#8D8D8D>TQL и full-доступ на карточки
YourtaskApiBoards .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Настройки доски, WIP и prefs
YourtaskApiTickets .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Тикеты, права и история
@enduml
`;case`yourwiki`:return`@startuml
title "YourWiki — документы, ACL и интеграции"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourtask>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourdash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiWeb>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Google>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OfficeEngine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Rclone>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AccessSdk>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppApiTokens>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "==YourTask\\n\\nReact SPA и Fastify API, общий каталог из Space, задачи и пространства в собственной БД." <<Yourtask>> as Yourtask
rectangle "==YourDash\\n\\nReact-клиенты страниц и Fastify gateway. Канонические данные задач приходят из YourTask." <<Yourdash>> as Yourdash
rectangle "YourWiki" <<Yourwiki>> as Yourwiki {
  skinparam RectangleBorderColor<<Yourwiki>> #3b82f6
  skinparam RectangleFontColor<<Yourwiki>> #3b82f6
  skinparam RectangleBorderStyle<<Yourwiki>> dashed

  rectangle "==React web и редакторы" <<YourwikiWeb>> as YourwikiWeb
  rectangle "==Fastify API" <<YourwikiServer>> as YourwikiServer
  rectangle "==БД метаданных и ACL · SQLite или PostgreSQL" <<YourwikiDatabase>> as YourwikiDatabase
  rectangle "==Локальные blobs" <<YourwikiBlobs>> as YourwikiBlobs
}
rectangle "==Google Identity / Drive\\n\\nОпциональные интеграции. Конфигурация и поведение подтверждены исходниками, доступность внешнего сервиса здесь не проверялась." <<Google>> as Google
rectangle "==Офисный движок\\n\\nOnlyOffice / Collabora выбираются конфигурацией Wiki, полнота режима определяется его настройками." <<OfficeEngine>> as OfficeEngine
rectangle "==rclone / файловый backend\\n\\nПровайдер Wiki. Конкретный remote и облачная доступность этой картой не установлены." <<Rclone>> as Rclone
rectangle "==Шаблоны SDK в сборке продукта" <<AccessSdk>> as AccessSdk
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
  rectangle "==Внешний API-токен суперадмина" <<YourspaceAppApiTokens>> as YourspaceAppApiTokens
}

Colleague .[#8D8D8D,thickness=2].> YourwikiWeb : <color:#8D8D8D>Открывает документы
Yourtask .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>Приватные метаданные от имени участника
Yourdash .[#8D8D8D,thickness=2].> YourwikiWeb : <color:#8D8D8D>Переключатель сервиса: YourWiki
YourwikiWeb .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>HTTP чтение и изменение документа
YourwikiServer .[#8D8D8D,thickness=2].> YourwikiDatabase : <color:#8D8D8D>[...]
YourwikiServer .[#8D8D8D,thickness=2].> YourwikiBlobs : <color:#8D8D8D>Контент по разрешениям
YourwikiServer .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>Drive API и права исходника
YourwikiServer .[#8D8D8D,thickness=2].> OfficeEngine : <color:#8D8D8D>Сессия редактирования
YourwikiServer .[#8D8D8D,thickness=2].> Rclone : <color:#8D8D8D>Обмен с файловым провайдером
YourwikiServer .[#8D8D8D,thickness=2].> AccessSdk : <color:#8D8D8D>Использует на /API
Yourtask .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>[...]
YourwikiServer .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>[...]
Yourdash .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>[...]
YourwikiServer .[#8D8D8D,thickness=2].> YourspaceAppApiTokens : <color:#8D8D8D>Проверка внешнего токена по операции
@enduml
`;case`yourwiki_document`:return`@startuml
title "YourWiki — чтение документа"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourwikiWebApiClient>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServerLinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServerAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServerDocuments>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Клиент HTTP и session fence" <<YourwikiWebApiClient>> as YourwikiWebApiClient
rectangle "==Метаданные для внешних продуктов" <<YourwikiServerLinked>> as YourwikiServerLinked
rectangle "==Вход через YourSpace или внешний OIDC" <<YourwikiServerAuth>> as YourwikiServerAuth
rectangle "==Документы и проверка доступа" <<YourwikiServerDocuments>> as YourwikiServerDocuments
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
rectangle "==БД метаданных и ACL · SQLite или PostgreSQL" <<YourwikiDatabase>> as YourwikiDatabase
rectangle "==Локальные blobs" <<YourwikiBlobs>> as YourwikiBlobs

YourwikiWebApiClient .[#8D8D8D,thickness=2].> YourwikiServerDocuments : <color:#8D8D8D>HTTP чтение и изменение документа
YourwikiServerDocuments .[#8D8D8D,thickness=2].> YourwikiDatabase : <color:#8D8D8D>Метаданные и ACL
YourwikiServerLinked .[#8D8D8D,thickness=2].> YourwikiDatabase : <color:#8D8D8D>Identity mapping и ACL
YourwikiServerDocuments .[#8D8D8D,thickness=2].> YourwikiBlobs : <color:#8D8D8D>Контент по разрешениям
YourwikiServerAuth .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>OIDC, UserInfo и обновление
YourwikiServerLinked .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Приватная introspection для токена YourTask
@enduml
`;case`yourdash`:return`@startuml
title "YourDash — шлюз каталога и аналитики"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontend>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGateway>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashPreferences>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashSessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AccessSdk>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Yourwiki>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "==Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend
  rectangle "==Fastify gateway" <<YourdashGateway>> as YourdashGateway
  rectangle "==Параметры вкладки и браузера\\n<size:10>[localStorage]</size>" <<YourdashPreferences>> as YourdashPreferences
  rectangle "==Хранилище сессий установки\\n<size:10>[Встроенное или Redis / AES-GCM]</size>" <<YourdashSessions>> as YourdashSessions
}
rectangle "==Шаблоны SDK в сборке продукта" <<AccessSdk>> as AccessSdk
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
}
rectangle "==YourWiki\\n\\nReact web, Fastify API, локальная ACL, SQLite или PostgreSQL и файловые провайдеры." <<Yourwiki>> as Yourwiki
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
  rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
}

Colleague .[#8D8D8D,thickness=2].> YourdashFrontend : <color:#8D8D8D>Смотрит каталог и аналитику
YourdashFrontend .[#8D8D8D,thickness=2].> YourdashGateway : <color:#8D8D8D>[...]
YourdashFrontend .[#8D8D8D,thickness=2].> YourdashPreferences : <color:#8D8D8D>[...]
YourdashGateway .[#8D8D8D,thickness=2].> YourdashFrontend : <color:#8D8D8D>[...]
YourdashGateway .[#8D8D8D,thickness=2].> YourdashSessions : <color:#8D8D8D>[...]
YourdashFrontend .[#8D8D8D,thickness=2].> Yourwiki : <color:#8D8D8D>Переключатель сервиса: YourWiki
YourdashGateway .[#8D8D8D,thickness=2].> AccessSdk : <color:#8D8D8D>Использует на /API
YourdashGateway .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>[...]
Yourwiki .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>[...]
YourdashGateway .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Данные каталога в разрешённой области
YourdashGateway .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
YourtaskApiIntegration .[#8D8D8D,thickness=2].> Yourwiki : <color:#8D8D8D>Приватные метаданные от имени участника
YourtaskApiIntegration .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Обмен токена на audience yourwiki
@enduml
`;case`yourdash_profile`:return`@startuml
title "YourDash — профиль и сеансы"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayRendering>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashPreferences>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashSessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Настройки профиля и сеансов\\n\\nProfile.update меняет локальные настройки, Sessions загружает и отзывает сеансы по API." <<YourdashFrontendProfile>> as YourdashFrontendProfile
rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
  skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
  skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
  skinparam RectangleBorderStyle<<YourdashGateway>> dashed

  rectangle "==Выдача и адаптация HTML" <<YourdashGatewayRendering>> as YourdashGatewayRendering
  rectangle "==OIDC и текущая сессия" <<YourdashGatewayAuth>> as YourdashGatewayAuth
}
rectangle "==Параметры вкладки и браузера\\n<size:10>[localStorage]</size>" <<YourdashPreferences>> as YourdashPreferences
rectangle "==Хранилище сессий установки\\n<size:10>[Встроенное или Redis / AES-GCM]</size>" <<YourdashSessions>> as YourdashSessions
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc

YourdashGatewayAuth .[#8D8D8D,thickness=2].> YourdashSessions : <color:#8D8D8D>Capability cookie и зашифрованный токен
YourdashFrontendProfile .[#8D8D8D,thickness=2].> YourdashPreferences : <color:#8D8D8D>Настройки интерфейса и подсказок
YourdashGatewayAuth .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>OIDC, UserInfo и обновление
YourdashFrontendProfile .[#8D8D8D,thickness=2].> YourdashGateway : <color:#8D8D8D>GET sessions и POST revoke с CSRF
@enduml
`;case`yourdash_directory`:return`@startuml
title "YourDash — загрузка справочника"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashGatewayAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayDelegation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayRendering>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashSessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==OIDC и текущая сессия" <<YourdashGatewayAuth>> as YourdashGatewayAuth
rectangle "==Подписанные запросы в YourTask" <<YourdashGatewayDelegation>> as YourdashGatewayDelegation
rectangle "==Выдача и адаптация HTML" <<YourdashGatewayRendering>> as YourdashGatewayRendering
rectangle "==Живой справочник" <<YourdashFrontendDirectory>> as YourdashFrontendDirectory
rectangle "==Хранилище сессий установки\\n<size:10>[Встроенное или Redis / AES-GCM]</size>" <<YourdashSessions>> as YourdashSessions
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration

YourdashGatewayAuth .[#8D8D8D,thickness=2].> YourdashSessions : <color:#8D8D8D>Capability cookie и зашифрованный токен
YourdashGatewayDelegation .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
@enduml
`;case`integrated_identity_ui`:return`@startuml
title "Встроенный вход и приглашения отдельной установки"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<IntegratedIdentityLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<IntegratedIdentityRegistration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<IntegratedIdentityInvitations>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<IntegratedIdentityAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<IntegratedIdentityIdentityData>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Локальные аккаунты установки" <<IntegratedIdentity>> as IntegratedIdentity {
  skinparam RectangleBorderColor<<IntegratedIdentity>> #3b82f6
  skinparam RectangleFontColor<<IntegratedIdentity>> #3b82f6
  skinparam RectangleBorderStyle<<IntegratedIdentity>> dashed

  rectangle "==Вход и вторая проверка" <<IntegratedIdentityLogin>> as IntegratedIdentityLogin
  rectangle "==Регистрация по приглашению" <<IntegratedIdentityRegistration>> as IntegratedIdentityRegistration
  rectangle "==Локальные аккаунты · /identity/admin" <<IntegratedIdentityInvitations>> as IntegratedIdentityInvitations
  rectangle "==Аккаунт и безопасность" <<IntegratedIdentityAccount>> as IntegratedIdentityAccount
  rectangle "==База аккаунтов установки" <<IntegratedIdentityIdentityData>> as IntegratedIdentityIdentityData
}

Colleague .[#8D8D8D,thickness=2].> IntegratedIdentityLogin : <color:#8D8D8D>Войти в установленный продукт
Colleague .[#8D8D8D,thickness=2].> IntegratedIdentityRegistration : <color:#8D8D8D>Открыть ссылку-приглашение
IntegratedIdentityLogin .[#8D8D8D,thickness=2].> IntegratedIdentityInvitations : <color:#8D8D8D>Администратор провайдера
IntegratedIdentityInvitations .[#8D8D8D,thickness=2].> IntegratedIdentityIdentityData : <color:#8D8D8D>Создать или отозвать приглашение
IntegratedIdentityRegistration .[#8D8D8D,thickness=2].> IntegratedIdentityAccount : <color:#8D8D8D>Открыть свой аккаунт
IntegratedIdentityRegistration .[#8D8D8D,thickness=2].> IntegratedIdentityIdentityData : <color:#8D8D8D>Проверить приглашение и создать аккаунт
@enduml
`;case`wiki_sso_outage`:return`@startuml
title "YourWiki · сбой SSO при открытом редакторе"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourwikiWebApiClient>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AccessSdkWarning>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiWebDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Клиент HTTP и session fence" <<YourwikiWebApiClient>> as YourwikiWebApiClient
rectangle "==Fastify API" <<YourwikiServer>> as YourwikiServer
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
rectangle "==Проверка сеанса и плашка ошибки" <<AccessSdkWarning>> as AccessSdkWarning
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "==Экран документа" <<YourwikiWebDocument>> as YourwikiWebDocument

YourwikiWebApiClient .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>GET /api/session/heartbeat
YourwikiServer .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Проверяет доступность провайдера
YourwikiServer .[#8D8D8D,thickness=2].> YourwikiWebApiClient : <color:#8D8D8D>503 и время окончания сеанса
YourwikiWebApiClient .[#8D8D8D,thickness=2].> AccessSdkWarning : <color:#8D8D8D>Показывает Banner ошибки и оставшееся время
Colleague .[#8D8D8D,thickness=2].> YourwikiWebDocument : <color:#8D8D8D>До истечения срока может сохранить при доступной Wiki
AccessSdkWarning .[#8D8D8D,thickness=2].> YourwikiWebDocument : <color:#8D8D8D>Срок истёк: останавливает запись, оставляет текст для копирования
Colleague .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>После перезагрузки требуется новый вход
@enduml
`;case`yourdash_pages_entry`:return`@startuml
title "YourDash — вход, доступ и выбор оболочки"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensEntry>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayPageAccess>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayPageAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensWaiting>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Вход в маршруты YourDash\\n\\nGET / перенаправляет на /gant. Прямой вход поддерживают шесть маршрутов. YourDash не показывает собственную форму OIDC." <<YourdashFrontendScreensEntry>> as YourdashFrontendScreensEntry
      rectangle "==Портал и продуктовая навигация\\n\\nPortal переключает разрешённые ссылки через pushState и popstate. Демо-маршруты из профиля суперадмина загружает браузер." <<YourdashFrontendScreensNav>> as YourdashFrontendScreensNav
      rectangle "==Ожидание интеграции YourTask\\n\\nСостояние /gant, /board, /dash и /activity для активного пользователя без work-делегирования, если ему не выдана демо-оболочка." <<YourdashFrontendScreensWaiting>> as YourdashFrontendScreensWaiting
    }
    rectangle "Демо и автономный YourDash" <<YourdashFrontendDemoPages>> as YourdashFrontendDemoPages {
      skinparam RectangleBorderColor<<YourdashFrontendDemoPages>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendDemoPages>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendDemoPages>> dashed

      rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
    }
  }
  rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
    skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
    skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashGateway>> dashed

    rectangle "==Маршрут и допуск страницы\\n\\nFastify проверяет cookie и активную роль member, admin или superadmin. Без сеанса отдаёт 303 только для зарегистрированного HTML-маршрута. renderPage выбирает режим по work-делегированию и роли." <<YourdashGatewayPageAccess>> as YourdashGatewayPageAccess
    rectangle "==OIDC и текущая сессия" <<YourdashGatewayAuth>> as YourdashGatewayAuth
    rectangle "==Переход на вход и callback\\n\\nСтраница SDK ProviderLoginPage на /auth/login ведёт на /auth/start. Ввод учётных данных выполняет настроенный провайдер. Callback возвращает пользователя на разрешённый маршрут." <<YourdashGatewayPageAuth>> as YourdashGatewayPageAuth
  }
}
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
}

Colleague .[#8D8D8D,thickness=2].> YourdashFrontendScreensEntry : <color:#8D8D8D>Открывает / или один из шести адресов
YourdashFrontendScreensEntry .[#8D8D8D,thickness=2].> YourdashGatewayPageAccess : <color:#8D8D8D>GET /gant или целевой маршрут после 303
YourdashGatewayPageAccess .[#8D8D8D,thickness=2].> YourdashGatewayAuth : <color:#8D8D8D>Проверяет локальный сеанс и активный статус в YourSpace
YourdashGatewayPageAccess .[#8D8D8D,thickness=2].> YourdashGatewayPageAuth : <color:#8D8D8D>Без сеанса: 303 с returnTo
YourdashGatewayPageAuth .[#8D8D8D,thickness=2].> YourdashFrontendScreensEntry : <color:#8D8D8D>Callback: cookie и переход на проверенный returnTo
YourdashGatewayAuth .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>OIDC, UserInfo и обновление
YourdashGatewayPageAuth .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>OIDC Authorization Code + PKCE, обмен кода и UserInfo
YourdashGatewayPageAccess .[#8D8D8D,thickness=2].> YourdashFrontendScreensNav : <color:#8D8D8D>Portal HTML и атрибуты роли и интеграции
YourdashFrontendScreensNav .[#8D8D8D,thickness=2].> YourdashFrontendScreensWaiting : <color:#8D8D8D>Без work: показывает ожидание обычному зрителю
YourdashGatewayPageAccess .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesShell : <color:#8D8D8D>superadmin без work: прежняя оболочка, только для workspacePaths
@enduml
`;case`yourdash_pages_demo_gantt`:return`@startuml
title "YourDash — демо-Гант"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesGantt>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFixtures>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesOverlays>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesBrowserStore>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
rectangle "==Демо-Гант\\n\\nВыборки, даты, зависимости, дерево, отмена и риски по локальным исходным данным. Демо-права проверяются над образцами." <<YourdashFrontendDemoPagesGantt>> as YourdashFrontendDemoPagesGantt
rectangle "==Встроенные данные и локальный ODS" <<YourdashFrontendDemoPagesFixtures>> as YourdashFrontendDemoPagesFixtures
rectangle "==Демо-карточки и панели планирования\\n\\nКарточка тикета со вкладками и связями, история правок, риски, снимок плана и подтверждение автосдвига. Нет отдельных серверных страниц." <<YourdashFrontendDemoPagesOverlays>> as YourdashFrontendDemoPagesOverlays
rectangle "==Демо-состояние в браузере\\n<size:10>[localStorage, sessionStorage]</size>" <<YourdashFrontendDemoPagesBrowserStore>> as YourdashFrontendDemoPagesBrowserStore

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesGantt : <color:#8D8D8D>Гант: вкладка или /gant в защищённом демо
YourdashFrontendDemoPagesGantt .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Читает локальные задачи и выборки
YourdashFrontendDemoPagesGantt .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesBrowserStore : <color:#8D8D8D>Сохраняет правки, снимки, настройки и позицию шкалы
YourdashFrontendDemoPagesGantt .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesOverlays : <color:#8D8D8D>Открывает карточку, риск, историю, снимок или предпросмотр
YourdashFrontendDemoPagesOverlays .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesBrowserStore : <color:#8D8D8D>Допустимые правки и локальная история
@enduml
`;case`yourdash_pages_demo_board`:return`@startuml
title "YourDash — демо-доска"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesBoard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFixtures>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesOverlays>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
rectangle "==Демо-доска\\n\\nКолонки по статусам, общая выборка демо-плана и открытия карточек." <<YourdashFrontendDemoPagesBoard>> as YourdashFrontendDemoPagesBoard
rectangle "==Встроенные данные и локальный ODS" <<YourdashFrontendDemoPagesFixtures>> as YourdashFrontendDemoPagesFixtures
rectangle "==Демо-карточки и панели планирования\\n\\nКарточка тикета со вкладками и связями, история правок, риски, снимок плана и подтверждение автосдвига. Нет отдельных серверных страниц." <<YourdashFrontendDemoPagesOverlays>> as YourdashFrontendDemoPagesOverlays

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesBoard : <color:#8D8D8D>Доска: вкладка или /board в защищённом демо
YourdashFrontendDemoPagesBoard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Читает ту же выборку демо-тикетов
YourdashFrontendDemoPagesBoard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesOverlays : <color:#8D8D8D>Открывает демо-карточку
@enduml
`;case`yourdash_pages_demo_transition`:return`@startuml
title "YourDash — автономный переход с таблицы"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesTransition>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesGantt>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesSourceSheet>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFixtures>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
rectangle "==Переход с таблицы · автономная вкладка\\n\\nСверка локального ODS-снимка и демо-плана. Состояние /transition скрыто в канонической оболочке и не зарегистрировано в Fastify." <<YourdashFrontendDemoPagesTransition>> as YourdashFrontendDemoPagesTransition
rectangle "==Демо-Гант\\n\\nВыборки, даты, зависимости, дерево, отмена и риски по локальным исходным данным. Демо-права проверяются над образцами." <<YourdashFrontendDemoPagesGantt>> as YourdashFrontendDemoPagesGantt
rectangle "==Исходная Google-таблица\\n\\nВнешняя ссылка из вкладки Переход. Локальная сверка не подтверждает права на таблицу и не изменяет её." <<YourdashFrontendDemoPagesSourceSheet>> as YourdashFrontendDemoPagesSourceSheet
rectangle "==Встроенные данные и локальный ODS" <<YourdashFrontendDemoPagesFixtures>> as YourdashFrontendDemoPagesFixtures

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesTransition : <color:#8D8D8D>Переход: только автономная вкладка
YourdashFrontendDemoPagesTransition .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Сравнивает локальный ODS с тикетами
YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesGantt : <color:#8D8D8D>Гант: вкладка или /gant в защищённом демо
YourdashFrontendDemoPagesTransition .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesGantt : <color:#8D8D8D>Открыть roadmap-2026 на Ганте
YourdashFrontendDemoPagesGantt .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Читает локальные задачи и выборки
YourdashFrontendDemoPagesTransition .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesSourceSheet : <color:#8D8D8D>Ссылка в новой вкладке
@enduml
`;case`yourdash_pages_demo_overlays`:return`@startuml
title "YourDash — карточки и панели демо-плана"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesGantt>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesBoard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesHeatmap>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesOverlays>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesBrowserStore>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Демо-Гант\\n\\nВыборки, даты, зависимости, дерево, отмена и риски по локальным исходным данным. Демо-права проверяются над образцами." <<YourdashFrontendDemoPagesGantt>> as YourdashFrontendDemoPagesGantt
rectangle "==Демо-доска\\n\\nКолонки по статусам, общая выборка демо-плана и открытия карточек." <<YourdashFrontendDemoPagesBoard>> as YourdashFrontendDemoPagesBoard
rectangle "==Демо-карта активности\\n\\nСетка, фильтры, дни и недели, тестовый объём и детали клеток на демонстрационной истории. Ссылка на доступный тикет открывает демо-карточку." <<YourdashFrontendDemoPagesHeatmap>> as YourdashFrontendDemoPagesHeatmap
rectangle "==Демо-карточки и панели планирования\\n\\nКарточка тикета со вкладками и связями, история правок, риски, снимок плана и подтверждение автосдвига. Нет отдельных серверных страниц." <<YourdashFrontendDemoPagesOverlays>> as YourdashFrontendDemoPagesOverlays
rectangle "==Демо-состояние в браузере\\n<size:10>[localStorage, sessionStorage]</size>" <<YourdashFrontendDemoPagesBrowserStore>> as YourdashFrontendDemoPagesBrowserStore

YourdashFrontendDemoPagesGantt .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesOverlays : <color:#8D8D8D>Открывает карточку, риск, историю, снимок или предпросмотр
YourdashFrontendDemoPagesBoard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesOverlays : <color:#8D8D8D>Открывает демо-карточку
YourdashFrontendDemoPagesHeatmap .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesOverlays : <color:#8D8D8D>Из детали клетки открывает видимый демо-тикет
YourdashFrontendDemoPagesGantt .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesBrowserStore : <color:#8D8D8D>Сохраняет правки, снимки, настройки и позицию шкалы
YourdashFrontendDemoPagesOverlays .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesBrowserStore : <color:#8D8D8D>Допустимые правки и локальная история
@enduml
`;case`yourdash_pages_demo_dashboard`:return`@startuml
title "YourDash — демо-дашборды"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesDashboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesBrowserStore>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFlow>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFixtures>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
rectangle "==Демо-дашборды\\n\\nЛокальные личные или командные конфигурации виджетов. Импорт и ссылка используют фрагмент #dashboard=, серверного сохранения виджетов нет." <<YourdashFrontendDemoPagesDashboard>> as YourdashFrontendDemoPagesDashboard
rectangle "==Демо-состояние в браузере\\n<size:10>[localStorage, sessionStorage]</size>" <<YourdashFrontendDemoPagesBrowserStore>> as YourdashFrontendDemoPagesBrowserStore
rectangle "==Демо-метрики потока\\n\\nВложенный виджет дашборда с модельными событиями, когортами и периодом. Не отдельный серверный маршрут." <<YourdashFrontendDemoPagesFlow>> as YourdashFrontendDemoPagesFlow
rectangle "==Встроенные данные и локальный ODS" <<YourdashFrontendDemoPagesFixtures>> as YourdashFrontendDemoPagesFixtures

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesDashboard : <color:#8D8D8D>Дашборды: вкладка или /dash в защищённом демо
YourdashFrontendDemoPagesDashboard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Локальная выборка и показатели виджетов
YourdashFrontendDemoPagesDashboard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesBrowserStore : <color:#8D8D8D>Настройки виджетов, активный дашборд
YourdashFrontendDemoPagesDashboard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFlow : <color:#8D8D8D>Показывает встроенный виджет метрик
YourdashFrontendDemoPagesFlow .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Синтетические события и настройки расчёта
@enduml
`;case`yourdash_pages_demo_flow`:return`@startuml
title "YourDash — демо-метрики потока"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesDashboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFlow>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFixtures>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Демо-дашборды\\n\\nЛокальные личные или командные конфигурации виджетов. Импорт и ссылка используют фрагмент #dashboard=, серверного сохранения виджетов нет." <<YourdashFrontendDemoPagesDashboard>> as YourdashFrontendDemoPagesDashboard
rectangle "==Демо-метрики потока\\n\\nВложенный виджет дашборда с модельными событиями, когортами и периодом. Не отдельный серверный маршрут." <<YourdashFrontendDemoPagesFlow>> as YourdashFrontendDemoPagesFlow
rectangle "==Встроенные данные и локальный ODS" <<YourdashFrontendDemoPagesFixtures>> as YourdashFrontendDemoPagesFixtures

YourdashFrontendDemoPagesDashboard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFlow : <color:#8D8D8D>Показывает встроенный виджет метрик
YourdashFrontendDemoPagesDashboard .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Локальная выборка и показатели виджетов
YourdashFrontendDemoPagesFlow .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Синтетические события и настройки расчёта
@enduml
`;case`yourdash_pages_demo_activity`:return`@startuml
title "YourDash — демо-карта активности"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesHeatmap>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFixtures>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesOverlays>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
rectangle "==Демо-карта активности\\n\\nСетка, фильтры, дни и недели, тестовый объём и детали клеток на демонстрационной истории. Ссылка на доступный тикет открывает демо-карточку." <<YourdashFrontendDemoPagesHeatmap>> as YourdashFrontendDemoPagesHeatmap
rectangle "==Встроенные данные и локальный ODS" <<YourdashFrontendDemoPagesFixtures>> as YourdashFrontendDemoPagesFixtures
rectangle "==Демо-карточки и панели планирования\\n\\nКарточка тикета со вкладками и связями, история правок, риски, снимок плана и подтверждение автосдвига. Нет отдельных серверных страниц." <<YourdashFrontendDemoPagesOverlays>> as YourdashFrontendDemoPagesOverlays

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesHeatmap : <color:#8D8D8D>Активность: вкладка или /activity в защищённом демо
YourdashFrontendDemoPagesHeatmap .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Люди и модельная история
YourdashFrontendDemoPagesHeatmap .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesOverlays : <color:#8D8D8D>Из детали клетки открывает видимый демо-тикет
@enduml
`;case`yourdash_pages_demo_directory`:return`@startuml
title "YourDash — автономный справочник"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesFixtures>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesDirectoryTarget>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
rectangle "==Автономный справочник\\n\\nТолько вкладка локального index.html. Люди, область, маски и экспорт рассчитываются в браузере по примерам. В серверной демо-оболочке эта вкладка загружает рабочий Directory." <<YourdashFrontendDemoPagesDirectory>> as YourdashFrontendDemoPagesDirectory
rectangle "==Встроенные данные и локальный ODS" <<YourdashFrontendDemoPagesFixtures>> as YourdashFrontendDemoPagesFixtures
rectangle "==Настроенная ссылка на профиль\\n\\ndirProfileUrl строит /people/:id от YOURWIKI_ORIGIN или локального адреса. Доступность целевого профиля здесь не установлена." <<YourdashFrontendDemoPagesDirectoryTarget>> as YourdashFrontendDemoPagesDirectoryTarget

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesDirectory : <color:#8D8D8D>Справочник: только автономная вкладка
YourdashFrontendDemoPagesDirectory .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesFixtures : <color:#8D8D8D>Демонстрационные люди, задачи и отсутствия
YourdashFrontendDemoPagesDirectory .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesDirectoryTarget : <color:#8D8D8D>Из строки открывает ссылку на профиль
@enduml
`;case`yourdash_pages_demo_onboarding`:return`@startuml
title "YourDash — подсказки и процессные панели"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesHints>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesBrowserStore>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
rectangle "==Подсказки и Как у нас\\n\\nВстроенные панели тура и локальные процессные заметки. Профиль рабочего портала содержит настройки подсказок, а демо-оболочка показывает сами панели." <<YourdashFrontendDemoPagesHints>> as YourdashFrontendDemoPagesHints
rectangle "==Демо-состояние в браузере\\n<size:10>[localStorage, sessionStorage]</size>" <<YourdashFrontendDemoPagesBrowserStore>> as YourdashFrontendDemoPagesBrowserStore

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesHints : <color:#8D8D8D>Подсказки и процессные панели по текущему режиму
YourdashFrontendDemoPagesHints .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesBrowserStore : <color:#8D8D8D>Локальные настройки, завершение шагов, процессные заметки
@enduml
`;case`yourdash_pages_demo_appearance`:return`@startuml
title "YourDash — локальное меню аватара и настройки"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendDemoPagesAppearance>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashPreferences>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Демо и автономный YourDash" <<YourdashFrontendDemoPages>> as YourdashFrontendDemoPages {
      skinparam RectangleBorderColor<<YourdashFrontendDemoPages>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendDemoPages>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendDemoPages>> dashed

      rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
      rectangle "==Меню локального профиля и оформления\\n\\nПанель аватара в демо-оболочке управляет браузерным языком, темой и движением. Ссылка Мой профиль в защищённом демо ведёт на канонический /profile." <<YourdashFrontendDemoPagesAppearance>> as YourdashFrontendDemoPagesAppearance
    }
    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Профиль · /profile\\n\\nВсегда рабочий маршрут. AppShell показывает продуктовую навигацию и настройки языка, темы, движения и подсказок. Ссылка ведёт на собственный центральный профиль." <<YourdashFrontendScreensAccount>> as YourdashFrontendScreensAccount
    }
  }
  rectangle "==Параметры вкладки и браузера\\n<size:10>[localStorage]</size>" <<YourdashPreferences>> as YourdashPreferences
}
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
}

YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendDemoPagesAppearance : <color:#8D8D8D>Меню аватара
YourdashFrontendDemoPagesAppearance .[#8D8D8D,thickness=2].> YourdashPreferences : <color:#8D8D8D>Применяет настройки устройства и сохраняет локальный выбор
YourdashFrontendDemoPagesAppearance .[#8D8D8D,thickness=2].> YourdashFrontendScreensAccount : <color:#8D8D8D>Из защищённого демо: Мой профиль → /profile
YourdashFrontendScreensAccount .[#8D8D8D,thickness=2].> YourdashPreferences : <color:#8D8D8D>Язык, тема, движение, подсказки
YourdashFrontendDemoPagesAppearance .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Ссылка Аккаунт YourSpace
@enduml
`;case`ys_page_shell`:return`@startuml
title "YourSpace — Общая навигация"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppHtml>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAssets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Общая навигация\\n\\nПереключатель сайтов и навигация. GET / только перенаправляет. Общая шапка на HTML-ответах. Боковая панель появляется при сессии, «Управление» доступно суперадмину." <<YourspaceAppPagesShell>> as YourspaceAppPagesShell
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
  rectangle "==Профиль человека\\n\\nОтобразить карточку человека и разрешённые действия, скрыть чувствительные поля по правилам просмотра. Действующая сессия. Собственные, чужие и суперадминские действия различаются; телефон дополнительно доступен подтверждённому ПМу." <<YourspaceAppPagesProfile>> as YourspaceAppPagesProfile
  rectangle "==Справочник людей\\n\\nПоказать каталог участников, поиск и фильтр участия. Любой пользователь с действующей сессией." <<YourspaceAppPagesPeople>> as YourspaceAppPagesPeople
  rectangle "==Настройки и аккаунт\\n\\nОформление, язык, подсказки, контактная почта, пароль, привязка Google, коды восстановления, устройства и выгрузка данных. Любой вошедший пользователь для собственного аккаунта. Набор действий зависит от Google, MFA и свежести способа входа." <<YourspaceAppPagesAccount>> as YourspaceAppPagesAccount
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==HTML, локализация и навигация" <<YourspaceAppHtml>> as YourspaceAppHtml
rectangle "==Локальные CSS и JS" <<YourspaceAssets>> as YourspaceAssets
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>GET /
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET / читает сессию; POST /logout прекращает текущий сеанс
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>page, productBar: локаль, подключённые продукты и меню
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAssets : <color:#8D8D8D>Локальные CSS и JS ведут тему, движение и взаимодействие
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>303 из / без сессии или после POST /logout
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>303 на безопасный локальный return; по умолчанию /
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>GET /people/:id
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>303 из / с сессией; «Мой профиль» ведёт прямо к /people/:id
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; изменение Google, пароля и MFA по доступным действиям
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>profilePage + page; подключает локальный CSS SDK
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>GET /people
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>Ссылка «Люди»
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>Хлебная крошка «Люди»
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require читает сессию
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Без сессии → /login с return
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Щелчок по строке → /people/:id
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>GET /account
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>Ссылка «Настройки и аккаунт»
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>Устройства в своём профиле → /account#sessions
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAssets : <color:#8D8D8D>Тема и движение читаются и сохраняются локально
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Выход со всех устройств или завершение текущего → 303 /login
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Ссылка «Управление» для суперадмина
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Профиль человека или ответ формы выдачи ссылки
@enduml
`;case`ys_page_login`:return`@startuml
title "YourSpace — Вход"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Google>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesForgot_password>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesSecond_factor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
  rectangle "==Восстановление по почте\\n\\nЗапросить одноразовую ссылку восстановления с одинаковым ответом для известных и неизвестных адресов. Публичная форма; письмо возможно при настроенной отправке и подходящем почтовом адресе." <<YourspaceAppPagesForgot_password>> as YourspaceAppPagesForgot_password
  rectangle "==Вторая проверка и коды восстановления\\n\\nПодтвердить код TOTP или одноразовый код восстановления. При первичном включении показать данные для настройки. У браузера есть действующий challenge после первого фактора." <<YourspaceAppPagesSecond_factor>> as YourspaceAppPagesSecond_factor
  rectangle "==Общая навигация\\n\\nПереключатель сайтов и навигация. GET / только перенаправляет. Общая шапка на HTML-ответах. Боковая панель появляется при сессии, «Управление» доступно суперадмину." <<YourspaceAppPagesShell>> as YourspaceAppPagesShell
}
rectangle "==Google Identity / Drive\\n\\nОпциональные интеграции. Конфигурация и поведение подтверждены исходниками, доступность внешнего сервиса здесь не проверялась." <<Google>> as Google
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>GET /google/start?purpose=login: при настройке; callback обменивает код
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesForgot_password : <color:#8D8D8D>GET /forgot-password
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppPagesForgot_password : <color:#8D8D8D>Ссылка «Забыли пароль?»
YourspaceAppPagesForgot_password .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>«Вернуться ко входу»
YourspaceAppPagesForgot_password .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /forgot-password: Origin, requestEmailLink, лимит
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesSecond_factor : <color:#8D8D8D>GET /login/second-factor
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppPagesSecond_factor : <color:#8D8D8D>303, когда нужен отдельный код
YourspaceAppPagesSecond_factor .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Истёкший challenge, исчерпаны попытки или «Войти заново»
YourspaceAppPagesSecond_factor .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET challengeState, POST verifySecondFactor: попытки, TOTP, recovery, создание сессии
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>GET /
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>303 на безопасный локальный return; по умолчанию /
YourspaceAppPagesSecond_factor .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>Успех без новых кодов → локальный return; по умолчанию /
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>303 из / без сессии или после POST /logout
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET / читает сессию; POST /logout прекращает текущий сеанс
@enduml
`;case`ys_page_second_factor`:return`@startuml
title "YourSpace — Вторая проверка и коды восстановления"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesSecond_factor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesRecovery_codes>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Вторая проверка и коды восстановления\\n\\nПодтвердить код TOTP или одноразовый код восстановления. При первичном включении показать данные для настройки. У браузера есть действующий challenge после первого фактора." <<YourspaceAppPagesSecond_factor>> as YourspaceAppPagesSecond_factor
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
  rectangle "==Коды восстановления после настройки\\n\\nОднократно показать вновь выпущенные коды восстановления. Успешная проверка challenge с первичной настройкой. Текущая сессия уже выдана." <<YourspaceAppPagesRecovery_codes>> as YourspaceAppPagesRecovery_codes
  rectangle "==Общая навигация\\n\\nПереключатель сайтов и навигация. GET / только перенаправляет. Общая шапка на HTML-ответах. Боковая панель появляется при сессии, «Управление» доступно суперадмину." <<YourspaceAppPagesShell>> as YourspaceAppPagesShell
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesSecond_factor : <color:#8D8D8D>GET /login/second-factor
YourspaceAppPagesSecond_factor .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET challengeState, POST verifySecondFactor: попытки, TOTP, recovery, создание сессии
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesSecond_factor .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Истёкший challenge, исчерпаны попытки или «Войти заново»
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppPagesSecond_factor : <color:#8D8D8D>303, когда нужен отдельный код
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesRecovery_codes : <color:#8D8D8D>POST /login/second-factor
YourspaceAppPagesSecond_factor .[#8D8D8D,thickness=2].> YourspaceAppPagesRecovery_codes : <color:#8D8D8D>POST возвращает экран кодов при первичной настройке
YourspaceAppPagesRecovery_codes .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>verifySecondFactor возвращает recoveryCodes; HTML-ответ содержит их один раз
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>GET /
YourspaceAppPagesSecond_factor .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>Успех без новых кодов → локальный return; по умолчанию /
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>303 на безопасный локальный return; по умолчанию /
YourspaceAppPagesRecovery_codes .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>«Я сохранил коды» → локальный return; по умолчанию /
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET / читает сессию; POST /logout прекращает текущий сеанс
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>303 из / без сессии или после POST /logout
@enduml
`;case`ys_page_recovery_codes`:return`@startuml
title "YourSpace — Коды восстановления после настройки"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesRecovery_codes>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Коды восстановления после настройки\\n\\nОднократно показать вновь выпущенные коды восстановления. Успешная проверка challenge с первичной настройкой. Текущая сессия уже выдана." <<YourspaceAppPagesRecovery_codes>> as YourspaceAppPagesRecovery_codes
  rectangle "==Общая навигация\\n\\nПереключатель сайтов и навигация. GET / только перенаправляет. Общая шапка на HTML-ответах. Боковая панель появляется при сессии, «Управление» доступно суперадмину." <<YourspaceAppPagesShell>> as YourspaceAppPagesShell
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesRecovery_codes : <color:#8D8D8D>POST /login/second-factor
YourspaceAppPagesRecovery_codes .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>verifySecondFactor возвращает recoveryCodes; HTML-ответ содержит их один раз
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>GET /
YourspaceAppPagesRecovery_codes .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>«Я сохранил коды» → локальный return; по умолчанию /
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET / читает сессию; POST /logout прекращает текущий сеанс
@enduml
`;case`ys_page_forgot_password`:return`@startuml
title "YourSpace — Восстановление по почте"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesForgot_password>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesReset_password>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Smtp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Восстановление по почте\\n\\nЗапросить одноразовую ссылку восстановления с одинаковым ответом для известных и неизвестных адресов. Публичная форма; письмо возможно при настроенной отправке и подходящем почтовом адресе." <<YourspaceAppPagesForgot_password>> as YourspaceAppPagesForgot_password
  rectangle "==Новый пароль по ссылке\\n\\nЗадать новый пароль и завершить сеансы. Публичная форма; смена требует действующей одноразовой ссылки из письма или от суперадмина." <<YourspaceAppPagesReset_password>> as YourspaceAppPagesReset_password
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==SMTP доставки писем\\n\\nОпциональная отправка восстановления и уведомлений." <<Smtp>> as Smtp

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesForgot_password : <color:#8D8D8D>GET /forgot-password
YourspaceAppPagesForgot_password .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /forgot-password: Origin, requestEmailLink, лимит
YourspaceAppPagesForgot_password .[#8D8D8D,thickness=2].> Smtp : <color:#8D8D8D>Письмо с одноразовой ссылкой, если доступно
YourspaceAppAccounts .[#8D8D8D,thickness=2].> Smtp : <color:#8D8D8D>Опциональные письма
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesReset_password : <color:#8D8D8D>GET /reset-password
YourspaceAppPagesForgot_password .[#8D8D8D,thickness=2].> YourspaceAppPagesReset_password : <color:#8D8D8D>Переход по ссылке из письма
YourspaceAppPagesReset_password .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /reset-password: Origin, redeemLink, пароль, отзыв сессий
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesForgot_password .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>«Вернуться ко входу»
YourspaceAppPagesReset_password .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>После успеха — «Войти»; из формы — «Вернуться ко входу»
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppPagesForgot_password : <color:#8D8D8D>Ссылка «Забыли пароль?»
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
@enduml
`;case`ys_page_reset_password`:return`@startuml
title "YourSpace — Новый пароль по ссылке"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesReset_password>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAssets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Новый пароль по ссылке\\n\\nЗадать новый пароль и завершить сеансы. Публичная форма; смена требует действующей одноразовой ссылки из письма или от суперадмина." <<YourspaceAppPagesReset_password>> as YourspaceAppPagesReset_password
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==Локальные CSS и JS" <<YourspaceAssets>> as YourspaceAssets
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesReset_password : <color:#8D8D8D>GET /reset-password
YourspaceAppPagesReset_password .[#8D8D8D,thickness=2].> YourspaceAssets : <color:#8D8D8D>reset.js переносит токен из URL fragment в форму и очищает адрес
YourspaceAppPagesReset_password .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /reset-password: Origin, redeemLink, пароль, отзыв сессий
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesReset_password .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>После успеха — «Войти»; из формы — «Вернуться ко входу»
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
@enduml
`;case`ys_page_invite`:return`@startuml
title "YourSpace — Регистрация по приглашению"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesInvite>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Регистрация по приглашению\\n\\nЗарегистрировать участника по переданной ссылке. Гость с действующим, неотозванным приглашением с оставшимся лимитом." <<YourspaceAppPagesInvite>> as YourspaceAppPagesInvite
  rectangle "==Настройки и аккаунт\\n\\nОформление, язык, подсказки, контактная почта, пароль, привязка Google, коды восстановления, устройства и выгрузка данных. Любой вошедший пользователь для собственного аккаунта. Набор действий зависит от Google, MFA и свежести способа входа." <<YourspaceAppPagesAccount>> as YourspaceAppPagesAccount
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesInvite : <color:#8D8D8D>GET /invite/:token
YourspaceAppPagesInvite .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET проверяет приглашение; POST проверяет Origin, создаёт аккаунт и сессию
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>GET /account
YourspaceAppPagesInvite .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>303 /account?welcome=1 после регистрации
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesInvite .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Ссылка со страницы недействительного приглашения
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Выход со всех устройств или завершение текущего → 303 /login
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
@enduml
`;case`ys_page_people`:return`@startuml
title "YourSpace — Справочник людей"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Справочник людей\\n\\nПоказать каталог участников, поиск и фильтр участия. Любой пользователь с действующей сессией." <<YourspaceAppPagesPeople>> as YourspaceAppPagesPeople
  rectangle "==Профиль человека\\n\\nОтобразить карточку человека и разрешённые действия, скрыть чувствительные поля по правилам просмотра. Действующая сессия. Собственные, чужие и суперадминские действия различаются; телефон дополнительно доступен подтверждённому ПМу." <<YourspaceAppPagesProfile>> as YourspaceAppPagesProfile
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>GET /people
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require читает сессию
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Profiles.people и фильтры q/status в GET /people
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>GET /people/:id
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Щелчок по строке → /people/:id
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>Хлебная крошка «Люди»
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; изменение Google, пароля и MFA по доступным действиям
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Без сессии → /login с return
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
@enduml
`;case`ys_page_profile`:return`@startuml
title "YourSpace — Профиль человека"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppTaskOrg>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesEdit_contacts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesEdit_participation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppHtml>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Профиль человека\\n\\nОтобразить карточку человека и разрешённые действия, скрыть чувствительные поля по правилам просмотра. Действующая сессия. Собственные, чужие и суперадминские действия различаются; телефон дополнительно доступен подтверждённому ПМу." <<YourspaceAppPagesProfile>> as YourspaceAppPagesProfile
  rectangle "==Справочник людей\\n\\nПоказать каталог участников, поиск и фильтр участия. Любой пользователь с действующей сессией." <<YourspaceAppPagesPeople>> as YourspaceAppPagesPeople
  rectangle "==Контакты и работа — редактирование\\n\\nРедактировать контактные и рабочие поля своей или разрешённой карточки. Свой профиль или суперадмин с редактируемыми полями контактов." <<YourspaceAppPagesEdit_contacts>> as YourspaceAppPagesEdit_contacts
  rectangle "==Участие — редактирование\\n\\nРедактировать роль в проекте, сроковые и статусные поля участия. Суперадмин при наличии доступных к правке полей участия." <<YourspaceAppPagesEdit_participation>> as YourspaceAppPagesEdit_participation
  rectangle "==Настройки и аккаунт\\n\\nОформление, язык, подсказки, контактная почта, пароль, привязка Google, коды восстановления, устройства и выгрузка данных. Любой вошедший пользователь для собственного аккаунта. Набор действий зависит от Google, MFA и свежести способа входа." <<YourspaceAppPagesAccount>> as YourspaceAppPagesAccount
}
rectangle "==Клиент оргданных YourTask\\n\\nПодпись Ed25519 с viewer и target, тайм-аут, отказ раскрывать телефон при ошибке." <<YourspaceAppTaskOrg>> as YourspaceAppTaskOrg
rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
rectangle "==HTML, локализация и навигация" <<YourspaceAppHtml>> as YourspaceAppHtml
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>GET /people/:id
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; изменение Google, пароля и MFA по доступным действиям
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppTaskOrg : <color:#8D8D8D>loadProfile запрашивает оргданные со связанными viewer и target
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>profilePage + page; подключает локальный CSS SDK
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>GET /people
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>Хлебная крошка «Люди»
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Щелчок по строке → /people/:id
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require читает сессию
YourspaceAppPagesPeople .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Profiles.people и фильтры q/status в GET /people
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_contacts : <color:#8D8D8D>GET /people/:id/edit?section=contacts
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_contacts : <color:#8D8D8D>«Изменить» при разрешённых контактах
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Отмена или успешный POST → /people/:id?saved=1
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; POST требует Origin и CSRF
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>GET строит whitelist полей; POST /people/:id проверяет доступ и значения
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>editForm показывает поля, ошибки и «Как у нас»
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_participation : <color:#8D8D8D>GET /people/:id/edit?section=participation
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_participation : <color:#8D8D8D>«Изменить» при разрешённых полях участия
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Отмена или успешный POST → /people/:id?saved=1
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; POST требует Origin и CSRF
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>GET строит whitelist полей; POST /people/:id проверяет доступ и значения
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>editForm показывает поля, ошибки и «Как у нас»
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>GET /account
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>Устройства в своём профиле → /account#sessions
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>GET /account/export читает собственные данные и отправляет JSON вложением
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
YourspaceAppDirectory .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Профили и журнал просмотра
YourspaceAppTaskOrg .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>profile-org:read, viewer и target
@enduml
`;case`ys_page_edit_contacts`:return`@startuml
title "YourSpace — Контакты и работа — редактирование"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesEdit_contacts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppHtml>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Контакты и работа — редактирование\\n\\nРедактировать контактные и рабочие поля своей или разрешённой карточки. Свой профиль или суперадмин с редактируемыми полями контактов." <<YourspaceAppPagesEdit_contacts>> as YourspaceAppPagesEdit_contacts
  rectangle "==Профиль человека\\n\\nОтобразить карточку человека и разрешённые действия, скрыть чувствительные поля по правилам просмотра. Действующая сессия. Собственные, чужие и суперадминские действия различаются; телефон дополнительно доступен подтверждённому ПМу." <<YourspaceAppPagesProfile>> as YourspaceAppPagesProfile
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==HTML, локализация и навигация" <<YourspaceAppHtml>> as YourspaceAppHtml

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_contacts : <color:#8D8D8D>GET /people/:id/edit?section=contacts
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; POST требует Origin и CSRF
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>GET строит whitelist полей; POST /people/:id проверяет доступ и значения
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>editForm показывает поля, ошибки и «Как у нас»
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>GET /people/:id
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Отмена или успешный POST → /people/:id?saved=1
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_contacts : <color:#8D8D8D>«Изменить» при разрешённых контактах
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; изменение Google, пароля и MFA по доступным действиям
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>profilePage + page; подключает локальный CSS SDK
@enduml
`;case`ys_page_edit_participation`:return`@startuml
title "YourSpace — Участие — редактирование"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesEdit_participation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppHtml>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Участие — редактирование\\n\\nРедактировать роль в проекте, сроковые и статусные поля участия. Суперадмин при наличии доступных к правке полей участия." <<YourspaceAppPagesEdit_participation>> as YourspaceAppPagesEdit_participation
  rectangle "==Профиль человека\\n\\nОтобразить карточку человека и разрешённые действия, скрыть чувствительные поля по правилам просмотра. Действующая сессия. Собственные, чужие и суперадминские действия различаются; телефон дополнительно доступен подтверждённому ПМу." <<YourspaceAppPagesProfile>> as YourspaceAppPagesProfile
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==HTML, локализация и навигация" <<YourspaceAppHtml>> as YourspaceAppHtml

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_participation : <color:#8D8D8D>GET /people/:id/edit?section=participation
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; POST требует Origin и CSRF
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>GET строит whitelist полей; POST /people/:id проверяет доступ и значения
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>editForm показывает поля, ошибки и «Как у нас»
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>GET /people/:id
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Отмена или успешный POST → /people/:id?saved=1
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_participation : <color:#8D8D8D>«Изменить» при разрешённых полях участия
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; изменение Google, пароля и MFA по доступным действиям
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Profiles.profile: маски, разрешённые поля, журнал; POST роли, статуса, стирания
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>profilePage + page; подключает локальный CSS SDK
@enduml
`;case`ys_page_account`:return`@startuml
title "YourSpace — Настройки и аккаунт"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAssets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Google>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Настройки и аккаунт\\n\\nОформление, язык, подсказки, контактная почта, пароль, привязка Google, коды восстановления, устройства и выгрузка данных. Любой вошедший пользователь для собственного аккаунта. Набор действий зависит от Google, MFA и свежести способа входа." <<YourspaceAppPagesAccount>> as YourspaceAppPagesAccount
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==Локальные CSS и JS" <<YourspaceAssets>> as YourspaceAssets
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==Google Identity / Drive\\n\\nОпциональные интеграции. Конфигурация и поведение подтверждены исходниками, доступность внешнего сервиса здесь не проверялась." <<Google>> as Google

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>GET /account
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>POST /account/* проверяет сессию и CSRF; сессии, email, пароль и recovery
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>GET /account/export читает собственные данные и отправляет JSON вложением
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAssets : <color:#8D8D8D>Тема и движение читаются и сохраняются локально
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>/google/start?purpose=link и callback, если настроено
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesAccount .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>Выход со всех устройств или завершение текущего → 303 /login
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>GET /google/start?purpose=login: при настройке; callback обменивает код
@enduml
`;case`ys_page_admin_unlinked`:return`@startuml
title "YourSpace — Google не привязан"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
  rectangle "==Профиль человека\\n\\nОтобразить карточку человека и разрешённые действия, скрыть чувствительные поля по правилам просмотра. Действующая сессия. Собственные, чужие и суперадминские действия различаются; телефон дополнительно доступен подтверждённому ПМу." <<YourspaceAppPagesProfile>> as YourspaceAppPagesProfile
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>GET /people/:id
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppPagesProfile : <color:#8D8D8D>Профиль человека или ответ формы выдачи ссылки
YourspaceAppPagesProfile .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; изменение Google, пароля и MFA по доступным действиям
@enduml
`;case`ys_page_admin_invitations`:return`@startuml
title "YourSpace — Приглашения"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_invitations>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesInvite>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Приглашения\\n\\nСоздать и отозвать ссылку для новых участников. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_invitations>> as YourspaceAppPagesAdmin_invitations
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
  rectangle "==Регистрация по приглашению\\n\\nЗарегистрировать участника по переданной ссылке. Гость с действующим, неотозванным приглашением с оставшимся лимитом." <<YourspaceAppPagesInvite>> as YourspaceAppPagesInvite
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_invitations : <color:#8D8D8D>GET /admin?tab=invitations
YourspaceAppPagesAdmin_invitations .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; проверка роли, а у POST также Origin и CSRF
YourspaceAppPagesAdmin_invitations .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Чтение invitations и создателей; POST /admin/invitations и /admin/invitations/:id/revoke
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_invitations .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Общие вкладки «Управление»
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesInvite : <color:#8D8D8D>GET /invite/:token
YourspaceAppPagesAdmin_invitations .[#8D8D8D,thickness=2].> YourspaceAppPagesInvite : <color:#8D8D8D>Скопированная ссылка открывает регистрацию
YourspaceAppPagesInvite .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET проверяет приглашение; POST проверяет Origin, создаёт аккаунт и сессию
@enduml
`;case`ys_page_admin_import`:return`@startuml
title "YourSpace — Импорт из таблиц"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_import>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Импорт из таблиц\\n\\nПроверить три CSV, затем применить разовый импорт при отсутствии неразобранных строк. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_import>> as YourspaceAppPagesAdmin_import
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
}
rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_import : <color:#8D8D8D>GET /admin?tab=import
YourspaceAppPagesAdmin_import .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; проверка роли, а у POST также Origin и CSRF
YourspaceAppPagesAdmin_import .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>import.js → POST /api/admin/people-import с CSRF; dry run либо применение
YourspaceAppPagesAdmin_import .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Импорт участников и сверка статусов/дат; применённые изменения и аудит в SQLite
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
YourspaceAppDirectory .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Профили и журнал просмотра
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_import .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Общие вкладки «Управление»
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль
@enduml
`;case`ys_page_admin_log`:return`@startuml
title "YourSpace — Журнал безопасности"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Журнал безопасности\\n\\nПросмотреть неизменяемый журнал с постраничной навигацией. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_log>> as YourspaceAppPagesAdmin_log
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_log : <color:#8D8D8D>GET /admin?tab=log
YourspaceAppPagesAdmin_log .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; проверка роли, а у POST также Origin и CSRF
YourspaceAppPagesAdmin_log .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>readSecurityLog: до 100 записей; before — курсор следующей страницы
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_log .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Общие вкладки «Управление»
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль
@enduml
`;case`ys_page_admin_clients`:return`@startuml
title "YourSpace — Подключённые продукты"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_clients>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Подключённые продукты\\n\\nПоказать зарегистрированные продукты, идентификаторы и их redirect URI. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_clients>> as YourspaceAppPagesAdmin_clients
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
}
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_clients : <color:#8D8D8D>GET /admin?tab=clients
YourspaceAppPagesAdmin_clients .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; проверка роли, а у POST также Origin и CSRF
YourspaceAppPagesAdmin_clients .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>ctx.oidc.clients читает регистрации; показывается адрес discovery
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_clients .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Общие вкладки «Управление»
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
@enduml
`;case`ys_page_admin_keys`:return`@startuml
title "YourSpace — Сервисные ключи"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_keys>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Сервисные ключи\\n\\nВыдать или отозвать ключ сервиса ограниченного назначения. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_keys>> as YourspaceAppPagesAdmin_keys
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_keys : <color:#8D8D8D>GET /admin?tab=keys
YourspaceAppPagesAdmin_keys .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; проверка роли, а у POST также Origin и CSRF
YourspaceAppPagesAdmin_keys .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>ServiceKeys.list/create/revoke; POST /admin/service-keys[/:id/revoke]
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_keys .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Общие вкладки «Управление»
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль
@enduml
`;case`ys_page_admin_external_tokens`:return`@startuml
title "YourSpace — Внешние API-токены"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_external_tokens>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppApiTokens>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Внешние API-токены\\n\\nВыдать и отозвать токен для разрешённых операций YourWiki. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_external_tokens>> as YourspaceAppPagesAdmin_external_tokens
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
}
rectangle "==Внешний API-токен суперадмина" <<YourspaceAppApiTokens>> as YourspaceAppApiTokens
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_external_tokens : <color:#8D8D8D>GET /admin?tab=external-tokens
YourspaceAppPagesAdmin_external_tokens .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; проверка роли, а у POST также Origin и CSRF
YourspaceAppPagesAdmin_external_tokens .[#8D8D8D,thickness=2].> YourspaceAppApiTokens : <color:#8D8D8D>POST /admin/external-tokens и /:id/revoke; срок, область и аудит
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_external_tokens .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Общие вкладки «Управление»
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
@enduml
`;case`ys_page_admin_how`:return`@startuml
title "YourSpace — Как у нас"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_how>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAdmin_unlinked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesEdit_contacts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesEdit_participation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Как у нас\\n\\nИзменить правила «Как у нас» для конкретных полей. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_how>> as YourspaceAppPagesAdmin_how
  rectangle "==Google не привязан\\n\\nНайти аккаунты без привязанного Google и выдать парольную ссылку вручную. Действующая сессия суперадмина. Для остальных вошедших — HTML 403." <<YourspaceAppPagesAdmin_unlinked>> as YourspaceAppPagesAdmin_unlinked
  rectangle "==Контакты и работа — редактирование\\n\\nРедактировать контактные и рабочие поля своей или разрешённой карточки. Свой профиль или суперадмин с редактируемыми полями контактов." <<YourspaceAppPagesEdit_contacts>> as YourspaceAppPagesEdit_contacts
  rectangle "==Участие — редактирование\\n\\nРедактировать роль в проекте, сроковые и статусные поля участия. Суперадмин при наличии доступных к правке полей участия." <<YourspaceAppPagesEdit_participation>> as YourspaceAppPagesEdit_participation
}
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==БД аккаунтов и каталога\\n<size:10>[SQLite или PostgreSQL]</size>\\n\\nusers, sessions, profiles, OIDC clients/tokens/signing keys, security_log. Защищённые поля шифруются." <<YourspaceDatabase>> as YourspaceDatabase

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_how : <color:#8D8D8D>GET /admin?tab=how
YourspaceAppPagesAdmin_how .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; проверка роли, а у POST также Origin и CSRF
YourspaceAppPagesAdmin_how .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Learning.notes; POST /admin/how-we-work сохраняет RU/EN и URL правила
YourspaceAppAccounts .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Пользователь, версия доступа и сессия
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>GET /admin?tab=unlinked
YourspaceAppPagesAdmin_how .[#8D8D8D,thickness=2].> YourspaceAppPagesAdmin_unlinked : <color:#8D8D8D>Общие вкладки «Управление»
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>[...]
YourspaceAppPagesAdmin_unlinked .[#8D8D8D,thickness=2].> YourspaceDatabase : <color:#8D8D8D>Accounts.unlinked читает активных пользователей без Google; строка ведёт в профиль
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_contacts : <color:#8D8D8D>GET /people/:id/edit?section=contacts
YourspaceAppPagesAdmin_how .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_contacts : <color:#8D8D8D>Правило видно рядом с полем
YourspaceAppPagesEdit_contacts .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; POST требует Origin и CSRF
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_participation : <color:#8D8D8D>GET /people/:id/edit?section=participation
YourspaceAppPagesAdmin_how .[#8D8D8D,thickness=2].> YourspaceAppPagesEdit_participation : <color:#8D8D8D>Правило видно рядом с полем
YourspaceAppPagesEdit_participation .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Context.require; POST требует Origin и CSRF
@enduml
`;case`ys_page_oauth_authorize`:return`@startuml
title "YourSpace — Вход из подключённого продукта"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesOauth_authorize>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Google>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Вход из подключённого продукта\\n\\nПроверить параметры OIDC, перенаправить на вход или вернуть код клиенту. Запрос от зарегистрированного клиента с допустимым redirect URI; сессия и MFA согласно запросу." <<YourspaceAppPagesOauth_authorize>> as YourspaceAppPagesOauth_authorize
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts
rectangle "==Google Identity / Drive\\n\\nОпциональные интеграции. Конфигурация и поведение подтверждены исходниками, доступность внешнего сервиса здесь не проверялась." <<Google>> as Google

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesOauth_authorize : <color:#8D8D8D>GET /oauth/authorize
YourspaceAppPagesOauth_authorize .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>parseAuthorize проверяет клиента, redirect URI и PKCE; issueCode создаёт одноразовый код
YourspaceAppPagesOauth_authorize .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Проверяет вход, prompt и необходимость MFA
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesOauth_authorize .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>303 на повторный вход и возврат к authorize
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
YourspaceAppPagesOauth_authorize .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>Выбранный Google при настроенной интеграции
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> Google : <color:#8D8D8D>GET /google/start?purpose=login: при настройке; callback обменивает код
@enduml
`;case`ys_page_oauth_logout`:return`@startuml
title "YourSpace — Выход из подключённого продукта"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesOauth_logout>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesLogin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppAccounts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Выход из подключённого продукта\\n\\nВыйти из YourSpace через OIDC и вернуться в зарегистрированный продукт либо показать подтверждение. Доступен из продукта; существующая сессия YourSpace завершается при наличии." <<YourspaceAppPagesOauth_logout>> as YourspaceAppPagesOauth_logout
  rectangle "==Вход\\n\\nПроверить пароль или запустить вход через привязанный Google. Гость; повторный вход при force=1 или когда продукт требует MFA, которой нет у текущей сессии." <<YourspaceAppPagesLogin>> as YourspaceAppPagesLogin
}
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc
rectangle "==Сессии и аккаунты" <<YourspaceAppAccounts>> as YourspaceAppAccounts

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesOauth_logout : <color:#8D8D8D>GET /oauth/logout
YourspaceAppPagesOauth_logout .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>Отзывает текущую сессию и очищает cookie
YourspaceAppPagesOauth_logout .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Проверяет client_id и зарегистрированный post_logout_redirect_uri
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>GET /login
YourspaceAppPagesOauth_logout .[#8D8D8D,thickness=2].> YourspaceAppPagesLogin : <color:#8D8D8D>«Войти снова» с HTML-подтверждения
YourspaceAppPagesLogin .[#8D8D8D,thickness=2].> YourspaceAppAccounts : <color:#8D8D8D>GET /login и POST /login: сессия или passwordSignIn, Origin и лимит
@enduml
`;case`ys_page_error`:return`@startuml
title "YourSpace — Ошибка или недоступная страница"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesError>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppHtml>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppPagesAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Пользовательские страницы" <<YourspaceAppPages>> as YourspaceAppPages {
  skinparam RectangleBorderColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleFontColor<<YourspaceAppPages>> #3b82f6
  skinparam RectangleBorderStyle<<YourspaceAppPages>> dashed

  rectangle "==Ошибка или недоступная страница\\n\\nПоказать HTML 404, общий отказ или страницу ошибки действия. Гость или вошедший пользователь согласно исходному запросу." <<YourspaceAppPagesError>> as YourspaceAppPagesError
  rectangle "==Общая навигация\\n\\nПереключатель сайтов и навигация. GET / только перенаправляет. Общая шапка на HTML-ответах. Боковая панель появляется при сессии, «Управление» доступно суперадмину." <<YourspaceAppPagesShell>> as YourspaceAppPagesShell
  rectangle "==Справочник людей\\n\\nПоказать каталог участников, поиск и фильтр участия. Любой пользователь с действующей сессией." <<YourspaceAppPagesPeople>> as YourspaceAppPagesPeople
  rectangle "==Настройки и аккаунт\\n\\nОформление, язык, подсказки, контактная почта, пароль, привязка Google, коды восстановления, устройства и выгрузка данных. Любой вошедший пользователь для собственного аккаунта. Набор действий зависит от Google, MFA и свежести способа входа." <<YourspaceAppPagesAccount>> as YourspaceAppPagesAccount
}
rectangle "==HTML, локализация и навигация" <<YourspaceAppHtml>> as YourspaceAppHtml

Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesError : <color:#8D8D8D>HTML-обработчики Fastify и страницы ошибок действий
YourspaceAppPagesError .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>Статус HTTP и локализованное сообщение; 5xx включает ID запроса
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>GET /
YourspaceAppPagesError .[#8D8D8D,thickness=2].> YourspaceAppPagesShell : <color:#8D8D8D>«На главную» → /
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppHtml : <color:#8D8D8D>page, productBar: локаль, подключённые продукты и меню
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>GET /people
YourspaceAppPagesError .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>Локальная ошибка профиля возвращает к людям
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesPeople : <color:#8D8D8D>Ссылка «Люди»
Colleague .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>GET /account
YourspaceAppPagesError .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>Ошибка завершения устройства может вернуть к /account#sessions
YourspaceAppPagesShell .[#8D8D8D,thickness=2].> YourspaceAppPagesAccount : <color:#8D8D8D>Ссылка «Настройки и аккаунт»
@enduml
`;case`yourtask_pages`:return`@startuml
title "YourTask — карты пользовательских страниц"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_group_work>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_group_admin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_group_directory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_group_setup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
rectangle "==Пространства, доски и тикеты" <<YourtaskPageMapWebPage_group_work>> as YourtaskPageMapWebPage_group_work
rectangle "==Вход, аккаунт, доступ и эксплуатация" <<YourtaskPageMapWebPage_group_admin>> as YourtaskPageMapWebPage_group_admin
rectangle "==Организационные справочники" <<YourtaskPageMapWebPage_group_directory>> as YourtaskPageMapWebPage_group_directory
rectangle "==Конструктор и настройка процесса" <<YourtaskPageMapWebPage_group_setup>> as YourtaskPageMapWebPage_group_setup

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_group_work : <color:#8D8D8D>Маршруты: Пространства, доски и тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_group_admin : <color:#8D8D8D>Маршруты: Вход, аккаунт, доступ и эксплуатация
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_group_directory : <color:#8D8D8D>Маршруты: Организационные справочники
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_group_setup : <color:#8D8D8D>Маршруты: Конструктор и настройка процесса
@enduml
`;case`yourtask_pages_work`:return`@startuml
title "YourTask — Пространства, доски и тикеты"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_group_work>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree_branch>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards_id_mine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_link_document>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_trash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key_drawer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_search>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Пространства, доски и тикеты" <<YourtaskPageMapWebPage_group_work>> as YourtaskPageMapWebPage_group_work
rectangle "==Ветка тикета\\n\\n/spaces/:slug/tree?root=:key. Открыть дерево от заданного тикета и вернуться к его карточке. Действующая сессия. API проверяет доступ к корню и отдельно маскирует недоступные связанные узлы." <<YourtaskPageMapWebPage_spaces_slug_tree_branch>> as YourtaskPageMapWebPage_spaces_slug_tree_branch
rectangle "==Личная доска «Мои задачи»\\n\\n/boards/:id. Показать незавершённые назначения пользователя и очередь доработок. Личная доска с kind=mine доступна владельцу. API возвращает его очередь доработок." <<YourtaskPageMapWebPage_boards_id_mine>> as YourtaskPageMapWebPage_boards_id_mine
rectangle "==Связать документ YourWiki с карточками\\n\\n/link-document. Перейти из YourWiki, найти одну или несколько карточек и сохранить ссылку. После сохранения открыть связанную карточку либо вернуться к документу. Нужен доступ к документу YourWiki и полная видимость с правом редактирования каждой выбранной карточки. Архив и корзина не предлагаются." <<YourtaskPageMapWebPage_link_document>> as YourtaskPageMapWebPage_link_document
rectangle "==Корзина\\n\\n/trash. Показать удалённые тикеты и следы родителей. Восстановить, перепривязать или удалить окончательно при наличии права. Действующая сессия. Права и доступ к тикетам проверяются отдельно. Настройки хранения и окончательное удаление ограничиваются сервером." <<YourtaskPageMapWebPage_trash>> as YourtaskPageMapWebPage_trash
rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
rectangle "==Доски\\n\\n/boards. Открыть личные или командные доски и создать доску с TQL или из шаблона. Действующая сессия. API проверяет право создания доски пространства и права на шаблон. Личная доска принадлежит владельцу." <<YourtaskPageMapWebPage_boards>> as YourtaskPageMapWebPage_boards
rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
rectangle "==Доска\\n\\n/boards/:id. Открыть фильтры, вид или планирование. Создать карточку в ячейке с параметрами дорожки, переместить её в разрешённую колонку или поменять порядок вручную. Владелец личной доски или человек с доступом к пространству. Право на каждую карточку проверяется отдельно. Недоступные переходы отмечены штриховкой. Для перестановки нужен ручной порядок." <<YourtaskPageMapWebPage_boards_id>> as YourtaskPageMapWebPage_boards_id
rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
rectangle "==Карточка поверх доски\\n\\n/tickets/:key. Открыть карточку сбоку, сохранив фильтры и позицию доски. Закрыть панель или развернуть карточку на всю страницу. Внутренний переход с доски передаёт фоновый маршрут. Прямая ссылка открывает обычную страницу. Сервер в обоих случаях проверяет права на карточку." <<YourtaskPageMapWebPage_tickets_key_drawer>> as YourtaskPageMapWebPage_tickets_key_drawer
rectangle "==Поиск TQL\\n\\n/search. Искать по тексту и TQL, использовать чипы, сохранять запросы и открывать результаты. Параметр space сужает поиск, q запускает условие. Сессия. API считает только доступные тикеты. Общий фильтр требует права boards_space в пространстве." <<YourtaskPageMapWebPage_search>> as YourtaskPageMapWebPage_search
rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key

YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>/
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>/spaces/:slug
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>/spaces/:slug?tab=boards
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>/spaces/:slug?tab=tickets
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>/spaces/:slug?tab=milestones
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>/spaces/:slug?tab=links
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>/spaces/:slug?tab=settings
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>/spaces/:slug/tree
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree_branch : <color:#8D8D8D>/spaces/:slug/tree?root=:key
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>/boards
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Все доски
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>/boards/:id
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открыть доску пространства
YourtaskPageMapWebPage_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открыть доску или результат создания
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Пространство-владелец
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Список досок
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id_mine : <color:#8D8D8D>/boards/:id
YourtaskPageMapWebPage_boards_id_mine .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Список досок
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>/tickets/:key
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет или результат создания
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть узел
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Вернуться к корню или открыть узел
YourtaskPageMapWebPage_boards_id_mine .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть баг, фичу или карточку
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Вернуться к пространству
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree_branch : <color:#8D8D8D>Открыть ветку тикета
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key_drawer : <color:#8D8D8D>/tickets/:key
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key_drawer : <color:#8D8D8D>Открыть карточку поверх доски
YourtaskPageMapWebPage_tickets_key_drawer .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Закрыть и вернуться на доску
YourtaskPageMapWebPage_tickets_key_drawer .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Развернуть на всю страницу
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_search : <color:#8D8D8D>/search
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_search : <color:#8D8D8D>Поиск и нагрузка участника
YourtaskPageMapWebPage_search .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть результат
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_link_document : <color:#8D8D8D>/link-document
YourtaskPageMapWebPage_link_document .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть связанную карточку
YourtaskPageMapWebPage_group_work .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_trash : <color:#8D8D8D>/trash
YourtaskPageMapWebPage_trash .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открыть тикеты пространства по следу родителя
@enduml
`;case`yourtask_pages_admin`:return`@startuml
title "YourTask — Вход, аккаунт, доступ и эксплуатация"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_group_admin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_login>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_help>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_access_profiles_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_settings_notifications>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_settings_backup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_id_self>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_access>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_catalog_report>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_settings_sessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_integrations_ys_ai>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Вход, аккаунт, доступ и эксплуатация" <<YourtaskPageMapWebPage_group_admin>> as YourtaskPageMapWebPage_group_admin
rectangle "==Вход\\n\\n/login. Войти через общий экран SDK. Выбрать язык или сервис, при ошибке повторить загрузку конфигурации. Перед входом запоминается допустимый адрес возврата. Административные права требуют подтверждения MFA." <<YourtaskPageMapWebPage_login>> as YourtaskPageMapWebPage_login
rectangle "==Справка\\n\\n/help. Прочитать встроенное руководство пользователя и администратора на языке интерфейса. Действующая сессия." <<YourtaskPageMapWebPage_help>> as YourtaskPageMapWebPage_help
rectangle "==Карточка профиля прав\\n\\n/access/profiles/:id. Открыть прямую ссылку на профиль и проверить его настройки. Для назначения ролей вернуться к списку участников. Системные профили доступны только для чтения. Действия с пользовательским профилем зависят от полномочий." <<YourtaskPageMapWebPage_access_profiles_id>> as YourtaskPageMapWebPage_access_profiles_id
rectangle "==Настройки уведомлений\\n\\n/settings/notifications. Настроить события и доступные каналы получения уведомлений. Действующая сессия. Настройки текущего аккаунта." <<YourtaskPageMapWebPage_settings_notifications>> as YourtaskPageMapWebPage_settings_notifications
rectangle "==Резервное копирование\\n\\n/settings/backup. Настроить расписание и хранение, посмотреть состояние и запустить копию вручную. Системный суперадмин с подтверждённым MFA. В режиме обслуживания обычные пользовательские операции приостановлены." <<YourtaskPageMapWebPage_settings_backup>> as YourtaskPageMapWebPage_settings_backup
rectangle "==Bot и подтверждение карточек\\n\\n/integrations/ys-ai/ticket-plans/:id. Сравнить значения и подтвердить показанную редакцию плана. Действующая сессия. Подтверждение собственного плана с проверкой прав на создание." <<YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id>> as YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id
rectangle "==Люди\\n\\n/people. Найти коллегу по имени, нику или логину. Уточнить команду, открыть краткую карточку, затем полный профиль. Деактивированные коллеги отображаются по запросу. Действующая сессия. Сервер применяет видимость к записям каталога." <<YourtaskPageMapWebPage_people>> as YourtaskPageMapWebPage_people
rectangle "==Свой профиль\\n\\n/people/:id. Изменить язык, тему, анимацию и обучение и открыть управление сеансами или ключом. Действующая сессия. Персональные настройки показываются при совпадении id с текущим пользователем." <<YourtaskPageMapWebPage_people_id_self>> as YourtaskPageMapWebPage_people_id_self
rectangle "==Права, участники и роли\\n\\n/access. Выбрать пространство, найти коллегу, проверить его прямые и унаследованные роли. Назначить или снять одну либо несколько ролей. В каталоге ролей изменить права ПМа на свободные карточки. ПМ назначает рабочие роли ниже себя. Лид создаёт роли, управляет ими и назначает ПМов. Администратор назначает лидов. Только системный суперадмин меняет защиту пространства, выдаёт статус администратора и открывает журнал." <<YourtaskPageMapWebPage_access>> as YourtaskPageMapWebPage_access
rectangle "==Сверка справочника\\n\\n/people/catalog-report. Просмотреть расхождения с YourSpace, запустить синхронизацию или разрешить конфликт. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_people_catalog_report>> as YourtaskPageMapWebPage_people_catalog_report
rectangle "==Сеансы\\n\\n/settings/sessions. Увидеть устройства и сроки входа, завершить один сеанс, другие сеансы или все сразу. Вкладки одного профиля браузера используют один вход. Только собственные сеансы. Продолжительность задаёт установка. Отзыв и выход прекращают доступ досрочно." <<YourtaskPageMapWebPage_settings_sessions>> as YourtaskPageMapWebPage_settings_sessions
rectangle "==Bot и подключение\\n\\n/integrations/ys-ai. Выпустить или отозвать ключ от собственного имени. Выпущенный ключ показывается в интерфейсе один раз. Действующая сессия и связанная учётная запись YourSpace. Изменения касаются текущего пользователя." <<YourtaskPageMapWebPage_integrations_ys_ai>> as YourtaskPageMapWebPage_integrations_ys_ai
rectangle "==Карточка участника\\n\\n/people/:id. Посмотреть доступные данные человека и редактировать поля YourTask при наличии прав. Сессия и доступ к справочнику. Состав полей зависит от видимости. Организационные данные меняет администратор, личные настройки меняет сам сотрудник." <<YourtaskPageMapWebPage_people_id>> as YourtaskPageMapWebPage_people_id

YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_login : <color:#8D8D8D>/login
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_help : <color:#8D8D8D>/help
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_access : <color:#8D8D8D>/access
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_access_profiles_id : <color:#8D8D8D>/access/profiles/:id
YourtaskPageMapWebPage_access_profiles_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_access : <color:#8D8D8D>Назад к профилям и выдачам
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_notifications : <color:#8D8D8D>/settings/notifications
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_sessions : <color:#8D8D8D>/settings/sessions
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_backup : <color:#8D8D8D>/settings/backup
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_integrations_ys_ai : <color:#8D8D8D>/integrations/ys-ai
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id : <color:#8D8D8D>/integrations/ys-ai/ticket-plans/:id
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people : <color:#8D8D8D>/people
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>/people/catalog-report
YourtaskPageMapWebPage_people .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Отчёт каталога для суперадмина
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>/people/:id
YourtaskPageMapWebPage_people .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открыть участника
YourtaskPageMapWebPage_people_catalog_report .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открыть карточку участника из отчёта
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people : <color:#8D8D8D>Назад к каталогу
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Открыть отчёт каталога при наличии права
YourtaskPageMapWebPage_group_admin .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id_self : <color:#8D8D8D>/people/:id
YourtaskPageMapWebPage_people_id_self .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_sessions : <color:#8D8D8D>Открыть сеансы
YourtaskPageMapWebPage_people_id_self .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_integrations_ys_ai : <color:#8D8D8D>Управлять доступом бота
@enduml
`;case`yourtask_pages_directory`:return`@startuml
title "YourTask — Организационные справочники"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_group_directory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_guilds>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_teams>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_dimensions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_guilds_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_teams_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_dimensions_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Организационные справочники" <<YourtaskPageMapWebPage_group_directory>> as YourtaskPageMapWebPage_group_directory
rectangle "==Колодцы\\n\\n/guilds. Открыть группу или создать новую. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_guilds>> as YourtaskPageMapWebPage_guilds
rectangle "==Фичекоманды\\n\\n/teams. Открыть группу или создать новую. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_teams>> as YourtaskPageMapWebPage_teams
rectangle "==Измерения\\n\\n/dimensions. Просмотреть и добавить поля группировки и списки значений. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_dimensions>> as YourtaskPageMapWebPage_dimensions
rectangle "==Колодец\\n\\n/guilds/:id. Изменить состав, руководителя или параметры колодца. Признак геймдизайна задаётся отдельно и не меняется при переименовании. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_guilds_id>> as YourtaskPageMapWebPage_guilds_id
rectangle "==Фичекоманда\\n\\n/teams/:id. Посмотреть и настроить группу, её состав и руководителя. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_teams_id>> as YourtaskPageMapWebPage_teams_id
rectangle "==Карточка измерения\\n\\n/dimensions/:id. Изменить имя, варианты списка и множественный выбор. Действующая сессия. Управление ограничено суперадмином. Системные измерения защищены от удаления." <<YourtaskPageMapWebPage_dimensions_id>> as YourtaskPageMapWebPage_dimensions_id

YourtaskPageMapWebPage_group_directory .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds : <color:#8D8D8D>/guilds
YourtaskPageMapWebPage_group_directory .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds_id : <color:#8D8D8D>/guilds/:id
YourtaskPageMapWebPage_guilds .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds_id : <color:#8D8D8D>Открыть карточку группы
YourtaskPageMapWebPage_guilds_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds : <color:#8D8D8D>К списку групп
YourtaskPageMapWebPage_group_directory .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams : <color:#8D8D8D>/teams
YourtaskPageMapWebPage_group_directory .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams_id : <color:#8D8D8D>/teams/:id
YourtaskPageMapWebPage_teams .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams_id : <color:#8D8D8D>Открыть карточку группы
YourtaskPageMapWebPage_teams_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams : <color:#8D8D8D>К списку групп
YourtaskPageMapWebPage_group_directory .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions : <color:#8D8D8D>/dimensions
YourtaskPageMapWebPage_group_directory .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions_id : <color:#8D8D8D>/dimensions/:id
YourtaskPageMapWebPage_dimensions .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions_id : <color:#8D8D8D>Открыть измерение
YourtaskPageMapWebPage_dimensions_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions : <color:#8D8D8D>К списку измерений
@enduml
`;case`yourtask_pages_setup`:return`@startuml
title "YourTask — Конструктор и настройка процесса"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_group_setup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_process_hints>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id_scheme_space>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_fields>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_estimates>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_estimates_space>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_link_types>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tags>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_attachment_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_fields_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id_scheme>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_templates_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Конструктор и настройка процесса" <<YourtaskPageMapWebPage_group_setup>> as YourtaskPageMapWebPage_group_setup
rectangle "==Как у нас\\n\\n/process-hints. Настроить русские и английские подсказки для типов, статусов и полей, при необходимости добавить ссылку на регламент. Действующая сессия. Управление — администратор или участник с правом configure для цели." <<YourtaskPageMapWebPage_process_hints>> as YourtaskPageMapWebPage_process_hints
rectangle "==Типы тикетов\\n\\n/types. Открыть описание типа или создать новый тип для всей установки. Создание и редактирование общих типов доступны в том числе ПМам и лидам с правом управления типами. Эта операция влияет на все пространства." <<YourtaskPageMapWebPage_types>> as YourtaskPageMapWebPage_types
rectangle "==Схема статусов пространства\\n\\n/types/:id/scheme?space=:spaceId. Просмотреть унаследованную схему или переопределить её для выбранного пространства. Сессия и доступ к пространству. Изменение — администратор или configure в выбранном пространстве." <<YourtaskPageMapWebPage_types_id_scheme_space>> as YourtaskPageMapWebPage_types_id_scheme_space
rectangle "==Поля тикетов\\n\\n/fields. Посмотреть поля и их использование, добавить новое поле. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_fields>> as YourtaskPageMapWebPage_fields
rectangle "==Шкалы оценок\\n\\n/estimates. Настроить шкалы и глобальный перевод оценок в дни. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_estimates>> as YourtaskPageMapWebPage_estimates
rectangle "==Конвертер оценок пространства\\n\\n/estimates?space=:spaceId. Посмотреть унаследованный конвертер либо задать правило для отдельного пространства. Действующая сессия и видимость пространства. Изменение и сброс — администратор." <<YourtaskPageMapWebPage_estimates_space>> as YourtaskPageMapWebPage_estimates_space
rectangle "==Типы связей\\n\\n/link-types. Настроить названия направленных и симметричных связей. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_link_types>> as YourtaskPageMapWebPage_link_types
rectangle "==Теги\\n\\n/tags. Просмотреть, переименовать или объединить глобальные теги. Действующая сессия. Управление — право tags или администратор. Сервер проверяет права по затронутым тикетам." <<YourtaskPageMapWebPage_tags>> as YourtaskPageMapWebPage_tags
rectangle "==Ограничения вложений\\n\\n/attachment-settings. Настроить лимиты и поддерживаемые категории, добавить собственный тип. Действующая сессия. Чтение доступно участникам. Управление — суперадмин." <<YourtaskPageMapWebPage_attachment_settings>> as YourtaskPageMapWebPage_attachment_settings
rectangle "==Настройка типа\\n\\n/types/:id. Изменить обозначение, цвет, значок, поля и категорию отчётов YourDash. Новый пользовательский тип по умолчанию учитывается как задача. Редактирование зависит от права управления общими типами. Отдельно проверяются конфигурация полей и схемы пространства." <<YourtaskPageMapWebPage_types_id>> as YourtaskPageMapWebPage_types_id
rectangle "==Настройка поля\\n\\n/fields/:id. Просмотреть использование и настроить изменяемые параметры поля и маскирование. Действующая сессия. Чтение доступно участникам. Управление — администратор. Удаление проверяет использование поля." <<YourtaskPageMapWebPage_fields_id>> as YourtaskPageMapWebPage_fields_id
rectangle "==Схема статусов\\n\\n/types/:id/scheme. Просмотреть и изменить глобальную схему статусов типа. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_types_id_scheme>> as YourtaskPageMapWebPage_types_id_scheme
rectangle "==Шаблон тикета\\n\\n/templates/:id. Настроить предзаполненное описание, чеклист и значения полей. Действующая сессия. Чтение доступно участникам. Управление — администратор. Системный шаблон защищён от удаления." <<YourtaskPageMapWebPage_templates_id>> as YourtaskPageMapWebPage_templates_id

YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_process_hints : <color:#8D8D8D>/process-hints
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types : <color:#8D8D8D>/types
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>/types/:id
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открыть или создать тип
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types : <color:#8D8D8D>К списку типов
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>/types/:id/scheme
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открыть схему статусов
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открыть схему статусов
YourtaskPageMapWebPage_types_id_scheme .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Назад к типу тикета
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme_space : <color:#8D8D8D>/types/:id/scheme?space=:spaceId
YourtaskPageMapWebPage_types_id_scheme_space .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Назад к типу тикета
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>/templates/:id
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открыть шаблон типа
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открыть редактор шаблона
YourtaskPageMapWebPage_templates_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Вернуться к типу
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields : <color:#8D8D8D>/fields
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields_id : <color:#8D8D8D>/fields/:id
YourtaskPageMapWebPage_fields .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields_id : <color:#8D8D8D>Открыть свойства поля
YourtaskPageMapWebPage_fields_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields : <color:#8D8D8D>К списку полей
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_estimates : <color:#8D8D8D>/estimates
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_estimates_space : <color:#8D8D8D>/estimates?space=:spaceId
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_link_types : <color:#8D8D8D>/link-types
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tags : <color:#8D8D8D>/tags
YourtaskPageMapWebPage_group_setup .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_attachment_settings : <color:#8D8D8D>/attachment-settings
@enduml
`;case`yourtask_page_spaces`:return`@startuml
title "YourTask — Пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces; POST /api/v1/spaces. Видимые пространства и создание по имени." <<YourtaskPageMapApiPage_spaces_1>> as YourtaskPageMapApiPage_spaces_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/space-templates; POST /api/v1/space-templates/:id/instantiate. Список шаблонов и развёртывание нового пространства." <<YourtaskPageMapApiPage_spaces_2>> as YourtaskPageMapApiPage_spaces_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_1 : <color:#8D8D8D>GET /api/v1/spaces; POST /api/v1/spaces
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_2 : <color:#8D8D8D>GET /api/v1/space-templates; POST /api/v1/space-templates/:id/instantiate
YourtaskPageMapApiPage_spaces_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
@enduml
`;case`yourtask_page_spaces_slug`:return`@startuml
title "YourTask — Обзор пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_1>> as YourtaskPageMapApiPage_spaces_slug_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapApiPage_spaces_slug_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
@enduml
`;case`yourtask_page_spaces_slug_boards`:return`@startuml
title "YourTask — Доски пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_boards_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_boards_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Доски\\n\\n/boards. Открыть личные или командные доски и создать доску с TQL или из шаблона. Действующая сессия. API проверяет право создания доски пространства и права на шаблон. Личная доска принадлежит владельцу." <<YourtaskPageMapWebPage_boards>> as YourtaskPageMapWebPage_boards
  rectangle "==Доска\\n\\n/boards/:id. Открыть фильтры, вид или планирование. Создать карточку в ячейке с параметрами дорожки, переместить её в разрешённую колонку или поменять порядок вручную. Владелец личной доски или человек с доступом к пространству. Право на каждую карточку проверяется отдельно. Недоступные переходы отмечены штриховкой. Для перестановки нужен ручной порядок." <<YourtaskPageMapWebPage_boards_id>> as YourtaskPageMapWebPage_boards_id
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_boards_1>> as YourtaskPageMapApiPage_spaces_slug_boards_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/boards. Список доступных досок, отобранный по владельцу пространства в SpaceBoards." <<YourtaskPageMapApiPage_spaces_slug_boards_2>> as YourtaskPageMapApiPage_spaces_slug_boards_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_boards_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_boards_2 : <color:#8D8D8D>GET /api/v1/boards
YourtaskPageMapApiPage_spaces_slug_boards_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_boards_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Все доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открыть доску пространства
YourtaskPageMapWebPage_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открыть доску или результат создания
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Пространство-владелец
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Список досок
@enduml
`;case`yourtask_page_spaces_slug_tickets`:return`@startuml
title "YourTask — Тикеты пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_tickets_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_tickets_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_tickets_1>> as YourtaskPageMapApiPage_spaces_slug_tickets_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/tickets?spaceId=:id; POST /api/v1/tickets; POST /api/v1/tickets/bulk. Тикеты пространства, базовые поля, поиск и разрешённые изменения." <<YourtaskPageMapApiPage_spaces_slug_tickets_2>> as YourtaskPageMapApiPage_spaces_slug_tickets_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_tickets_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_tickets_2 : <color:#8D8D8D>GET /api/v1/tickets?spaceId=:id; POST /api/v1/tickets; POST /api/v1/tickets/bulk
YourtaskPageMapApiPage_spaces_slug_tickets_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_tickets_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет или результат создания
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть узел
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет вехи
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Вернуться к пространству
@enduml
`;case`yourtask_page_spaces_slug_milestones`:return`@startuml
title "YourTask — Вехи пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_milestones_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_milestones_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_milestones_1>> as YourtaskPageMapApiPage_spaces_slug_milestones_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/spaces/:id/milestones; DELETE /api/v1/spaces/:id/milestones/:ticketKey. Ссылки на исходные тикеты, заголовок, время закрепления, право снятия." <<YourtaskPageMapApiPage_spaces_slug_milestones_2>> as YourtaskPageMapApiPage_spaces_slug_milestones_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_milestones_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_milestones_2 : <color:#8D8D8D>GET /api/v1/spaces/:id/milestones; DELETE /api/v1/spaces/:id/milestones/:ticketKey
YourtaskPageMapApiPage_spaces_slug_milestones_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_milestones_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет или результат создания
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть узел
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Вернуться к пространству
@enduml
`;case`yourtask_page_spaces_slug_links`:return`@startuml
title "YourTask — Закреплённые ссылки"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_links_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_links_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_links_1>> as YourtaskPageMapApiPage_spaces_slug_links_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/spaces/:id/pinned-links; POST /api/v1/spaces/:id/pinned-links; DELETE /api/v1/pinned-links/:id. Заголовок, адрес и порядок закрепления." <<YourtaskPageMapApiPage_spaces_slug_links_2>> as YourtaskPageMapApiPage_spaces_slug_links_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_links_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_links_2 : <color:#8D8D8D>GET /api/v1/spaces/:id/pinned-links; POST /api/v1/spaces/:id/pinned-links; DELETE /api/v1/pinned-links/:id
YourtaskPageMapApiPage_spaces_slug_links_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_links_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
@enduml
`;case`yourtask_page_spaces_slug_settings`:return`@startuml
title "YourTask — Настройки пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id_scheme_space>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_estimates_space>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_settings_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_settings_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_settings_3>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_settings_4>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Схема статусов пространства\\n\\n/types/:id/scheme?space=:spaceId. Просмотреть унаследованную схему или переопределить её для выбранного пространства. Сессия и доступ к пространству. Изменение — администратор или configure в выбранном пространстве." <<YourtaskPageMapWebPage_types_id_scheme_space>> as YourtaskPageMapWebPage_types_id_scheme_space
  rectangle "==Конвертер оценок пространства\\n\\n/estimates?space=:spaceId. Посмотреть унаследованный конвертер либо задать правило для отдельного пространства. Действующая сессия и видимость пространства. Изменение и сброс — администратор." <<YourtaskPageMapWebPage_estimates_space>> as YourtaskPageMapWebPage_estimates_space
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_settings_1>> as YourtaskPageMapApiPage_spaces_slug_settings_1
  rectangle "==Дополнительный API\\n\\nPATCH /api/v1/spaces/:id. Название, подчинение, пороги старения." <<YourtaskPageMapApiPage_spaces_slug_settings_2>> as YourtaskPageMapApiPage_spaces_slug_settings_2
  rectangle "==Связанный API\\n\\nGET /api/v1/spaces/:id/export. NDJSON с разрешёнными данными пространства. Событие экспорта записывается в журнал." <<YourtaskPageMapApiPage_spaces_slug_settings_3>> as YourtaskPageMapApiPage_spaces_slug_settings_3
  rectangle "==API 4\\n\\nGET /api/v1/space-templates; POST /api/v1/spaces/:id/templates; PATCH /api/v1/space-templates/:id; DELETE /api/v1/space-templates/:id. Шаблоны пространства и их управление." <<YourtaskPageMapApiPage_spaces_slug_settings_4>> as YourtaskPageMapApiPage_spaces_slug_settings_4
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_settings_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_settings_2 : <color:#8D8D8D>PATCH /api/v1/spaces/:id
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_settings_3 : <color:#8D8D8D>GET /api/v1/spaces/:id/export
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_settings_4 : <color:#8D8D8D>GET /api/v1/space-templates; POST /api/v1/spaces/:id/templates; PATCH /api/v1/space-templates/:id; DELETE /api/v1/space-templates/:id
YourtaskPageMapApiPage_spaces_slug_settings_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_settings_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_settings_3 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_settings_4 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme_space : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme_space : <color:#8D8D8D>Схема типа в пространстве
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_estimates_space : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_estimates_space : <color:#8D8D8D>Конвертер оценок пространства
@enduml
`;case`yourtask_page_spaces_slug_tree`:return`@startuml
title "YourTask — Дерево пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_tree_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_tree_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Дерево пространства\\n\\n/spaces/:slug/tree. Просмотреть и перестроить иерархию тикетов пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для переноса, создания и вложения сервер проверяет права и отсутствие цикла." <<YourtaskPageMapWebPage_spaces_slug_tree>> as YourtaskPageMapWebPage_spaces_slug_tree
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_tree_1>> as YourtaskPageMapApiPage_spaces_slug_tree_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/tree?spaceId=:id; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap. Видимые узлы, связи, порядок и команды переноса." <<YourtaskPageMapApiPage_spaces_slug_tree_2>> as YourtaskPageMapApiPage_spaces_slug_tree_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_tree_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_tree_2 : <color:#8D8D8D>GET /api/v1/tree?spaceId=:id; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap
YourtaskPageMapApiPage_spaces_slug_tree_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_tree_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree : <color:#8D8D8D>Дерево
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть узел
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет или результат создания
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет вехи
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Вернуться к пространству
@enduml
`;case`yourtask_page_spaces_slug_tree_branch`:return`@startuml
title "YourTask — Ветка тикета"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree_branch>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_tree_branch_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_spaces_slug_tree_branch_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_milestones>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_links>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Ветка тикета\\n\\n/spaces/:slug/tree?root=:key. Открыть дерево от заданного тикета и вернуться к его карточке. Действующая сессия. API проверяет доступ к корню и отдельно маскирует недоступные связанные узлы." <<YourtaskPageMapWebPage_spaces_slug_tree_branch>> as YourtaskPageMapWebPage_spaces_slug_tree_branch
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Доски пространства\\n\\n/spaces/:slug?tab=boards. Показать рабочие доски именно этого пространства. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug_boards>> as YourtaskPageMapWebPage_spaces_slug_boards
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
  rectangle "==Вехи пространства\\n\\n/spaces/:slug?tab=milestones. Показать закреплённые ссылки на завершённые тикеты и открыть исходную карточку. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. В списке остаются тикеты с полным доступом. Изменение закрепления проверяет возможность управления вехой по тикету." <<YourtaskPageMapWebPage_spaces_slug_milestones>> as YourtaskPageMapWebPage_spaces_slug_milestones
  rectangle "==Закреплённые ссылки\\n\\n/spaces/:slug?tab=links. Прочитать и открыть закреплённые ссылки пространства. Редактор добавляет и удаляет ссылки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для изменений сервер проверяет право настройки досок пространства." <<YourtaskPageMapWebPage_spaces_slug_links>> as YourtaskPageMapWebPage_spaces_slug_links
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
  rectangle "==Настройки пространства\\n\\n/spaces/:slug?tab=settings. Настроить название, подчинение, старение и шаблоны, перейти к схемам и оценкам, выгрузить NDJSON. По правам конкретного пространства. Проверки настроек, схем, автоматизации, экспорта и системных операций независимы. Видимость пространства не даёт прав на все его настройки." <<YourtaskPageMapWebPage_spaces_slug_settings>> as YourtaskPageMapWebPage_spaces_slug_settings
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/spaces/:slug. Имя, идентификатор, роль и эффективные права видимого пространства." <<YourtaskPageMapApiPage_spaces_slug_tree_branch_1>> as YourtaskPageMapApiPage_spaces_slug_tree_branch_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/tree?rootKey=:key; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap. Дерево от корня, дочерние связи и разрешённые изменения." <<YourtaskPageMapApiPage_spaces_slug_tree_branch_2>> as YourtaskPageMapApiPage_spaces_slug_tree_branch_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree_branch : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_tree_branch_1 : <color:#8D8D8D>GET /api/v1/spaces/:slug
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_spaces_slug_tree_branch_2 : <color:#8D8D8D>GET /api/v1/tree?rootKey=:key; POST /api/v1/tickets/move; POST /api/v1/tickets/wrap
YourtaskPageMapApiPage_spaces_slug_tree_branch_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_spaces_slug_tree_branch_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открыть карточку или созданное пространство
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_links .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_settings : <color:#8D8D8D>Настройки
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Все пространства
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_boards : <color:#8D8D8D>Доски
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Тикеты
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_milestones : <color:#8D8D8D>Вехи
YourtaskPageMapWebPage_spaces_slug_settings .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_links : <color:#8D8D8D>Ссылки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Вернуться к корню или открыть узел
YourtaskPageMapWebPage_spaces_slug_tickets .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет или результат создания
YourtaskPageMapWebPage_spaces_slug_milestones .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть тикет вехи
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree_branch : <color:#8D8D8D>Открыть ветку тикета
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Вернуться к пространству
@enduml
`;case`yourtask_page_boards`:return`@startuml
title "YourTask — Доски"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Доски\\n\\n/boards. Открыть личные или командные доски и создать доску с TQL или из шаблона. Действующая сессия. API проверяет право создания доски пространства и права на шаблон. Личная доска принадлежит владельцу." <<YourtaskPageMapWebPage_boards>> as YourtaskPageMapWebPage_boards
  rectangle "==Доска\\n\\n/boards/:id. Открыть фильтры, вид или планирование. Создать карточку в ячейке с параметрами дорожки, переместить её в разрешённую колонку или поменять порядок вручную. Владелец личной доски или человек с доступом к пространству. Право на каждую карточку проверяется отдельно. Недоступные переходы отмечены штриховкой. Для перестановки нужен ручной порядок." <<YourtaskPageMapWebPage_boards_id>> as YourtaskPageMapWebPage_boards_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/boards; POST /api/v1/boards. Доступные доски и создание из черновика TQL." <<YourtaskPageMapApiPage_boards_1>> as YourtaskPageMapApiPage_boards_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/board-templates; POST /api/v1/board-templates/:id/instantiate. Параметризованные шаблоны и создание по выбранной команде или колодцу." <<YourtaskPageMapApiPage_boards_2>> as YourtaskPageMapApiPage_boards_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_1 : <color:#8D8D8D>GET /api/v1/boards; POST /api/v1/boards
YourtaskPageMapWebPage_boards .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_2 : <color:#8D8D8D>GET /api/v1/board-templates; POST /api/v1/board-templates/:id/instantiate
YourtaskPageMapApiPage_boards_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_boards_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открыть доску или результат создания
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Список досок
@enduml
`;case`yourtask_page_boards_id`:return`@startuml
title "YourTask — Доска"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_search>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key_drawer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_id_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_id_3>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_id_4>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Доска\\n\\n/boards/:id. Открыть фильтры, вид или планирование. Создать карточку в ячейке с параметрами дорожки, переместить её в разрешённую колонку или поменять порядок вручную. Владелец личной доски или человек с доступом к пространству. Право на каждую карточку проверяется отдельно. Недоступные переходы отмечены штриховкой. Для перестановки нужен ручной порядок." <<YourtaskPageMapWebPage_boards_id>> as YourtaskPageMapWebPage_boards_id
  rectangle "==Доски\\n\\n/boards. Открыть личные или командные доски и создать доску с TQL или из шаблона. Действующая сессия. API проверяет право создания доски пространства и права на шаблон. Личная доска принадлежит владельцу." <<YourtaskPageMapWebPage_boards>> as YourtaskPageMapWebPage_boards
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
  rectangle "==Поиск TQL\\n\\n/search. Искать по тексту и TQL, использовать чипы, сохранять запросы и открывать результаты. Параметр space сужает поиск, q запускает условие. Сессия. API считает только доступные тикеты. Общий фильтр требует права boards_space в пространстве." <<YourtaskPageMapWebPage_search>> as YourtaskPageMapWebPage_search
  rectangle "==Карточка поверх доски\\n\\n/tickets/:key. Открыть карточку сбоку, сохранив фильтры и позицию доски. Закрыть панель или развернуть карточку на всю страницу. Внутренний переход с доски передаёт фоновый маршрут. Прямая ссылка открывает обычную страницу. Сервер в обоих случаях проверяет права на карточку." <<YourtaskPageMapWebPage_tickets_key_drawer>> as YourtaskPageMapWebPage_tickets_key_drawer
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move. Определение доски, личные настройки, зоны, счётчики WIP и карточки с полным доступом." <<YourtaskPageMapApiPage_boards_id_1>> as YourtaskPageMapApiPage_boards_id_1
  rectangle "==Дополнительный API\\n\\nPATCH /api/v1/boards/:id; PUT /api/v1/boards/:id/zones; POST /api/v1/boards/:id/tickets. Общие настройки, зоны и новый тикет с контекстом колонки." <<YourtaskPageMapApiPage_boards_id_2>> as YourtaskPageMapApiPage_boards_id_2
  rectangle "==Связанный API\\n\\nGET /api/v1/events. События обновления для активных досок." <<YourtaskPageMapApiPage_boards_id_3>> as YourtaskPageMapApiPage_boards_id_3
  rectangle "==API 4\\n\\nPOST /api/v1/boards/:id/order. Сохранение ручного порядка в колонке. Настройки фильтра не меняют порядок других досок." <<YourtaskPageMapApiPage_boards_id_4>> as YourtaskPageMapApiPage_boards_id_4
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_id_1 : <color:#8D8D8D>GET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_id_2 : <color:#8D8D8D>PATCH /api/v1/boards/:id; PUT /api/v1/boards/:id/zones; POST /api/v1/boards/:id/tickets
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_id_3 : <color:#8D8D8D>GET /api/v1/events
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_id_4 : <color:#8D8D8D>POST /api/v1/boards/:id/order
YourtaskPageMapApiPage_boards_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_boards_id_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_boards_id_4 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Список досок
YourtaskPageMapWebPage_boards .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открыть доску или результат создания
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Пространство-владелец
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_search : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_search : <color:#8D8D8D>Поиск и нагрузка участника
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key_drawer : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key_drawer : <color:#8D8D8D>Открыть карточку поверх доски
YourtaskPageMapWebPage_tickets_key_drawer .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Закрыть и вернуться на доску
@enduml
`;case`yourtask_page_boards_id_mine`:return`@startuml
title "YourTask — Личная доска «Мои задачи»"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards_id_mine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_id_mine_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_boards_id_mine_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Личная доска «Мои задачи»\\n\\n/boards/:id. Показать незавершённые назначения пользователя и очередь доработок. Личная доска с kind=mine доступна владельцу. API возвращает его очередь доработок." <<YourtaskPageMapWebPage_boards_id_mine>> as YourtaskPageMapWebPage_boards_id_mine
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
  rectangle "==Доски\\n\\n/boards. Открыть личные или командные доски и создать доску с TQL или из шаблона. Действующая сессия. API проверяет право создания доски пространства и права на шаблон. Личная доска принадлежит владельцу." <<YourtaskPageMapWebPage_boards>> as YourtaskPageMapWebPage_boards
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move. Определение доски, личные настройки, зоны, счётчики WIP и карточки с полным доступом." <<YourtaskPageMapApiPage_boards_id_mine_1>> as YourtaskPageMapApiPage_boards_id_mine_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/rework/mine. Доработка, связанная с пользователем, и ссылки на баги и фичи." <<YourtaskPageMapApiPage_boards_id_mine_2>> as YourtaskPageMapApiPage_boards_id_mine_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id_mine : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id_mine .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_id_mine_1 : <color:#8D8D8D>GET /api/v1/boards/:id; PUT /api/v1/boards/:id/prefs; POST /api/v1/boards/:id/move
YourtaskPageMapWebPage_boards_id_mine .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_boards_id_mine_2 : <color:#8D8D8D>GET /api/v1/rework/mine
YourtaskPageMapApiPage_boards_id_mine_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_boards_id_mine_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id_mine .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть баг, фичу или карточку
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_boards_id_mine .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards : <color:#8D8D8D>Список досок
@enduml
`;case`yourtask_page_tickets_key`:return`@startuml
title "YourTask — Карточка тикета"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tree_branch>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_tickets_key_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_tickets_key_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_tickets_key_3>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_tickets_key_4>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_tickets_key_5>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskAttachments>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
  rectangle "==Ветка тикета\\n\\n/spaces/:slug/tree?root=:key. Открыть дерево от заданного тикета и вернуться к его карточке. Действующая сессия. API проверяет доступ к корню и отдельно маскирует недоступные связанные узлы." <<YourtaskPageMapWebPage_spaces_slug_tree_branch>> as YourtaskPageMapWebPage_spaces_slug_tree_branch
  rectangle "==Обзор пространства\\n\\n/spaces/:slug. Показать доступный рабочий контекст и быстрые переходы к доскам, тикетам и дереву. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты." <<YourtaskPageMapWebPage_spaces_slug>> as YourtaskPageMapWebPage_spaces_slug
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility. Поля тикета, состояние рабочего процесса и настройки видимости." <<YourtaskPageMapApiPage_tickets_key_1>> as YourtaskPageMapApiPage_tickets_key_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/tickets/:key/history; GET/POST /api/v1/tickets/:key/comments. История изменений, обсуждение и права на просмотр комментариев." <<YourtaskPageMapApiPage_tickets_key_2>> as YourtaskPageMapApiPage_tickets_key_2
  rectangle "==Связанный API\\n\\nGET/POST /api/v1/tickets/:key/links; GET/POST /api/v1/tickets/:key/web-links. Связи с доступными тикетами и внешние ссылки." <<YourtaskPageMapApiPage_tickets_key_3>> as YourtaskPageMapApiPage_tickets_key_3
  rectangle "==API 4\\n\\nGET /api/v1/tickets/:key/attachments; POST /api/v1/tickets/:key/uploads; GET/DELETE /api/v1/attachments/:id. Метаданные вложений, лимиты и хранение файла в пределах прав." <<YourtaskPageMapApiPage_tickets_key_4>> as YourtaskPageMapApiPage_tickets_key_4
  rectangle "==API 5\\n\\nGET /api/v1/tickets/:key/rework; POST /api/v1/tickets/:key/test-bugs. Связанные баги, статусы повторной проверки и решения." <<YourtaskPageMapApiPage_tickets_key_5>> as YourtaskPageMapApiPage_tickets_key_5
}
rectangle "==Хранилище вложений" <<YourtaskAttachments>> as YourtaskAttachments
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_tickets_key_1 : <color:#8D8D8D>GET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_tickets_key_2 : <color:#8D8D8D>GET /api/v1/tickets/:key/history; GET/POST /api/v1/tickets/:key/comments
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_tickets_key_3 : <color:#8D8D8D>GET/POST /api/v1/tickets/:key/links; GET/POST /api/v1/tickets/:key/web-links
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_tickets_key_4 : <color:#8D8D8D>GET /api/v1/tickets/:key/attachments; POST /api/v1/tickets/:key/uploads; GET/DELETE /api/v1/attachments/:id
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_tickets_key_5 : <color:#8D8D8D>GET /api/v1/tickets/:key/rework; POST /api/v1/tickets/:key/test-bugs
YourtaskPageMapApiPage_tickets_key_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_tickets_key_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_tickets_key_3 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_tickets_key_4 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_tickets_key_5 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Вернуться к пространству
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree_branch : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_tickets_key .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tree_branch : <color:#8D8D8D>Открыть ветку тикета
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Вернуться к корню или открыть узел
YourtaskPageMapWebPage_spaces_slug_tree_branch .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug : <color:#8D8D8D>Обзор
YourtaskPageMapApiPage_tickets_key_4 .[#8D8D8D,thickness=2].> YourtaskAttachments : <color:#8D8D8D>Читает и сохраняет содержимое вложений по правам
@enduml
`;case`yourtask_page_tickets_key_drawer`:return`@startuml
title "YourTask — Карточка поверх доски"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key_drawer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_boards_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_tickets_key_drawer_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Карточка поверх доски\\n\\n/tickets/:key. Открыть карточку сбоку, сохранив фильтры и позицию доски. Закрыть панель или развернуть карточку на всю страницу. Внутренний переход с доски передаёт фоновый маршрут. Прямая ссылка открывает обычную страницу. Сервер в обоих случаях проверяет права на карточку." <<YourtaskPageMapWebPage_tickets_key_drawer>> as YourtaskPageMapWebPage_tickets_key_drawer
  rectangle "==Доска\\n\\n/boards/:id. Открыть фильтры, вид или планирование. Создать карточку в ячейке с параметрами дорожки, переместить её в разрешённую колонку или поменять порядок вручную. Владелец личной доски или человек с доступом к пространству. Право на каждую карточку проверяется отдельно. Недоступные переходы отмечены штриховкой. Для перестановки нужен ручной порядок." <<YourtaskPageMapWebPage_boards_id>> as YourtaskPageMapWebPage_boards_id
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility. Поля тикета, состояние рабочего процесса и настройки видимости." <<YourtaskPageMapApiPage_tickets_key_drawer_1>> as YourtaskPageMapApiPage_tickets_key_drawer_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key_drawer : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_tickets_key_drawer .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_tickets_key_drawer_1 : <color:#8D8D8D>GET /api/v1/tickets/:key; PATCH /api/v1/tickets/:key; POST /api/v1/tickets/:key/transition; PUT /api/v1/tickets/:key/visibility
YourtaskPageMapApiPage_tickets_key_drawer_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_tickets_key_drawer .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_boards_id : <color:#8D8D8D>Закрыть и вернуться на доску
YourtaskPageMapWebPage_boards_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key_drawer : <color:#8D8D8D>Открыть карточку поверх доски
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_tickets_key_drawer .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Развернуть на всю страницу
@enduml
`;case`yourtask_page_search`:return`@startuml
title "YourTask — Поиск TQL"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_search>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_search_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Поиск TQL\\n\\n/search. Искать по тексту и TQL, использовать чипы, сохранять запросы и открывать результаты. Параметр space сужает поиск, q запускает условие. Сессия. API считает только доступные тикеты. Общий фильтр требует права boards_space в пространстве." <<YourtaskPageMapWebPage_search>> as YourtaskPageMapWebPage_search
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/search; GET /api/v1/search/vocabulary; GET /api/v1/filters; POST /api/v1/filters; DELETE /api/v1/filters/:id. Результаты, счётчик, словарь запроса и фильтры с областью доступа." <<YourtaskPageMapApiPage_search_1>> as YourtaskPageMapApiPage_search_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_search : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_search .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_search_1 : <color:#8D8D8D>GET /api/v1/search; GET /api/v1/search/vocabulary; GET /api/v1/filters; POST /api/v1/filters; DELETE /api/v1/filters/:id
YourtaskPageMapApiPage_search_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_search .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть результат
@enduml
`;case`yourtask_page_link_document`:return`@startuml
title "YourTask — Связать документ YourWiki с карточками"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_link_document>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_link_document_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_link_document_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Связать документ YourWiki с карточками\\n\\n/link-document. Перейти из YourWiki, найти одну или несколько карточек и сохранить ссылку. После сохранения открыть связанную карточку либо вернуться к документу. Нужен доступ к документу YourWiki и полная видимость с правом редактирования каждой выбранной карточки. Архив и корзина не предлагаются." <<YourtaskPageMapWebPage_link_document>> as YourtaskPageMapWebPage_link_document
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/wiki-link-targets. Проверка документа и поиск по названию или номеру. До 20 доступных результатов с отметкой уже существующих связей." <<YourtaskPageMapApiPage_link_document_1>> as YourtaskPageMapApiPage_link_document_1
  rectangle "==Дополнительный API\\n\\nPOST /api/v1/wiki-link-targets. Проверить документ и права повторно. Сохранить ссылки для всех выбранных карточек в одной транзакции." <<YourtaskPageMapApiPage_link_document_2>> as YourtaskPageMapApiPage_link_document_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_link_document : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_link_document .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_link_document_1 : <color:#8D8D8D>GET /api/v1/wiki-link-targets
YourtaskPageMapWebPage_link_document .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_link_document_2 : <color:#8D8D8D>POST /api/v1/wiki-link-targets
YourtaskPageMapApiPage_link_document_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_link_document_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_link_document .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть связанную карточку
@enduml
`;case`yourtask_page_trash`:return`@startuml
title "YourTask — Корзина"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_trash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces_slug_tickets>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_trash_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Корзина\\n\\n/trash. Показать удалённые тикеты и следы родителей. Восстановить, перепривязать или удалить окончательно при наличии права. Действующая сессия. Права и доступ к тикетам проверяются отдельно. Настройки хранения и окончательное удаление ограничиваются сервером." <<YourtaskPageMapWebPage_trash>> as YourtaskPageMapWebPage_trash
  rectangle "==Тикеты пространства\\n\\n/spaces/:slug?tab=tickets. Найти карточки по номеру, тексту или TQL, показать архив и открыть полную форму создания. Кнопка в ячейке доски дополнительно подставляет параметры дорожки. Участник с действующей сессией и доступом к пространству. API скрывает недоступные объекты. Для создания и массовых изменений обязательны права на соответствующие операции." <<YourtaskPageMapWebPage_spaces_slug_tickets>> as YourtaskPageMapWebPage_spaces_slug_tickets
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/trash; POST /api/v1/trash/restore; POST /api/v1/trash/purge; POST /api/v1/traces/relink; GET /api/v1/trash-settings; PUT /api/v1/trash-settings. Удалённые тикеты, зависимости, срок хранения и журнал изменений." <<YourtaskPageMapApiPage_trash_1>> as YourtaskPageMapApiPage_trash_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_trash : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_trash .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_trash_1 : <color:#8D8D8D>GET /api/v1/trash; POST /api/v1/trash/restore; POST /api/v1/trash/purge; POST /api/v1/traces/relink; GET /api/v1/trash-settings; PUT /api/v1/trash-settings
YourtaskPageMapApiPage_trash_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_trash .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces_slug_tickets : <color:#8D8D8D>Открыть тикеты пространства по следу родителя
@enduml
`;case`yourtask_page_login`:return`@startuml
title "YourTask — Вход"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_login>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_spaces>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_login_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Вход\\n\\n/login. Войти через общий экран SDK. Выбрать язык или сервис, при ошибке повторить загрузку конфигурации. Перед входом запоминается допустимый адрес возврата. Административные права требуют подтверждения MFA." <<YourtaskPageMapWebPage_login>> as YourtaskPageMapWebPage_login
  rectangle "==Пространства\\n\\n/. Показать доступные пространства. Если у человека нет доступа, показать пустой экран без рабочих разделов. Создание с нуля и из шаблона открывается на плитке с плюсом. Вход сам по себе прав не добавляет. Состав списка определяется назначениями и защитой каждого пространства. Создание зависит от права создавать пространства." <<YourtaskPageMapWebPage_spaces>> as YourtaskPageMapWebPage_spaces
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/auth/config; GET /api/v1/auth/login; GET /api/v1/auth/callback. Тип поставщика входа yourspace/external, OIDC, cookie-сессия, допустимый внутренний адрес возврата и ошибки поставщика." <<YourtaskPageMapApiPage_login_1>> as YourtaskPageMapApiPage_login_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_login : <color:#8D8D8D>Показывает посетителю без сессии
YourtaskPageMapWebPage_login .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_login_1 : <color:#8D8D8D>GET /api/v1/auth/config; GET /api/v1/auth/login; GET /api/v1/auth/callback
YourtaskPageMapApiPage_login_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_login .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_spaces : <color:#8D8D8D>Продолжить на главную при действующей сессии
YourtaskPageMapApiPage_login_1 .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Переход к YourSpace и обмен кода OIDC
@enduml
`;case`yourtask_page_help`:return`@startuml
title "YourTask — Справка"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_help>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Справка\\n\\n/help. Прочитать встроенное руководство пользователя и администратора на языке интерфейса. Действующая сессия." <<YourtaskPageMapWebPage_help>> as YourtaskPageMapWebPage_help
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
}

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_help : <color:#8D8D8D>Открывает компонент после проверки сессии
@enduml
`;case`yourtask_page_access`:return`@startuml
title "YourTask — Права, участники и роли"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_access>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_access_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_access_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_access_3>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_access_4>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Права, участники и роли\\n\\n/access. Выбрать пространство, найти коллегу, проверить его прямые и унаследованные роли. Назначить или снять одну либо несколько ролей. В каталоге ролей изменить права ПМа на свободные карточки. ПМ назначает рабочие роли ниже себя. Лид создаёт роли, управляет ими и назначает ПМов. Администратор назначает лидов. Только системный суперадмин меняет защиту пространства, выдаёт статус администратора и открывает журнал." <<YourtaskPageMapWebPage_access>> as YourtaskPageMapWebPage_access
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/access/roles, GET /api/v1/access/roles/eligible, PUT /api/v1/access/roles. Участники, прямые роли, наследование, старшинство и итоговые права. Устаревший набор назначений даёт конфликт, требуется перечитать данные." <<YourtaskPageMapApiPage_access_1>> as YourtaskPageMapApiPage_access_1
  rectangle "==Дополнительный API\\n\\nPOST /api/v1/access/roles/profiles, PATCH и DELETE /api/v1/access/roles/profiles/:id. Пользовательские роли. Создание с одновременным назначением выполняется одной транзакцией. Системные профили доступны для чтения." <<YourtaskPageMapApiPage_access_2>> as YourtaskPageMapApiPage_access_2
  rectangle "==Связанный API\\n\\nPUT /api/v1/access/roles/pm-claim, PUT /api/v1/access/roles/policy, PUT /api/v1/access/roles/administrator. Правило первой ФТ, режим защиты пространства и отдельная выдача роли администратора." <<YourtaskPageMapApiPage_access_3>> as YourtaskPageMapApiPage_access_3
  rectangle "==API 4\\n\\nGET /api/v1/access/log, GET и POST /api/v1/access/grants, DELETE /api/v1/access/grants/:id. Журнал и дополнительные назначения по области действия." <<YourtaskPageMapApiPage_access_4>> as YourtaskPageMapApiPage_access_4
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_access : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_access .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_access_1 : <color:#8D8D8D>GET /api/v1/access/roles, GET /api/v1/access/roles/eligible, PUT /api/v1/access/roles
YourtaskPageMapWebPage_access .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_access_2 : <color:#8D8D8D>POST /api/v1/access/roles/profiles, PATCH и DELETE /api/v1/access/roles/profiles/:id
YourtaskPageMapWebPage_access .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_access_3 : <color:#8D8D8D>PUT /api/v1/access/roles/pm-claim, PUT /api/v1/access/roles/policy, PUT /api/v1/access/roles/administrator
YourtaskPageMapWebPage_access .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_access_4 : <color:#8D8D8D>GET /api/v1/access/log, GET и POST /api/v1/access/grants, DELETE /api/v1/access/grants/:id
YourtaskPageMapApiPage_access_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_access_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_access_3 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_access_4 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_access_profiles_id`:return`@startuml
title "YourTask — Карточка профиля прав"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_access_profiles_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_access>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_access_profiles_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Карточка профиля прав\\n\\n/access/profiles/:id. Открыть прямую ссылку на профиль и проверить его настройки. Для назначения ролей вернуться к списку участников. Системные профили доступны только для чтения. Действия с пользовательским профилем зависят от полномочий." <<YourtaskPageMapWebPage_access_profiles_id>> as YourtaskPageMapWebPage_access_profiles_id
  rectangle "==Права, участники и роли\\n\\n/access. Выбрать пространство, найти коллегу, проверить его прямые и унаследованные роли. Назначить или снять одну либо несколько ролей. В каталоге ролей изменить права ПМа на свободные карточки. ПМ назначает рабочие роли ниже себя. Лид создаёт роли, управляет ими и назначает ПМов. Администратор назначает лидов. Только системный суперадмин меняет защиту пространства, выдаёт статус администратора и открывает журнал." <<YourtaskPageMapWebPage_access>> as YourtaskPageMapWebPage_access
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/access/profiles; PATCH/DELETE /api/v1/access/profiles/:id. Профиль, набор прав и число выдач. Используемый профиль удалить нельзя." <<YourtaskPageMapApiPage_access_profiles_id_1>> as YourtaskPageMapApiPage_access_profiles_id_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_access_profiles_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_access_profiles_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_access_profiles_id_1 : <color:#8D8D8D>GET /api/v1/access/profiles; PATCH/DELETE /api/v1/access/profiles/:id
YourtaskPageMapApiPage_access_profiles_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_access : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_access_profiles_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_access : <color:#8D8D8D>Назад к профилям и выдачам
@enduml
`;case`yourtask_page_settings_notifications`:return`@startuml
title "YourTask — Настройки уведомлений"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_settings_notifications>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_settings_notifications_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Настройки уведомлений\\n\\n/settings/notifications. Настроить события и доступные каналы получения уведомлений. Действующая сессия. Настройки текущего аккаунта." <<YourtaskPageMapWebPage_settings_notifications>> as YourtaskPageMapWebPage_settings_notifications
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/PUT /api/v1/me/notification-settings. Виды событий и почтовые параметры, если почта доступна." <<YourtaskPageMapApiPage_settings_notifications_1>> as YourtaskPageMapApiPage_settings_notifications_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_notifications : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_settings_notifications .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_settings_notifications_1 : <color:#8D8D8D>GET/PUT /api/v1/me/notification-settings
YourtaskPageMapApiPage_settings_notifications_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_settings_sessions`:return`@startuml
title "YourTask — Сеансы"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_settings_sessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_settings_sessions_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Сеансы\\n\\n/settings/sessions. Увидеть устройства и сроки входа, завершить один сеанс, другие сеансы или все сразу. Вкладки одного профиля браузера используют один вход. Только собственные сеансы. Продолжительность задаёт установка. Отзыв и выход прекращают доступ досрочно." <<YourtaskPageMapWebPage_settings_sessions>> as YourtaskPageMapWebPage_settings_sessions
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/me/sessions; DELETE /api/v1/me/sessions/:sessionId; POST /api/v1/me/sessions/revoke-all; POST /api/v1/me/sessions/revoke-others. Сеансы, время активности и признак текущего устройства." <<YourtaskPageMapApiPage_settings_sessions_1>> as YourtaskPageMapApiPage_settings_sessions_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_sessions : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_settings_sessions .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_settings_sessions_1 : <color:#8D8D8D>GET /api/v1/me/sessions; DELETE /api/v1/me/sessions/:sessionId; POST /api/v1/me/sessions/revoke-all; POST /api/v1/me/sessions/revoke-others
YourtaskPageMapApiPage_settings_sessions_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_settings_backup`:return`@startuml
title "YourTask — Резервное копирование"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_settings_backup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_settings_backup_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Резервное копирование\\n\\n/settings/backup. Настроить расписание и хранение, посмотреть состояние и запустить копию вручную. Системный суперадмин с подтверждённым MFA. В режиме обслуживания обычные пользовательские операции приостановлены." <<YourtaskPageMapWebPage_settings_backup>> as YourtaskPageMapWebPage_settings_backup
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/PATCH /api/v1/admin/backup; POST /api/v1/admin/backup/run. Настройки выполнения, последний результат, время следующего запуска." <<YourtaskPageMapApiPage_settings_backup_1>> as YourtaskPageMapApiPage_settings_backup_1
}

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_backup : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_settings_backup .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_settings_backup_1 : <color:#8D8D8D>GET/PATCH /api/v1/admin/backup; POST /api/v1/admin/backup/run
@enduml
`;case`yourtask_page_integrations_ys_ai`:return`@startuml
title "YourTask — Bot и подключение"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_integrations_ys_ai>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_integrations_ys_ai_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Bot и подключение\\n\\n/integrations/ys-ai. Выпустить или отозвать ключ от собственного имени. Выпущенный ключ показывается в интерфейсе один раз. Действующая сессия и связанная учётная запись YourSpace. Изменения касаются текущего пользователя." <<YourtaskPageMapWebPage_integrations_ys_ai>> as YourtaskPageMapWebPage_integrations_ys_ai
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nPOST/DELETE /api/v1/me/bot-ticket-credentials. Личный ключ доступа и срок действия. Отзыв аннулирует действующий ключ." <<YourtaskPageMapApiPage_integrations_ys_ai_1>> as YourtaskPageMapApiPage_integrations_ys_ai_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_integrations_ys_ai : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_integrations_ys_ai .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_integrations_ys_ai_1 : <color:#8D8D8D>POST/DELETE /api/v1/me/bot-ticket-credentials
YourtaskPageMapApiPage_integrations_ys_ai_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_integrations_ys_ai_ticket_plans_id`:return`@startuml
title "YourTask — Bot и подтверждение карточек"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tickets_key>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_integrations_ys_ai_ticket_plans_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Bot и подтверждение карточек\\n\\n/integrations/ys-ai/ticket-plans/:id. Сравнить значения и подтвердить показанную редакцию плана. Действующая сессия. Подтверждение собственного плана с проверкой прав на создание." <<YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id>> as YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id
  rectangle "==Карточка тикета\\n\\n/tickets/:key. В свойствах изменить статус и основные поля. В разделе «Дополнительно» открыть приоритет, теги и даты. В обсуждении написать комментарий, приложить файл и просмотреть историю. Связи ведут к доступным карточкам. Видимость и каждое изменение проверяются сервером. Для архива нужны права редактирования и смены статуса. Для первого назначения ФТ не требуется исполнитель. ПМ может взять видимую карточку без команды в свою ФТ, если это разрешено в пространстве." <<YourtaskPageMapWebPage_tickets_key>> as YourtaskPageMapWebPage_tickets_key
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/me/bot-ticket-plans/:id; POST /api/v1/me/bot-ticket-plans/:id/confirm. План, ожидаемая версия, изменения, срок и результат подтверждения." <<YourtaskPageMapApiPage_integrations_ys_ai_ticket_plans_id_1>> as YourtaskPageMapApiPage_integrations_ys_ai_ticket_plans_id_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_integrations_ys_ai_ticket_plans_id_1 : <color:#8D8D8D>GET /api/v1/me/bot-ticket-plans/:id; POST /api/v1/me/bot-ticket-plans/:id/confirm
YourtaskPageMapApiPage_integrations_ys_ai_ticket_plans_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_integrations_ys_ai_ticket_plans_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tickets_key : <color:#8D8D8D>Открыть исходный тикет
@enduml
`;case`yourtask_page_people`:return`@startuml
title "YourTask — Люди"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_people_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_catalog_report>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Люди\\n\\n/people. Найти коллегу по имени, нику или логину. Уточнить команду, открыть краткую карточку, затем полный профиль. Деактивированные коллеги отображаются по запросу. Действующая сессия. Сервер применяет видимость к записям каталога." <<YourtaskPageMapWebPage_people>> as YourtaskPageMapWebPage_people
  rectangle "==Карточка участника\\n\\n/people/:id. Посмотреть доступные данные человека и редактировать поля YourTask при наличии прав. Сессия и доступ к справочнику. Состав полей зависит от видимости. Организационные данные меняет администратор, личные настройки меняет сам сотрудник." <<YourtaskPageMapWebPage_people_id>> as YourtaskPageMapWebPage_people_id
  rectangle "==Сверка справочника\\n\\n/people/catalog-report. Просмотреть расхождения с YourSpace, запустить синхронизацию или разрешить конфликт. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_people_catalog_report>> as YourtaskPageMapWebPage_people_catalog_report
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/people. Справочник людей и проекция оргструктуры YourTask." <<YourtaskPageMapApiPage_people_1>> as YourtaskPageMapApiPage_people_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_people_1 : <color:#8D8D8D>GET /api/v1/people
YourtaskPageMapApiPage_people_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открыть участника
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people : <color:#8D8D8D>Назад к каталогу
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Отчёт каталога для суперадмина
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Открыть отчёт каталога при наличии права
YourtaskPageMapWebPage_people_catalog_report .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открыть карточку участника из отчёта
@enduml
`;case`yourtask_page_people_catalog_report`:return`@startuml
title "YourTask — Сверка справочника"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_catalog_report>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_people_catalog_report_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Сверка справочника\\n\\n/people/catalog-report. Просмотреть расхождения с YourSpace, запустить синхронизацию или разрешить конфликт. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_people_catalog_report>> as YourtaskPageMapWebPage_people_catalog_report
  rectangle "==Карточка участника\\n\\n/people/:id. Посмотреть доступные данные человека и редактировать поля YourTask при наличии прав. Сессия и доступ к справочнику. Состав полей зависит от видимости. Организационные данные меняет администратор, личные настройки меняет сам сотрудник." <<YourtaskPageMapWebPage_people_id>> as YourtaskPageMapWebPage_people_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/catalog/report; POST /api/v1/catalog/sync; POST /api/v1/catalog/report/:userId/resolve. Локальная проекция справочника, состояние синхронизации и сопоставления." <<YourtaskPageMapApiPage_people_catalog_report_1>> as YourtaskPageMapApiPage_people_catalog_report_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_catalog_report .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_people_catalog_report_1 : <color:#8D8D8D>GET /api/v1/catalog/report; POST /api/v1/catalog/sync; POST /api/v1/catalog/report/:userId/resolve
YourtaskPageMapApiPage_people_catalog_report_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_catalog_report .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открыть карточку участника из отчёта
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Открыть отчёт каталога при наличии права
@enduml
`;case`yourtask_page_people_id`:return`@startuml
title "YourTask — Карточка участника"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_people_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_catalog_report>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Карточка участника\\n\\n/people/:id. Посмотреть доступные данные человека и редактировать поля YourTask при наличии прав. Сессия и доступ к справочнику. Состав полей зависит от видимости. Организационные данные меняет администратор, личные настройки меняет сам сотрудник." <<YourtaskPageMapWebPage_people_id>> as YourtaskPageMapWebPage_people_id
  rectangle "==Люди\\n\\n/people. Найти коллегу по имени, нику или логину. Уточнить команду, открыть краткую карточку, затем полный профиль. Деактивированные коллеги отображаются по запросу. Действующая сессия. Сервер применяет видимость к записям каталога." <<YourtaskPageMapWebPage_people>> as YourtaskPageMapWebPage_people
  rectangle "==Сверка справочника\\n\\n/people/catalog-report. Просмотреть расхождения с YourSpace, запустить синхронизацию или разрешить конфликт. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_people_catalog_report>> as YourtaskPageMapWebPage_people_catalog_report
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/PATCH /api/v1/people/:id. Профиль YourSpace с применённым маскированием и поля YourTask." <<YourtaskPageMapApiPage_people_id_1>> as YourtaskPageMapApiPage_people_id_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_people_id_1 : <color:#8D8D8D>GET/PATCH /api/v1/people/:id
YourtaskPageMapApiPage_people_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people : <color:#8D8D8D>Назад к каталогу
YourtaskPageMapWebPage_people .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открыть участника
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Открыть отчёт каталога при наличии права
YourtaskPageMapWebPage_people .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_catalog_report : <color:#8D8D8D>Отчёт каталога для суперадмина
YourtaskPageMapWebPage_people_catalog_report .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id : <color:#8D8D8D>Открыть карточку участника из отчёта
@enduml
`;case`yourtask_page_people_id_self`:return`@startuml
title "YourTask — Свой профиль"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_people_id_self>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_settings_sessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_integrations_ys_ai>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_people_id_self_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_people_id_self_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Свой профиль\\n\\n/people/:id. Изменить язык, тему, анимацию и обучение и открыть управление сеансами или ключом. Действующая сессия. Персональные настройки показываются при совпадении id с текущим пользователем." <<YourtaskPageMapWebPage_people_id_self>> as YourtaskPageMapWebPage_people_id_self
  rectangle "==Сеансы\\n\\n/settings/sessions. Увидеть устройства и сроки входа, завершить один сеанс, другие сеансы или все сразу. Вкладки одного профиля браузера используют один вход. Только собственные сеансы. Продолжительность задаёт установка. Отзыв и выход прекращают доступ досрочно." <<YourtaskPageMapWebPage_settings_sessions>> as YourtaskPageMapWebPage_settings_sessions
  rectangle "==Bot и подключение\\n\\n/integrations/ys-ai. Выпустить или отозвать ключ от собственного имени. Выпущенный ключ показывается в интерфейсе один раз. Действующая сессия и связанная учётная запись YourSpace. Изменения касаются текущего пользователя." <<YourtaskPageMapWebPage_integrations_ys_ai>> as YourtaskPageMapWebPage_integrations_ys_ai
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/people/:id. Личный профиль и доступная оргструктура." <<YourtaskPageMapApiPage_people_id_self_1>> as YourtaskPageMapApiPage_people_id_self_1
  rectangle "==Дополнительный API\\n\\nGET/PATCH /api/v1/me. Идентификатор текущего участника и настройки аккаунта." <<YourtaskPageMapApiPage_people_id_self_2>> as YourtaskPageMapApiPage_people_id_self_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_people_id_self : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_id_self .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_people_id_self_1 : <color:#8D8D8D>GET /api/v1/people/:id
YourtaskPageMapWebPage_people_id_self .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_people_id_self_2 : <color:#8D8D8D>GET/PATCH /api/v1/me
YourtaskPageMapApiPage_people_id_self_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_people_id_self_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_sessions : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_id_self .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_settings_sessions : <color:#8D8D8D>Открыть сеансы
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_integrations_ys_ai : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_people_id_self .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_integrations_ys_ai : <color:#8D8D8D>Управлять доступом бота
@enduml
`;case`yourtask_page_guilds`:return`@startuml
title "YourTask — Колодцы"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_guilds>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_guilds_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_guilds_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Колодцы\\n\\n/guilds. Открыть группу или создать новую. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_guilds>> as YourtaskPageMapWebPage_guilds
  rectangle "==Колодец\\n\\n/guilds/:id. Изменить состав, руководителя или параметры колодца. Признак геймдизайна задаётся отдельно и не меняется при переименовании. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_guilds_id>> as YourtaskPageMapWebPage_guilds_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/POST /api/v1/guilds. Название, ключ, лид и состав." <<YourtaskPageMapApiPage_guilds_1>> as YourtaskPageMapApiPage_guilds_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_guilds .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_guilds_1 : <color:#8D8D8D>GET/POST /api/v1/guilds
YourtaskPageMapApiPage_guilds_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_guilds .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds_id : <color:#8D8D8D>Открыть карточку группы
YourtaskPageMapWebPage_guilds_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds : <color:#8D8D8D>К списку групп
@enduml
`;case`yourtask_page_guilds_id`:return`@startuml
title "YourTask — Колодец"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_guilds_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_guilds>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_guilds_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_guilds_id_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Колодец\\n\\n/guilds/:id. Изменить состав, руководителя или параметры колодца. Признак геймдизайна задаётся отдельно и не меняется при переименовании. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_guilds_id>> as YourtaskPageMapWebPage_guilds_id
  rectangle "==Колодцы\\n\\n/guilds. Открыть группу или создать новую. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_guilds>> as YourtaskPageMapWebPage_guilds
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/PATCH/DELETE /api/v1/guilds/:id. Название, ключ, лид и участники." <<YourtaskPageMapApiPage_guilds_id_1>> as YourtaskPageMapApiPage_guilds_id_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/people. Справочник для выбора руководителя и участников." <<YourtaskPageMapApiPage_guilds_id_2>> as YourtaskPageMapApiPage_guilds_id_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_guilds_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_guilds_id_1 : <color:#8D8D8D>GET/PATCH/DELETE /api/v1/guilds/:id
YourtaskPageMapWebPage_guilds_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_guilds_id_2 : <color:#8D8D8D>GET /api/v1/people
YourtaskPageMapApiPage_guilds_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_guilds_id_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_guilds_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds : <color:#8D8D8D>К списку групп
YourtaskPageMapWebPage_guilds .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_guilds_id : <color:#8D8D8D>Открыть карточку группы
@enduml
`;case`yourtask_page_teams`:return`@startuml
title "YourTask — Фичекоманды"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_teams>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_teams_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_teams_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Фичекоманды\\n\\n/teams. Открыть группу или создать новую. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_teams>> as YourtaskPageMapWebPage_teams
  rectangle "==Фичекоманда\\n\\n/teams/:id. Посмотреть и настроить группу, её состав и руководителя. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_teams_id>> as YourtaskPageMapWebPage_teams_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/POST /api/v1/feature-teams. Название, ключ, ПМ и состав." <<YourtaskPageMapApiPage_teams_1>> as YourtaskPageMapApiPage_teams_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_teams .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_teams_1 : <color:#8D8D8D>GET/POST /api/v1/feature-teams
YourtaskPageMapApiPage_teams_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_teams .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams_id : <color:#8D8D8D>Открыть карточку группы
YourtaskPageMapWebPage_teams_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams : <color:#8D8D8D>К списку групп
@enduml
`;case`yourtask_page_teams_id`:return`@startuml
title "YourTask — Фичекоманда"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_teams_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_teams>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_teams_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_teams_id_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Фичекоманда\\n\\n/teams/:id. Посмотреть и настроить группу, её состав и руководителя. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_teams_id>> as YourtaskPageMapWebPage_teams_id
  rectangle "==Фичекоманды\\n\\n/teams. Открыть группу или создать новую. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_teams>> as YourtaskPageMapWebPage_teams
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/PATCH/DELETE /api/v1/feature-teams/:id. Название, ключ, ПМ и участники." <<YourtaskPageMapApiPage_teams_id_1>> as YourtaskPageMapApiPage_teams_id_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/people. Справочник для выбора руководителя и участников." <<YourtaskPageMapApiPage_teams_id_2>> as YourtaskPageMapApiPage_teams_id_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_teams_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_teams_id_1 : <color:#8D8D8D>GET/PATCH/DELETE /api/v1/feature-teams/:id
YourtaskPageMapWebPage_teams_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_teams_id_2 : <color:#8D8D8D>GET /api/v1/people
YourtaskPageMapApiPage_teams_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_teams_id_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_teams_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams : <color:#8D8D8D>К списку групп
YourtaskPageMapWebPage_teams .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_teams_id : <color:#8D8D8D>Открыть карточку группы
@enduml
`;case`yourtask_page_dimensions`:return`@startuml
title "YourTask — Измерения"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_dimensions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_dimensions_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_dimensions_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Измерения\\n\\n/dimensions. Просмотреть и добавить поля группировки и списки значений. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_dimensions>> as YourtaskPageMapWebPage_dimensions
  rectangle "==Карточка измерения\\n\\n/dimensions/:id. Изменить имя, варианты списка и множественный выбор. Действующая сессия. Управление ограничено суперадмином. Системные измерения защищены от удаления." <<YourtaskPageMapWebPage_dimensions_id>> as YourtaskPageMapWebPage_dimensions_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/POST /api/v1/dimensions. Встроенные и пользовательские измерения, источник и режим выбора." <<YourtaskPageMapApiPage_dimensions_1>> as YourtaskPageMapApiPage_dimensions_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_dimensions .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_dimensions_1 : <color:#8D8D8D>GET/POST /api/v1/dimensions
YourtaskPageMapApiPage_dimensions_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_dimensions .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions_id : <color:#8D8D8D>Открыть измерение
YourtaskPageMapWebPage_dimensions_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions : <color:#8D8D8D>К списку измерений
@enduml
`;case`yourtask_page_dimensions_id`:return`@startuml
title "YourTask — Карточка измерения"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_dimensions_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_dimensions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_dimensions_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Карточка измерения\\n\\n/dimensions/:id. Изменить имя, варианты списка и множественный выбор. Действующая сессия. Управление ограничено суперадмином. Системные измерения защищены от удаления." <<YourtaskPageMapWebPage_dimensions_id>> as YourtaskPageMapWebPage_dimensions_id
  rectangle "==Измерения\\n\\n/dimensions. Просмотреть и добавить поля группировки и списки значений. Действующая сессия. Управление ограничено суперадмином." <<YourtaskPageMapWebPage_dimensions>> as YourtaskPageMapWebPage_dimensions
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/PATCH/DELETE /api/v1/dimensions/:id. Свойства измерения и упорядоченные элементы справочника." <<YourtaskPageMapApiPage_dimensions_id_1>> as YourtaskPageMapApiPage_dimensions_id_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_dimensions_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_dimensions_id_1 : <color:#8D8D8D>GET/PATCH/DELETE /api/v1/dimensions/:id
YourtaskPageMapApiPage_dimensions_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_dimensions_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions : <color:#8D8D8D>К списку измерений
YourtaskPageMapWebPage_dimensions .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_dimensions_id : <color:#8D8D8D>Открыть измерение
@enduml
`;case`yourtask_page_process_hints`:return`@startuml
title "YourTask — Как у нас"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_process_hints>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_process_hints_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Как у нас\\n\\n/process-hints. Настроить русские и английские подсказки для типов, статусов и полей, при необходимости добавить ссылку на регламент. Действующая сессия. Управление — администратор или участник с правом configure для цели." <<YourtaskPageMapWebPage_process_hints>> as YourtaskPageMapWebPage_process_hints
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/process-hints; PUT, DELETE /api/v1/process-hints/:kind/:targetId. Текст, язык, цель и ссылка подсказки." <<YourtaskPageMapApiPage_process_hints_1>> as YourtaskPageMapApiPage_process_hints_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_process_hints : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_process_hints .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_process_hints_1 : <color:#8D8D8D>GET /api/v1/process-hints; PUT, DELETE /api/v1/process-hints/:kind/:targetId
YourtaskPageMapApiPage_process_hints_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_types`:return`@startuml
title "YourTask — Типы тикетов"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_types_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id_scheme>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_templates_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Типы тикетов\\n\\n/types. Открыть описание типа или создать новый тип для всей установки. Создание и редактирование общих типов доступны в том числе ПМам и лидам с правом управления типами. Эта операция влияет на все пространства." <<YourtaskPageMapWebPage_types>> as YourtaskPageMapWebPage_types
  rectangle "==Настройка типа\\n\\n/types/:id. Изменить обозначение, цвет, значок, поля и категорию отчётов YourDash. Новый пользовательский тип по умолчанию учитывается как задача. Редактирование зависит от права управления общими типами. Отдельно проверяются конфигурация полей и схемы пространства." <<YourtaskPageMapWebPage_types_id>> as YourtaskPageMapWebPage_types_id
  rectangle "==Схема статусов\\n\\n/types/:id/scheme. Просмотреть и изменить глобальную схему статусов типа. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_types_id_scheme>> as YourtaskPageMapWebPage_types_id_scheme
  rectangle "==Шаблон тикета\\n\\n/templates/:id. Настроить предзаполненное описание, чеклист и значения полей. Действующая сессия. Чтение доступно участникам. Управление — администратор. Системный шаблон защищён от удаления." <<YourtaskPageMapWebPage_templates_id>> as YourtaskPageMapWebPage_templates_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, POST /api/v1/ticket-types. Системные и пользовательские типы, значки, поля и ссылки на шаблоны." <<YourtaskPageMapApiPage_types_1>> as YourtaskPageMapApiPage_types_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_types_1 : <color:#8D8D8D>GET, POST /api/v1/ticket-types
YourtaskPageMapApiPage_types_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открыть или создать тип
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types : <color:#8D8D8D>К списку типов
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открыть схему статусов
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открыть схему статусов
YourtaskPageMapWebPage_types_id_scheme .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Назад к типу тикета
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открыть шаблон типа
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открыть редактор шаблона
YourtaskPageMapWebPage_templates_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Вернуться к типу
@enduml
`;case`yourtask_page_types_id`:return`@startuml
title "YourTask — Настройка типа"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_types_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id_scheme>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_templates_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Настройка типа\\n\\n/types/:id. Изменить обозначение, цвет, значок, поля и категорию отчётов YourDash. Новый пользовательский тип по умолчанию учитывается как задача. Редактирование зависит от права управления общими типами. Отдельно проверяются конфигурация полей и схемы пространства." <<YourtaskPageMapWebPage_types_id>> as YourtaskPageMapWebPage_types_id
  rectangle "==Типы тикетов\\n\\n/types. Открыть описание типа или создать новый тип для всей установки. Создание и редактирование общих типов доступны в том числе ПМам и лидам с правом управления типами. Эта операция влияет на все пространства." <<YourtaskPageMapWebPage_types>> as YourtaskPageMapWebPage_types
  rectangle "==Схема статусов\\n\\n/types/:id/scheme. Просмотреть и изменить глобальную схему статусов типа. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_types_id_scheme>> as YourtaskPageMapWebPage_types_id_scheme
  rectangle "==Шаблон тикета\\n\\n/templates/:id. Настроить предзаполненное описание, чеклист и значения полей. Действующая сессия. Чтение доступно участникам. Управление — администратор. Системный шаблон защищён от удаления." <<YourtaskPageMapWebPage_templates_id>> as YourtaskPageMapWebPage_templates_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, PATCH, DELETE /api/v1/ticket-types/:id; GET, POST /api/v1/ticket-types/:id/templates. Определение типа, связи с полями и шаблоны." <<YourtaskPageMapApiPage_types_id_1>> as YourtaskPageMapApiPage_types_id_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_types_id_1 : <color:#8D8D8D>GET, PATCH, DELETE /api/v1/ticket-types/:id; GET, POST /api/v1/ticket-types/:id/templates
YourtaskPageMapApiPage_types_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types : <color:#8D8D8D>К списку типов
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открыть или создать тип
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открыть схему статусов
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открыть схему статусов
YourtaskPageMapWebPage_types_id_scheme .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Назад к типу тикета
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открыть редактор шаблона
YourtaskPageMapWebPage_types .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открыть шаблон типа
YourtaskPageMapWebPage_templates_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Вернуться к типу
@enduml
`;case`yourtask_page_types_id_scheme`:return`@startuml
title "YourTask — Схема статусов"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id_scheme>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_types_id_scheme_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Схема статусов\\n\\n/types/:id/scheme. Просмотреть и изменить глобальную схему статусов типа. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_types_id_scheme>> as YourtaskPageMapWebPage_types_id_scheme
  rectangle "==Настройка типа\\n\\n/types/:id. Изменить обозначение, цвет, значок, поля и категорию отчётов YourDash. Новый пользовательский тип по умолчанию учитывается как задача. Редактирование зависит от права управления общими типами. Отдельно проверяются конфигурация полей и схемы пространства." <<YourtaskPageMapWebPage_types_id>> as YourtaskPageMapWebPage_types_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/PUT /api/v1/ticket-types/:id/scheme. Статусы, категории, исходы, условия входа, переходы и лимиты WIP." <<YourtaskPageMapApiPage_types_id_scheme_1>> as YourtaskPageMapApiPage_types_id_scheme_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id_scheme .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_types_id_scheme_1 : <color:#8D8D8D>GET/PUT /api/v1/ticket-types/:id/scheme
YourtaskPageMapApiPage_types_id_scheme_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id_scheme .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Назад к типу тикета
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme : <color:#8D8D8D>Открыть схему статусов
@enduml
`;case`yourtask_page_types_id_scheme_space`:return`@startuml
title "YourTask — Схема статусов пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id_scheme_space>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_types_id_scheme_space_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Схема статусов пространства\\n\\n/types/:id/scheme?space=:spaceId. Просмотреть унаследованную схему или переопределить её для выбранного пространства. Сессия и доступ к пространству. Изменение — администратор или configure в выбранном пространстве." <<YourtaskPageMapWebPage_types_id_scheme_space>> as YourtaskPageMapWebPage_types_id_scheme_space
  rectangle "==Настройка типа\\n\\n/types/:id. Изменить обозначение, цвет, значок, поля и категорию отчётов YourDash. Новый пользовательский тип по умолчанию учитывается как задача. Редактирование зависит от права управления общими типами. Отдельно проверяются конфигурация полей и схемы пространства." <<YourtaskPageMapWebPage_types_id>> as YourtaskPageMapWebPage_types_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/DELETE /api/v1/ticket-types/:id/scheme?spaceId=:spaceId; PUT /api/v1/ticket-types/:id/scheme с spaceId. Базовая схема и переопределение выбранного пространства." <<YourtaskPageMapApiPage_types_id_scheme_space_1>> as YourtaskPageMapApiPage_types_id_scheme_space_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id_scheme_space : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id_scheme_space .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_types_id_scheme_space_1 : <color:#8D8D8D>GET/DELETE /api/v1/ticket-types/:id/scheme?spaceId=:spaceId; PUT /api/v1/ticket-types/:id/scheme с spaceId
YourtaskPageMapApiPage_types_id_scheme_space_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_types_id_scheme_space .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Назад к типу тикета
@enduml
`;case`yourtask_page_templates_id`:return`@startuml
title "YourTask — Шаблон тикета"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_templates_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_types_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_templates_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Шаблон тикета\\n\\n/templates/:id. Настроить предзаполненное описание, чеклист и значения полей. Действующая сессия. Чтение доступно участникам. Управление — администратор. Системный шаблон защищён от удаления." <<YourtaskPageMapWebPage_templates_id>> as YourtaskPageMapWebPage_templates_id
  rectangle "==Настройка типа\\n\\n/types/:id. Изменить обозначение, цвет, значок, поля и категорию отчётов YourDash. Новый пользовательский тип по умолчанию учитывается как задача. Редактирование зависит от права управления общими типами. Отдельно проверяются конфигурация полей и схемы пространства." <<YourtaskPageMapWebPage_types_id>> as YourtaskPageMapWebPage_types_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, PATCH, DELETE /api/v1/ticket-templates/:id. Заголовок шаблона, описание, чеклист и начальные поля." <<YourtaskPageMapApiPage_templates_id_1>> as YourtaskPageMapApiPage_templates_id_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_templates_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_templates_id_1 : <color:#8D8D8D>GET, PATCH, DELETE /api/v1/ticket-templates/:id
YourtaskPageMapApiPage_templates_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_templates_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_types_id : <color:#8D8D8D>Вернуться к типу
YourtaskPageMapWebPage_types_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_templates_id : <color:#8D8D8D>Открыть редактор шаблона
@enduml
`;case`yourtask_page_fields`:return`@startuml
title "YourTask — Поля тикетов"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_fields>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_fields_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_fields_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_fields_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Поля тикетов\\n\\n/fields. Посмотреть поля и их использование, добавить новое поле. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_fields>> as YourtaskPageMapWebPage_fields
  rectangle "==Настройка поля\\n\\n/fields/:id. Просмотреть использование и настроить изменяемые параметры поля и маскирование. Действующая сессия. Чтение доступно участникам. Управление — администратор. Удаление проверяет использование поля." <<YourtaskPageMapWebPage_fields_id>> as YourtaskPageMapWebPage_fields_id
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET/POST /api/v1/fields. Системный ключ, имя, вид поля и варианты." <<YourtaskPageMapApiPage_fields_1>> as YourtaskPageMapApiPage_fields_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/ticket-types. Типы, в которых может использоваться поле." <<YourtaskPageMapApiPage_fields_2>> as YourtaskPageMapApiPage_fields_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_fields .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_fields_1 : <color:#8D8D8D>GET/POST /api/v1/fields
YourtaskPageMapWebPage_fields .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_fields_2 : <color:#8D8D8D>GET /api/v1/ticket-types
YourtaskPageMapApiPage_fields_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_fields_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_fields .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields_id : <color:#8D8D8D>Открыть свойства поля
YourtaskPageMapWebPage_fields_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields : <color:#8D8D8D>К списку полей
@enduml
`;case`yourtask_page_fields_id`:return`@startuml
title "YourTask — Настройка поля"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_fields_id>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_fields>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_fields_id_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_fields_id_2>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Настройка поля\\n\\n/fields/:id. Просмотреть использование и настроить изменяемые параметры поля и маскирование. Действующая сессия. Чтение доступно участникам. Управление — администратор. Удаление проверяет использование поля." <<YourtaskPageMapWebPage_fields_id>> as YourtaskPageMapWebPage_fields_id
  rectangle "==Поля тикетов\\n\\n/fields. Посмотреть поля и их использование, добавить новое поле. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_fields>> as YourtaskPageMapWebPage_fields
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, PATCH, DELETE /api/v1/fields/:id. Имя, параметры поля и варианты справочника." <<YourtaskPageMapApiPage_fields_id_1>> as YourtaskPageMapApiPage_fields_id_1
  rectangle "==Дополнительный API\\n\\nGET /api/v1/access/masks; PUT /api/v1/access/masks/:id. Профили маскирования поля. Управление доступно суперадмину." <<YourtaskPageMapApiPage_fields_id_2>> as YourtaskPageMapApiPage_fields_id_2
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields_id : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_fields_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_fields_id_1 : <color:#8D8D8D>GET, PATCH, DELETE /api/v1/fields/:id
YourtaskPageMapWebPage_fields_id .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_fields_id_2 : <color:#8D8D8D>GET /api/v1/access/masks; PUT /api/v1/access/masks/:id
YourtaskPageMapApiPage_fields_id_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapApiPage_fields_id_2 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_fields_id .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields : <color:#8D8D8D>К списку полей
YourtaskPageMapWebPage_fields .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_fields_id : <color:#8D8D8D>Открыть свойства поля
@enduml
`;case`yourtask_page_estimates`:return`@startuml
title "YourTask — Шкалы оценок"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_estimates>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_estimates_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Шкалы оценок\\n\\n/estimates. Настроить шкалы и глобальный перевод оценок в дни. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_estimates>> as YourtaskPageMapWebPage_estimates
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, POST /api/v1/estimate-scales; PATCH, DELETE /api/v1/estimate-scales/:id; GET, PUT /api/v1/estimate-converter. Шкалы, уровни, единицы и глобальное соответствие оценок дням." <<YourtaskPageMapApiPage_estimates_1>> as YourtaskPageMapApiPage_estimates_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_estimates : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_estimates .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_estimates_1 : <color:#8D8D8D>GET, POST /api/v1/estimate-scales; PATCH, DELETE /api/v1/estimate-scales/:id; GET, PUT /api/v1/estimate-converter
YourtaskPageMapApiPage_estimates_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_estimates_space`:return`@startuml
title "YourTask — Конвертер оценок пространства"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_estimates_space>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_estimates_space_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Конвертер оценок пространства\\n\\n/estimates?space=:spaceId. Посмотреть унаследованный конвертер либо задать правило для отдельного пространства. Действующая сессия и видимость пространства. Изменение и сброс — администратор." <<YourtaskPageMapWebPage_estimates_space>> as YourtaskPageMapWebPage_estimates_space
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, PUT, DELETE /api/v1/spaces/:id/estimate-converter. Соответствие оценок дням и признак наследования." <<YourtaskPageMapApiPage_estimates_space_1>> as YourtaskPageMapApiPage_estimates_space_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_estimates_space : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_estimates_space .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_estimates_space_1 : <color:#8D8D8D>GET, PUT, DELETE /api/v1/spaces/:id/estimate-converter
YourtaskPageMapApiPage_estimates_space_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_link_types`:return`@startuml
title "YourTask — Типы связей"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_link_types>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_link_types_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Типы связей\\n\\n/link-types. Настроить названия направленных и симметричных связей. Действующая сессия. Чтение доступно участникам. Управление — администратор." <<YourtaskPageMapWebPage_link_types>> as YourtaskPageMapWebPage_link_types
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, POST /api/v1/link-types; PATCH, DELETE /api/v1/link-types/:id. Ключ, имя, обратное имя и симметричность." <<YourtaskPageMapApiPage_link_types_1>> as YourtaskPageMapApiPage_link_types_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_link_types : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_link_types .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_link_types_1 : <color:#8D8D8D>GET, POST /api/v1/link-types; PATCH, DELETE /api/v1/link-types/:id
YourtaskPageMapApiPage_link_types_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_tags`:return`@startuml
title "YourTask — Теги"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_tags>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_tags_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Теги\\n\\n/tags. Просмотреть, переименовать или объединить глобальные теги. Действующая сессия. Управление — право tags или администратор. Сервер проверяет права по затронутым тикетам." <<YourtaskPageMapWebPage_tags>> as YourtaskPageMapWebPage_tags
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET /api/v1/tags?q=:query; POST /api/v1/tags/replace. Теги, число использований и результат замены." <<YourtaskPageMapApiPage_tags_1>> as YourtaskPageMapApiPage_tags_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_tags : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_tags .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_tags_1 : <color:#8D8D8D>GET /api/v1/tags?q=:query; POST /api/v1/tags/replace
YourtaskPageMapApiPage_tags_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`yourtask_page_attachment_settings`:return`@startuml
title "YourTask — Ограничения вложений"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourtaskPageMapWebPage_router>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapWebPage_attachment_settings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_context>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskPageMapApiPage_attachment_settings_1>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Интерфейс и маршруты" <<YourtaskPageMapWeb>> as YourtaskPageMapWeb {
  skinparam RectangleBorderColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapWeb>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapWeb>> dashed

  rectangle "==Маршрутизация YourTask\\n\\nPublicOnly для входа. Защищённые маршруты через Protected → AppShell. API проверяет права на объект отдельно." <<YourtaskPageMapWebPage_router>> as YourtaskPageMapWebPage_router
  rectangle "==Ограничения вложений\\n\\n/attachment-settings. Настроить лимиты и поддерживаемые категории, добавить собственный тип. Действующая сессия. Чтение доступно участникам. Управление — суперадмин." <<YourtaskPageMapWebPage_attachment_settings>> as YourtaskPageMapWebPage_attachment_settings
}
rectangle "API и данные экранов" <<YourtaskPageMapApi>> as YourtaskPageMapApi {
  skinparam RectangleBorderColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleFontColor<<YourtaskPageMapApi>> #3b82f6
  skinparam RectangleBorderStyle<<YourtaskPageMapApi>> dashed

  rectangle "==Сессия и контекст оболочки\\n\\nGET /api/v1/me определяет сессию. AppShell подгружает списки доступных пространств и досок, события и закрепления." <<YourtaskPageMapApiPage_context>> as YourtaskPageMapApiPage_context
  rectangle "==Основной API\\n\\nGET, PUT /api/v1/attachment-settings. Лимиты байтов по файлу, тикету и пространству, категории и типы." <<YourtaskPageMapApiPage_attachment_settings_1>> as YourtaskPageMapApiPage_attachment_settings_1
}
rectangle "==Продуктовая БД · SQLite или PostgreSQL" <<YourtaskDatabase>> as YourtaskDatabase

YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_context : <color:#8D8D8D>Запрашивает сессию и данные оболочки
YourtaskPageMapWebPage_router .[#8D8D8D,thickness=2].> YourtaskPageMapWebPage_attachment_settings : <color:#8D8D8D>Открывает компонент после проверки сессии
YourtaskPageMapWebPage_attachment_settings .[#8D8D8D,thickness=2].> YourtaskPageMapApiPage_attachment_settings_1 : <color:#8D8D8D>GET, PUT /api/v1/attachment-settings
YourtaskPageMapApiPage_attachment_settings_1 .[#8D8D8D,thickness=2].> YourtaskDatabase : <color:#8D8D8D>Использует продуктовые данные YourTask
@enduml
`;case`wikiv_pages`:return`@startuml
title "YourWiki · карта входов и основных страниц"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSso>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLegacy>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSetup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLegal>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRecent>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHome>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsTerms>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPrivacy>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFolder>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Вход через YourSpace или OIDC\\n\\nЛюбой из маршрутов SPA без действующей сессии. Открывает форму входа, показывает результат отмены или ошибки. Посетитель, настроен YourSpace или отдельный OIDC-провайдер, в том числе integrated. Пароль, MFA и приглашения обслуживает провайдер. GET /api/account и /api/auth/options. OIDC start/callback возвращают в исходное разрешённое место." <<WikiPageFlowsSso>> as WikiPageFlowsSso
rectangle "==Перенаправление старой главной\\n\\n/dashboard. Поддерживает старый адрес, отдельный экран не создаётся. Серверный 308 до проверки сессии, затем правила /main. HTTP 308 сохраняет query, клиент также нормализует старый адрес." <<WikiPageFlowsLegacy>> as WikiPageFlowsLegacy
rectangle "==Отдельный интерфейс установки\\n\\n/ · процесс setup. Создаёт, переносит или восстанавливает рабочее пространство. Оператор с токеном установки в отдельном процессе. POST /setup, /migrate или /restore с X-Setup-Token, пишет рабочее пространство при валидном состоянии." <<WikiPageFlowsSetup>> as WikiPageFlowsSetup
rectangle "==Отдельное включение сайта nginx" <<WikiPageFlowsLegal>> as WikiPageFlowsLegal
rectangle "==Недавние\\n\\n/recent. Список личных открытий и поиск по нему. Действующая сессия, только ещё доступные документы. GET /api/recent, POST /api/documents/:id/visit выполняется при открытии файла." <<WikiPageFlowsRecent>> as WikiPageFlowsRecent
rectangle "==Аккаунт\\n\\n/account. Профиль, предпочтения, подсказки и управление сеансами. Любая действующая сессия. PUT /api/account/preferences и GET/DELETE /api/account/sessions, подсказки локальны браузеру." <<WikiPageFlowsAccount>> as WikiPageFlowsAccount
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Главная\\n\\n/main. Локальная служебная Markdown-страница. Действующая сессия, запись по правам документа. GET /api/dashboard, привязка dashboard_local_file и тот же TextDocuments для редактирования." <<WikiPageFlowsHome>> as WikiPageFlowsHome
rectangle "==Условия использования\\n\\n/terms · опциональный nginx. Описывает условия использования установки YourWiki. Публичная статическая страница при включённом конфиге. Nginx отдаёт HTML из отдельного каталога. API и вход не требуются." <<WikiPageFlowsTerms>> as WikiPageFlowsTerms
rectangle "==Политика конфиденциальности\\n\\n/privacy · опциональный nginx. Описание обработки данных. Публичная статическая страница при включённом конфиге. Nginx отдаёт HTML из отдельного каталога. API и вход не требуются." <<WikiPageFlowsPrivacy>> as WikiPageFlowsPrivacy
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary
rectangle "==Страница папки\\n\\n/folders/:id. Хлебные крошки, содержимое, создание, загрузка, drag-and-drop. Действующая сессия, чтение папки, запись для создания или перемещения. GET /api/library?parent=…, Files и FileTree обновляются по SSE. Мутации проверяют ACL." <<WikiPageFlowsFolder>> as WikiPageFlowsFolder
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument

WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsHome : <color:#8D8D8D>Главная
WikiPageFlowsLegacy .[#8D8D8D,thickness=2].> WikiPageFlowsHome : <color:#8D8D8D>308 на /main или replaceState
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Документы
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFolder : <color:#8D8D8D>Открыть папку отдельной страницей
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Хлебные крошки: все документы
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsRecent : <color:#8D8D8D>Недавние
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть документ из дерева или поиска
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть файл внутри папки
WikiPageFlowsRecent .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть доступный документ
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Назад к документам
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsAccount : <color:#8D8D8D>Меню аккаунта
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsSettings : <color:#8D8D8D>Настройки при роли администратора
WikiPageFlowsLegal .[#8D8D8D,thickness=2].> WikiPageFlowsTerms : <color:#8D8D8D>Отдаёт HTML по /terms
WikiPageFlowsTerms .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Ссылка YourWiki на корень
WikiPageFlowsLegal .[#8D8D8D,thickness=2].> WikiPageFlowsPrivacy : <color:#8D8D8D>Отдаёт HTML по /privacy
WikiPageFlowsTerms .[#8D8D8D,thickness=2].> WikiPageFlowsPrivacy : <color:#8D8D8D>Перейти к политике конфиденциальности
WikiPageFlowsPrivacy .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Ссылка YourWiki на корень
WikiPageFlowsPrivacy .[#8D8D8D,thickness=2].> WikiPageFlowsTerms : <color:#8D8D8D>Перейти к условиям использования
@enduml
`;case`wikiv_nav`:return`@startuml
title "YourWiki · Общая навигация и переключатель"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSso>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHome>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRecent>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsCatalogue>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Вход через YourSpace или OIDC\\n\\nЛюбой из маршрутов SPA без действующей сессии. Открывает форму входа, показывает результат отмены или ошибки. Посетитель, настроен YourSpace или отдельный OIDC-провайдер, в том числе integrated. Пароль, MFA и приглашения обслуживает провайдер. GET /api/account и /api/auth/options. OIDC start/callback возвращают в исходное разрешённое место." <<WikiPageFlowsSso>> as WikiPageFlowsSso
rectangle "==Главная\\n\\n/main. Локальная служебная Markdown-страница. Действующая сессия, запись по правам документа. GET /api/dashboard, привязка dashboard_local_file и тот же TextDocuments для редактирования." <<WikiPageFlowsHome>> as WikiPageFlowsHome
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary
rectangle "==Недавние\\n\\n/recent. Список личных открытий и поиск по нему. Действующая сессия, только ещё доступные документы. GET /api/recent, POST /api/documents/:id/visit выполняется при открытии файла." <<WikiPageFlowsRecent>> as WikiPageFlowsRecent
rectangle "==Аккаунт\\n\\n/account. Профиль, предпочтения, подсказки и управление сеансами. Любая действующая сессия. PUT /api/account/preferences и GET/DELETE /api/account/sessions, подсказки локальны браузеру." <<WikiPageFlowsAccount>> as WikiPageFlowsAccount
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Каталог продуктов и кеш" <<WikiPageFlowsCatalogue>> as WikiPageFlowsCatalogue
rectangle "==HTML и проверка сессии" <<WikiPageFlowsShell>> as WikiPageFlowsShell

WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsHome : <color:#8D8D8D>Главная
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Документы
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsRecent : <color:#8D8D8D>Недавние
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsAccount : <color:#8D8D8D>Меню аккаунта
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsSettings : <color:#8D8D8D>Настройки при роли администратора
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsShell : <color:#8D8D8D>HTML, затем GET /api/account
WikiPageFlowsSso .[#8D8D8D,thickness=2].> WikiPageFlowsShell : <color:#8D8D8D>Читает /api/account и проверяет варианты входа
WikiPageFlowsShell .[#8D8D8D,thickness=2].> WikiPageFlowsSso : <color:#8D8D8D>Нет сессии: показывает экран входа
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsCatalogue : <color:#8D8D8D>Открывает SSR-переключатель продуктов
@enduml
`;case`wikiv_sso`:return`@startuml
title "YourWiki · Вход через YourSpace или OIDC"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSso>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiAuth>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSpaceOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Вход через YourSpace или OIDC\\n\\nЛюбой из маршрутов SPA без действующей сессии. Открывает форму входа, показывает результат отмены или ошибки. Посетитель, настроен YourSpace или отдельный OIDC-провайдер, в том числе integrated. Пароль, MFA и приглашения обслуживает провайдер. GET /api/account и /api/auth/options. OIDC start/callback возвращают в исходное разрешённое место." <<WikiPageFlowsSso>> as WikiPageFlowsSso
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Вход и проверка OIDC в Wiki" <<WikiPageFlowsWikiAuth>> as WikiPageFlowsWikiAuth
rectangle "==HTML и проверка сессии" <<WikiPageFlowsShell>> as WikiPageFlowsShell
rectangle "==YourSpace OIDC" <<WikiPageFlowsSpaceOidc>> as WikiPageFlowsSpaceOidc
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSso .[#8D8D8D,thickness=2].> WikiPageFlowsShell : <color:#8D8D8D>Читает /api/account и проверяет варианты входа
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsShell : <color:#8D8D8D>HTML, затем GET /api/account
WikiPageFlowsShell .[#8D8D8D,thickness=2].> WikiPageFlowsSso : <color:#8D8D8D>Нет сессии: показывает экран входа
WikiPageFlowsSso .[#8D8D8D,thickness=2].> WikiPageFlowsWikiAuth : <color:#8D8D8D>GET /api/auth/options, OIDC start
WikiPageFlowsWikiAuth .[#8D8D8D,thickness=2].> WikiPageFlowsSpaceOidc : <color:#8D8D8D>OIDC Authorization Code, PKCE и UserInfo
WikiPageFlowsShell .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Сессия и локальная учётная запись
WikiPageFlowsWikiAuth .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Находит участника и создаёт сеанс Wiki
@enduml
`;case`wikiv_home`:return`@startuml
title "YourWiki · Главная"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHome>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsMarkup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsTextapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Главная\\n\\n/main. Локальная служебная Markdown-страница. Действующая сессия, запись по правам документа. GET /api/dashboard, привязка dashboard_local_file и тот же TextDocuments для редактирования." <<WikiPageFlowsHome>> as WikiPageFlowsHome
rectangle "==Markdown и текст\\n\\n/documents/:id · md, markdown, txt, text. Markdown редактор SDK: написание, предпросмотр, split и изменения; визуальный редактор для совместимого текста. Читать по read, автосохранение только по write. GET/PUT /api/documents/:id/text и POST /text/preview. Markdown использует @yourworkspace/markdown-editor с написанием, предпросмотром, split и сравнением. Визуальный Tiptap доступен совместимому тексту. Автосохранение TextEditorModel записывает baseRevision." <<WikiPageFlowsMarkup>> as WikiPageFlowsMarkup
rectangle "==TextDocuments и Markdown preview" <<WikiPageFlowsTextapi>> as WikiPageFlowsTextapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsHome : <color:#8D8D8D>Главная
WikiPageFlowsHome .[#8D8D8D,thickness=2].> WikiPageFlowsMarkup : <color:#8D8D8D>Открывает MarkdownWorkspace в режиме главной
WikiPageFlowsHome .[#8D8D8D,thickness=2].> WikiPageFlowsTextapi : <color:#8D8D8D>GET /api/dashboard и операции /text при правке
WikiPageFlowsMarkup .[#8D8D8D,thickness=2].> WikiPageFlowsTextapi : <color:#8D8D8D>GET/PUT /text и POST /text/preview
WikiPageFlowsTextapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Версии текста и журнал сохранений
WikiPageFlowsTextapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Версии текста и Markdown preview
@enduml
`;case`wikiv_legacy`:return`@startuml
title "YourWiki · Перенаправление старой главной"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsLegacy>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHome>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Перенаправление старой главной\\n\\n/dashboard. Поддерживает старый адрес, отдельный экран не создаётся. Серверный 308 до проверки сессии, затем правила /main. HTTP 308 сохраняет query, клиент также нормализует старый адрес." <<WikiPageFlowsLegacy>> as WikiPageFlowsLegacy
rectangle "==Главная\\n\\n/main. Локальная служебная Markdown-страница. Действующая сессия, запись по правам документа. GET /api/dashboard, привязка dashboard_local_file и тот же TextDocuments для редактирования." <<WikiPageFlowsHome>> as WikiPageFlowsHome
rectangle "==HTML и проверка сессии" <<WikiPageFlowsShell>> as WikiPageFlowsShell

WikiPageFlowsLegacy .[#8D8D8D,thickness=2].> WikiPageFlowsHome : <color:#8D8D8D>308 на /main или replaceState
@enduml
`;case`wikiv_library`:return`@startuml
title "YourWiki · Документы и поиск"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsEvents>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFolder>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==SSE уведомления ChangeFeed" <<WikiPageFlowsEvents>> as WikiPageFlowsEvents
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary
rectangle "==Страница папки\\n\\n/folders/:id. Хлебные крошки, содержимое, создание, загрузка, drag-and-drop. Действующая сессия, чтение папки, запись для создания или перемещения. GET /api/library?parent=…, Files и FileTree обновляются по SSE. Мутации проверяют ACL." <<WikiPageFlowsFolder>> as WikiPageFlowsFolder
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Документы
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFolder : <color:#8D8D8D>Открыть папку отдельной страницей
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Хлебные крошки: все документы
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть документ из дерева или поиска
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть файл внутри папки
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Назад к документам
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/library, поиск /api/documents
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/library?parent, операции файла и папки
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsEvents .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>SSE /api/changes: перечитать видимые данные
WikiPageFlowsEvents .[#8D8D8D,thickness=2].> WikiPageFlowsFolder : <color:#8D8D8D>SSE /api/changes: перечитать видимые данные
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Каталог документов, права, processing и recent
WikiPageFlowsEvents .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>События с проверкой ACL
@enduml
`;case`wikiv_folder`:return`@startuml
title "YourWiki · Страница папки"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsEvents>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFolder>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAcl>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==SSE уведомления ChangeFeed" <<WikiPageFlowsEvents>> as WikiPageFlowsEvents
rectangle "==Страница папки\\n\\n/folders/:id. Хлебные крошки, содержимое, создание, загрузка, drag-and-drop. Действующая сессия, чтение папки, запись для создания или перемещения. GET /api/library?parent=…, Files и FileTree обновляются по SSE. Мутации проверяют ACL." <<WikiPageFlowsFolder>> as WikiPageFlowsFolder
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Настройки файла или папки\\n\\n/documents/:id, /folders/:id, /, /settings · диалог ACL. Редактирует наследование, права групп, пользователей и запрет экспорта. simple/giga в этих точках входа, сервер проверяет управление конкретным ресурсом. GET/PUT /api/admin/resources/:id/acl, baseEpoch защищает от перезаписи чужой правки." <<WikiPageFlowsAcl>> as WikiPageFlowsAcl
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Хлебные крошки: все документы
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFolder : <color:#8D8D8D>Открыть папку отдельной страницей
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть файл внутри папки
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть документ из дерева или поиска
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Назад к документам
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsAcl : <color:#8D8D8D>Открыть настройки прав ресурса
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsAcl : <color:#8D8D8D>Открыть настройки прав ресурса
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsAcl : <color:#8D8D8D>Открыть настройки прав ресурса
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/library?parent, операции файла и папки
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/library, поиск /api/documents
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsEvents .[#8D8D8D,thickness=2].> WikiPageFlowsFolder : <color:#8D8D8D>SSE /api/changes: перечитать видимые данные
WikiPageFlowsEvents .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>SSE /api/changes: перечитать видимые данные
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Каталог документов, права, processing и recent
WikiPageFlowsEvents .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>События с проверкой ACL
@enduml
`;case`wikiv_recent`:return`@startuml
title "YourWiki · Недавние"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRecent>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Недавние\\n\\n/recent. Список личных открытий и поиск по нему. Действующая сессия, только ещё доступные документы. GET /api/recent, POST /api/documents/:id/visit выполняется при открытии файла." <<WikiPageFlowsRecent>> as WikiPageFlowsRecent
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsRecent : <color:#8D8D8D>Недавние
WikiPageFlowsRecent .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть доступный документ
WikiPageFlowsRecent .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/recent
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Каталог документов, права, processing и recent
@enduml
`;case`wikiv_account`:return`@startuml
title "YourWiki · Аккаунт"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPreferences>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsIdentity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSpaceProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLocal>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccountapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Аккаунт\\n\\n/account. Профиль, предпочтения, подсказки и управление сеансами. Любая действующая сессия. PUT /api/account/preferences и GET/DELETE /api/account/sessions, подсказки локальны браузеру." <<WikiPageFlowsAccount>> as WikiPageFlowsAccount
rectangle "==Личные настройки и подсказки\\n\\n/account · Настройки интерфейса. Язык, тема, анимация, фото и подсказки. Вошедший пользователь меняет свой профиль. PUT /api/account/preferences с ревизией. Подсказки хранятся отдельно в localStorage, черновик фото можно отменить." <<WikiPageFlowsPreferences>> as WikiPageFlowsPreferences
rectangle "==Сеансы YourWiki\\n\\n/account · Сеансы. Показывает устройства и позволяет завершить один или все сеансы Wiki. Вошедший пользователь управляет только собственными сеансами. GET и DELETE /api/account/sessions и DELETE /api/account/sessions/:id. Отзыв текущего сеанса переводит пользователя к входу." <<WikiPageFlowsSessions>> as WikiPageFlowsSessions
rectangle "==Личная связь Google\\n\\n/account · Google Identity. Привязывает Google-аккаунт для доступа к оригиналу. Только при features.googleIdentity и локальном сеансе без account.yourspace. GET /api/google/identity, POST /start или /disconnect. Сеанс YourSpace вместо этой панели получает ссылку на внешний профиль." <<WikiPageFlowsIdentity>> as WikiPageFlowsIdentity
rectangle "==Профиль в YourSpace" <<WikiPageFlowsSpaceProfile>> as WikiPageFlowsSpaceProfile
rectangle "==Локальные настройки браузера" <<WikiPageFlowsLocal>> as WikiPageFlowsLocal
rectangle "==Сессии, предпочтения, профиль" <<WikiPageFlowsAccountapi>> as WikiPageFlowsAccountapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsAccount : <color:#8D8D8D>Меню аккаунта
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsPreferences : <color:#8D8D8D>Изменить вид и профиль
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsSessions : <color:#8D8D8D>Открыть сеансы
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsIdentity : <color:#8D8D8D>Открыть личную интеграцию по условиям
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>Читает /api/account, обновляет preferences и sessions
WikiPageFlowsPreferences .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>PUT /api/account/preferences с rev
WikiPageFlowsSessions .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>Читает и отзывает собственные сеансы
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsLocal : <color:#8D8D8D>Включает и сбрасывает подсказки
WikiPageFlowsPreferences .[#8D8D8D,thickness=2].> WikiPageFlowsLocal : <color:#8D8D8D>Сохранить видимость подсказок в браузере
WikiPageFlowsAccountapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Настройки, состояние сессий и роль
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsSpaceProfile : <color:#8D8D8D>Ссылка на профиль YourSpace для связанного сеанса
@enduml
`;case`wikiv_settings`:return`@startuml
title "YourWiki · Оболочка настроек Wiki"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDenied>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccountapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSite>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Отказ в настройках\\n\\n/settings · member. Видимый отказ вместо административных панелей. Вошедший участник без роли администратора. Роль из /api/account определяет отображение, API самостоятельно проверяет доступ." <<WikiPageFlowsDenied>> as WikiPageFlowsDenied
rectangle "==Сессии, предпочтения, профиль" <<WikiPageFlowsAccountapi>> as WikiPageFlowsAccountapi
rectangle "==Пользователи и доступ\\n\\n/settings · Пользователи и доступ. Список пользователей, роли и назначение групп. simple/giga, изменения администраторов доступны giga. PATCH /api/admin/users/:id с ревизиями профиля и состава групп." <<WikiPageFlowsPeople>> as WikiPageFlowsPeople
rectangle "==Сайт\\n\\n/settings · Сайт. Настройки установки и описание служебной главной. Категория simple/giga, конфигурацию сайта сохраняет giga. Административные маршруты сайта читают и пишут конфигурацию. Главная остаётся отдельной локальной страницей." <<WikiPageFlowsSite>> as WikiPageFlowsSite
rectangle "==Административные API AI и плагинов" <<WikiPageFlowsIntegration>> as WikiPageFlowsIntegration

WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsSettings : <color:#8D8D8D>Настройки при роли администратора
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsDenied : <color:#8D8D8D>Для member показывает отказ
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>Роль и feature flags из /api/account
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsPeople : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsSite : <color:#8D8D8D>Выбирает категорию, если доступна
@enduml
`;case`wikiv_denied`:return`@startuml
title "YourWiki · Отказ в настройках"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDenied>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccountapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Общая навигация и переключатель\\n\\nВсе страницы SPA. Оболочка и переходы по продуктам и Wiki. Переключатель SSR виден до входа. Навигация Wiki после входа. HTML/SiteProducts использует кеш каталога YourSpace. SiteHeader обрабатывает переходы Wiki." <<WikiPageFlowsNav>> as WikiPageFlowsNav
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Отказ в настройках\\n\\n/settings · member. Видимый отказ вместо административных панелей. Вошедший участник без роли администратора. Роль из /api/account определяет отображение, API самостоятельно проверяет доступ." <<WikiPageFlowsDenied>> as WikiPageFlowsDenied
rectangle "==Сессии, предпочтения, профиль" <<WikiPageFlowsAccountapi>> as WikiPageFlowsAccountapi

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsDenied : <color:#8D8D8D>Для member показывает отказ
WikiPageFlowsNav .[#8D8D8D,thickness=2].> WikiPageFlowsSettings : <color:#8D8D8D>Настройки при роли администратора
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>Роль и feature flags из /api/account
@enduml
`;case`wikiv_people`:return`@startuml
title "YourWiki · Пользователи и доступ"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGroups>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAdminapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Пользователи и доступ\\n\\n/settings · Пользователи и доступ. Список пользователей, роли и назначение групп. simple/giga, изменения администраторов доступны giga. PATCH /api/admin/users/:id с ревизиями профиля и состава групп." <<WikiPageFlowsPeople>> as WikiPageFlowsPeople
rectangle "==Группы и права\\n\\n/settings · Пользователи и доступ → Группы и права. Создаёт группы, меняет состав и открывает ACL ресурсов. simple/giga, ограничения членства проверяются на сервере. GET /api/admin/groups/:id, PUT /api/admin/groups/:id/members. Редактирование ACL открывается для выбранного ресурса." <<WikiPageFlowsGroups>> as WikiPageFlowsGroups
rectangle "==Административный API и ACL" <<WikiPageFlowsAdminapi>> as WikiPageFlowsAdminapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsPeople : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsPeople .[#8D8D8D,thickness=2].> WikiPageFlowsGroups : <color:#8D8D8D>Открыть группу по плашке или выбрать вкладку
WikiPageFlowsPeople .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>Обзор участников и PATCH /api/admin/users/:id
WikiPageFlowsGroups .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members
WikiPageFlowsAdminapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Пользователи, группы, права, корзина и параметры
@enduml
`;case`wikiv_groups`:return`@startuml
title "YourWiki · Группы и права"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGroups>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAcl>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAdminapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Пользователи и доступ\\n\\n/settings · Пользователи и доступ. Список пользователей, роли и назначение групп. simple/giga, изменения администраторов доступны giga. PATCH /api/admin/users/:id с ревизиями профиля и состава групп." <<WikiPageFlowsPeople>> as WikiPageFlowsPeople
rectangle "==Группы и права\\n\\n/settings · Пользователи и доступ → Группы и права. Создаёт группы, меняет состав и открывает ACL ресурсов. simple/giga, ограничения членства проверяются на сервере. GET /api/admin/groups/:id, PUT /api/admin/groups/:id/members. Редактирование ACL открывается для выбранного ресурса." <<WikiPageFlowsGroups>> as WikiPageFlowsGroups
rectangle "==Настройки файла или папки\\n\\n/documents/:id, /folders/:id, /, /settings · диалог ACL. Редактирует наследование, права групп, пользователей и запрет экспорта. simple/giga в этих точках входа, сервер проверяет управление конкретным ресурсом. GET/PUT /api/admin/resources/:id/acl, baseEpoch защищает от перезаписи чужой правки." <<WikiPageFlowsAcl>> as WikiPageFlowsAcl
rectangle "==Административный API и ACL" <<WikiPageFlowsAdminapi>> as WikiPageFlowsAdminapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsPeople .[#8D8D8D,thickness=2].> WikiPageFlowsGroups : <color:#8D8D8D>Открыть группу по плашке или выбрать вкладку
WikiPageFlowsGroups .[#8D8D8D,thickness=2].> WikiPageFlowsAcl : <color:#8D8D8D>Открыть настройки прав ресурса
WikiPageFlowsGroups .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members
WikiPageFlowsPeople .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>Обзор участников и PATCH /api/admin/users/:id
WikiPageFlowsAcl .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>GET/PUT /api/admin/resources/:id/acl
WikiPageFlowsAdminapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Пользователи, группы, права, корзина и параметры
@enduml
`;case`wikiv_acl`:return`@startuml
title "YourWiki · Настройки файла или папки"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsGroups>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFolder>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAcl>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAdminapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Группы и права\\n\\n/settings · Пользователи и доступ → Группы и права. Создаёт группы, меняет состав и открывает ACL ресурсов. simple/giga, ограничения членства проверяются на сервере. GET /api/admin/groups/:id, PUT /api/admin/groups/:id/members. Редактирование ACL открывается для выбранного ресурса." <<WikiPageFlowsGroups>> as WikiPageFlowsGroups
rectangle "==Страница папки\\n\\n/folders/:id. Хлебные крошки, содержимое, создание, загрузка, drag-and-drop. Действующая сессия, чтение папки, запись для создания или перемещения. GET /api/library?parent=…, Files и FileTree обновляются по SSE. Мутации проверяют ACL." <<WikiPageFlowsFolder>> as WikiPageFlowsFolder
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Настройки файла или папки\\n\\n/documents/:id, /folders/:id, /, /settings · диалог ACL. Редактирует наследование, права групп, пользователей и запрет экспорта. simple/giga в этих точках входа, сервер проверяет управление конкретным ресурсом. GET/PUT /api/admin/resources/:id/acl, baseEpoch защищает от перезаписи чужой правки." <<WikiPageFlowsAcl>> as WikiPageFlowsAcl
rectangle "==Административный API и ACL" <<WikiPageFlowsAdminapi>> as WikiPageFlowsAdminapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsGroups .[#8D8D8D,thickness=2].> WikiPageFlowsAcl : <color:#8D8D8D>Открыть настройки прав ресурса
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsAcl : <color:#8D8D8D>Открыть настройки прав ресурса
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть файл внутри папки
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsAcl : <color:#8D8D8D>Открыть настройки прав ресурса
WikiPageFlowsAcl .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>GET/PUT /api/admin/resources/:id/acl
WikiPageFlowsGroups .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>GET /api/admin/groups/:id и PUT /api/admin/groups/:id/members
WikiPageFlowsAdminapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Пользователи, группы, права, корзина и параметры
@enduml
`;case`wikiv_site`:return`@startuml
title "YourWiki · Сайт"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSite>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAdminapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Сайт\\n\\n/settings · Сайт. Настройки установки и описание служебной главной. Категория simple/giga, конфигурацию сайта сохраняет giga. Административные маршруты сайта читают и пишут конфигурацию. Главная остаётся отдельной локальной страницей." <<WikiPageFlowsSite>> as WikiPageFlowsSite
rectangle "==Административный API и ACL" <<WikiPageFlowsAdminapi>> as WikiPageFlowsAdminapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsSite : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsSite .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>Читает и сохраняет конфигурацию сайта
WikiPageFlowsAdminapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Пользователи, группы, права, корзина и параметры
@enduml
`;case`wikiv_historySetting`:return`@startuml
title "YourWiki · Файлы и история"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistorySetting>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Версии и восстановление\\n\\n/documents/:id · Версии. Показывает ревизии, их предпросмотры, архив и операции восстановления. Видимость по политике истории и read, выгрузка по export, восстановление по write и правилам версии. История читает список и файлы через отдельные API. Восстановление освобождает редактор и ждёт receipt." <<WikiPageFlowsHistory>> as WikiPageFlowsHistory
rectangle "==Файлы и история\\n\\n/settings · Файлы и история. Читает и меняет политику истории. simple/giga, смена политики проверяется сервером. API истории использует текущую ревизию политики, при неопределённом результате можно перечитать состояние." <<WikiPageFlowsHistorySetting>> as WikiPageFlowsHistorySetting
rectangle "==История, подготовка и восстановление версий" <<WikiPageFlowsHistoryapi>> as WikiPageFlowsHistoryapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsHistorySetting : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsHistorySetting .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Читает и меняет политику истории
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Метаданные, оригинал, предпросмотр, архив, восстановление
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Версии, политика и задания восстановления
@enduml
`;case`wikiv_drive`:return`@startuml
title "YourWiki · Google Drive"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsStorage>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveFiles>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveOperations>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveAccess>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveCallback>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRcloneProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Хранилища\\n\\n/settings · Хранилища. Подключения, проверка, просмотр источника и импорт. giga при features.providerStorage. GET /api/admin/provider-connections, изменение и импорт через отдельные маршруты провайдеров." <<WikiPageFlowsStorage>> as WikiPageFlowsStorage
rectangle "==Google Drive\\n\\n/settings · Google Drive. Подключение хранилища, проверка, операции, импорт и права Google. Обычная категория giga при features.googleConnect, дочерние панели зависят от своих feature flags. OAuth connection, discovery/import/lifecycle и диагностика через /api/admin/google/…, конфигурация и очередь в SQLite." <<WikiPageFlowsDrive>> as WikiPageFlowsDrive
rectangle "==Просмотр и импорт файлов Google\\n\\n/settings · Google Drive → Файлы Google. Запускает поиск, открывает папки и выбирает файл для импорта. Доступная категория Google, discovery и импорт включаются отдельными feature flags. Маршруты Google discovery и imports ставят задания и читают состояние. Идентификаторы подключения, источника и назначения проверяются сервером." <<WikiPageFlowsDriveFiles>> as WikiPageFlowsDriveFiles
rectangle "==Операции с файлами Google\\n\\n/settings · Google Drive → Создание и перемещение. Выполняет доступные операции создания, перемещения и переименования. Доступная категория Google и включённый googleLifecycle. POST /api/admin/google/operations, проверка и перечитывание существующей операции по ID. При неопределённом ответе используется прежний requestId." <<WikiPageFlowsDriveOperations>> as WikiPageFlowsDriveOperations
rectangle "==Права и корзина Google\\n\\n/settings · Google Drive → Права и корзина. Показывает доставку прав и удалённые Google-объекты. Права: googleIdentity и giga. Корзина: googleTrash, восстановление дополнительно требует giga. GoogleSharingPanel и GoogleTrashPanel читают состояние у Wiki, а внешние действия проходят через сервер." <<WikiPageFlowsDriveAccess>> as WikiPageFlowsDriveAccess
rectangle "==Возврат OAuth хранилища\\n\\n/api/admin/google/oauth/callback. Служебная HTML-страница состояния OAuth хранилища. Результат рассчитан на начатую администратором привязку, API проверяет сессию, state и CSRF. Локальный JS завершает /api/admin/google/connect/complete и проверяет /result. Страница ведёт назад в настройки." <<WikiPageFlowsDriveCallback>> as WikiPageFlowsDriveCallback
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider
rectangle "==rclone backend" <<WikiPageFlowsRcloneProvider>> as WikiPageFlowsRcloneProvider

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsDrive : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsStorage : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsStorage .[#8D8D8D,thickness=2].> WikiPageFlowsDrive : <color:#8D8D8D>Кнопка настройки Google Drive
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveFiles : <color:#8D8D8D>Открывает вложенную панель при наличии возможности
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveOperations : <color:#8D8D8D>Открывает вложенную панель при наличии возможности
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveAccess : <color:#8D8D8D>Открывает вложенную панель при наличии возможности
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveCallback : <color:#8D8D8D>Начинает OAuth и показывает экран результата по возвращении
WikiPageFlowsDriveCallback .[#8D8D8D,thickness=2].> WikiPageFlowsSettings : <color:#8D8D8D>Ссылка назад в настройки
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Настраивает и проверяет Google Drive
WikiPageFlowsStorage .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Читает и меняет provider-connections, импорт
WikiPageFlowsDriveFiles .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Просмотр источника и импорт
WikiPageFlowsDriveOperations .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Создание, перемещение и переименование
WikiPageFlowsDriveAccess .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Права и корзина Google
WikiPageFlowsDriveCallback .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>POST /connect/complete и /connect/result
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
WikiPageFlowsGoogleProvider .[#8D8D8D,thickness=2].> WikiPageFlowsDriveCallback : <color:#8D8D8D>OAuth redirect для хранилища
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsRcloneProvider : <color:#8D8D8D>Каталог и файловые операции при rclone backend
@enduml
`;case`wikiv_storage`:return`@startuml
title "YourWiki · Хранилища"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsStorage>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRcloneProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Хранилища\\n\\n/settings · Хранилища. Подключения, проверка, просмотр источника и импорт. giga при features.providerStorage. GET /api/admin/provider-connections, изменение и импорт через отдельные маршруты провайдеров." <<WikiPageFlowsStorage>> as WikiPageFlowsStorage
rectangle "==Google Drive\\n\\n/settings · Google Drive. Подключение хранилища, проверка, операции, импорт и права Google. Обычная категория giga при features.googleConnect, дочерние панели зависят от своих feature flags. OAuth connection, discovery/import/lifecycle и диагностика через /api/admin/google/…, конфигурация и очередь в SQLite." <<WikiPageFlowsDrive>> as WikiPageFlowsDrive
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==rclone backend" <<WikiPageFlowsRcloneProvider>> as WikiPageFlowsRcloneProvider

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsStorage : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsStorage .[#8D8D8D,thickness=2].> WikiPageFlowsDrive : <color:#8D8D8D>Кнопка настройки Google Drive
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsDrive : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsStorage .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Читает и меняет provider-connections, импорт
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Настраивает и проверяет Google Drive
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsRcloneProvider : <color:#8D8D8D>Каталог и файловые операции при rclone backend
@enduml
`;case`wikiv_backup`:return`@startuml
title "YourWiki · Резервные копии"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsBackup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsBackupapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Резервные копии\\n\\n/settings · Резервные копии. Назначение хранилища, создание и проверка зашифрованной копии. giga при features.providerBackups. Административный Backup API проверяет параметры назначения и шифрует архив, интерфейс показывает историю операций." <<WikiPageFlowsBackup>> as WikiPageFlowsBackup
rectangle "==API резервного копирования" <<WikiPageFlowsBackupapi>> as WikiPageFlowsBackupapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsBackup : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsBackup .[#8D8D8D,thickness=2].> WikiPageFlowsBackupapi : <color:#8D8D8D>Проверяет назначение, создаёт и проверяет копии
WikiPageFlowsBackupapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Настройки назначения и история копий
WikiPageFlowsBackupapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Архивирует разрешённые данные
@enduml
`;case`wikiv_ai`:return`@startuml
title "YourWiki · Искусственный интеллект"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==Искусственный интеллект\\n\\n/settings · Искусственный интеллект. Редактирует конфигурации провайдеров и запускает диагностику. giga. GET/PUT /api/admin/ai-settings, диагностика подключения. Секреты и настройки обрабатываются на сервере." <<WikiPageFlowsAi>> as WikiPageFlowsAi
rectangle "==Административные API AI и плагинов" <<WikiPageFlowsIntegration>> as WikiPageFlowsIntegration
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsAi : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsAi .[#8D8D8D,thickness=2].> WikiPageFlowsIntegration : <color:#8D8D8D>GET/PUT /api/admin/ai-settings и диагностика
WikiPageFlowsIntegration .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Конфигурации и наблюдаемость
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
@enduml
`;case`wikiv_plugins`:return`@startuml
title "YourWiki · Плагины"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPlugins>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Плагины\\n\\n/settings · Плагины. Установка, настройка и действия плагинов. giga. Административный API плагинов хранит описание, конфигурацию и состояние. Активность панели определяет загрузку." <<WikiPageFlowsPlugins>> as WikiPageFlowsPlugins
rectangle "==Административные API AI и плагинов" <<WikiPageFlowsIntegration>> as WikiPageFlowsIntegration
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsPlugins : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsPlugins .[#8D8D8D,thickness=2].> WikiPageFlowsIntegration : <color:#8D8D8D>Список, установка, настройка и запуск действия
WikiPageFlowsIntegration .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Конфигурации и наблюдаемость
@enduml
`;case`wikiv_trash`:return`@startuml
title "YourWiki · Корзина"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsTrash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAdminapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Корзина\\n\\n/settings · Корзина. Просмотр, восстановление и окончательное удаление, статус фоновой очистки. simple/giga для просмотра, восстановление и окончательное удаление — giga. Административный API корзины и подтверждение опасных действий. Для Google-операций доступны отдельные статусы." <<WikiPageFlowsTrash>> as WikiPageFlowsTrash
rectangle "==Административный API и ACL" <<WikiPageFlowsAdminapi>> as WikiPageFlowsAdminapi
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsTrash : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsTrash .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>GET списка, подтверждение, восстановление и удаление
WikiPageFlowsAdminapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Пользователи, группы, права, корзина и параметры
WikiPageFlowsTrash .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Статус операций удаления и восстановления Google
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
@enduml
`;case`wikiv_process`:return`@startuml
title "YourWiki · Как у нас"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsProcess>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAdminapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==Как у нас\\n\\n/settings · Как у нас. Управляет подсказками по документу, доступу, папке и корзине. simple/giga. Административный API меняет текст RU/EN и ссылку, подсказки пользователя читаются на целевых экранах." <<WikiPageFlowsProcess>> as WikiPageFlowsProcess
rectangle "==Административный API и ACL" <<WikiPageFlowsAdminapi>> as WikiPageFlowsAdminapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsProcess : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsProcess .[#8D8D8D,thickness=2].> WikiPageFlowsAdminapi : <color:#8D8D8D>Читает и обновляет процессные подсказки
WikiPageFlowsAdminapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Пользователи, группы, права, корзина и параметры
@enduml
`;case`wikiv_document`:return`@startuml
title "YourWiki · Оболочка документа"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsRecent>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsInformation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFullscreen>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRename>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsBlocked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsMarkup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsOffice>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPdf>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGraph>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDiagram>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPreview>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFolder>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Недавние\\n\\n/recent. Список личных открытий и поиск по нему. Действующая сессия, только ещё доступные документы. GET /api/recent, POST /api/documents/:id/visit выполняется при открытии файла." <<WikiPageFlowsRecent>> as WikiPageFlowsRecent
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Информация о файле\\n\\n/documents/:id · Информация о файле. Модальный диалог с форматом, ревизией и уровнем доступа. В нём находятся внешние изменения, оригинал, копии Office и перемещение в корзину." <<WikiPageFlowsInformation>> as WikiPageFlowsInformation
rectangle "==Полноэкранный режим\\n\\n/documents/:id · полный экран. Разворачивает редактор или предпросмотр, удерживает фокус, Escape возвращает обычный режим. Открытие боковой панели завершает полный экран." <<WikiPageFlowsFullscreen>> as WikiPageFlowsFullscreen
rectangle "==Переименование документа\\n\\n/documents/:id · переименование. Редактирование названия в шапке по write при незаблокированном восстановлении. PATCH с title и baseTitle сохраняет постоянный ID и показывает конфликт или ошибку." <<WikiPageFlowsRename>> as WikiPageFlowsRename
rectangle "==Недоступный документ\\n\\n/documents/:id · отказ. Разрешает скопировать ссылку для обращения к администратору. Вошедший пользователь без доступа или документ не найден. GET /api/documents/:id/view проверяет ACL. Содержимое недоступного файла не выдаётся." <<WikiPageFlowsBlocked>> as WikiPageFlowsBlocked
rectangle "==Markdown и текст\\n\\n/documents/:id · md, markdown, txt, text. Markdown редактор SDK: написание, предпросмотр, split и изменения; визуальный редактор для совместимого текста. Читать по read, автосохранение только по write. GET/PUT /api/documents/:id/text и POST /text/preview. Markdown использует @yourworkspace/markdown-editor с написанием, предпросмотром, split и сравнением. Визуальный Tiptap доступен совместимому тексту. Автосохранение TextEditorModel записывает baseRevision." <<WikiPageFlowsMarkup>> as WikiPageFlowsMarkup
rectangle "==Встроенный офисный редактор\\n\\n/documents/:id · офисный формат с capabilities.office. Встраивает OnlyOffice или Collabora и показывает состояние работы и конфликт. Читать по read, правка по write, офисный движок сконфигурирован. POST /office-opening, POST /api/office/:id/status. Движок обращается к Wiki через /wopi/files/:id, версия проверяется по источнику." <<WikiPageFlowsOffice>> as WikiPageFlowsOffice
rectangle "==PDF\\n\\n/documents/:id · PDF. Просмотр через PDF.js, аннотации как отдельный слой. Чтение по read, запись слоя аннотаций по write. Превью, чтение/сохранение слоя PDF и отдельное восстановление. Браузер загружает подготовленные артефакты." <<WikiPageFlowsPdf>> as WikiPageFlowsPdf
rectangle "==Canvas\\n\\n/documents/:id · Canvas. Редактор узлов и связей в браузере. Чтение по read, редактирование по write. GET/PUT /api/documents/:id/graph, сериализованный граф и baseRevision." <<WikiPageFlowsGraph>> as WikiPageFlowsGraph
rectangle "==draw.io\\n\\n/documents/:id · draw.io. Диаграмма через iframe того же origin. Чтение по read, редактирование по write, локальные assets draw.io настроены. Граф читает и сохраняет /api/documents/:id/graph. Движок iframe выдаётся локальным маршрутом /api/content/drawio/…." <<WikiPageFlowsDiagram>> as WikiPageFlowsDiagram
rectangle "==Предпросмотр без редактора\\n\\n/documents/:id · готовый, ожидающий, ошибочный или неподдерживаемый манифест. HTML iframe и представление слайдов, остальные состояния отражают манифест. Чтение по read. Преобразователь готовит артефакты. GET /view и /processing показывают состояние, документы без универсального редактора остаются в предпросмотре." <<WikiPageFlowsPreview>> as WikiPageFlowsPreview
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary
rectangle "==Страница папки\\n\\n/folders/:id. Хлебные крошки, содержимое, создание, загрузка, drag-and-drop. Действующая сессия, чтение папки, запись для создания или перемещения. GET /api/library?parent=…, Files и FileTree обновляются по SSE. Мутации проверяют ACL." <<WikiPageFlowsFolder>> as WikiPageFlowsFolder
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsInformation : <color:#8D8D8D>Открыть информацию о файле
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFullscreen : <color:#8D8D8D>Развернуть редактор или предпросмотр
WikiPageFlowsFullscreen .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Escape или выход из полного экрана
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsRename : <color:#8D8D8D>Переименовать по праву write
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Назад к документам
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть документ из дерева или поиска
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFolder : <color:#8D8D8D>Открыть папку отдельной страницей
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть файл внутри папки
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Хлебные крошки: все документы
WikiPageFlowsRecent .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть доступный документ
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsBlocked : <color:#8D8D8D>Отказ чтения
WikiPageFlowsBlocked .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Вернуться к списку документов
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsMarkup : <color:#8D8D8D>Markdown или текст
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsOffice : <color:#8D8D8D>Офисный режим при доступной конфигурации
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsPdf : <color:#8D8D8D>PDF-манифест
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsGraph : <color:#8D8D8D>Canvas-манифест
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsDiagram : <color:#8D8D8D>draw.io-манифест
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsPreview : <color:#8D8D8D>Ожидание, ошибка или подготовленный просмотр
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsSidebar : <color:#8D8D8D>Открыть боковую панель
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsRename .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>PATCH /api/documents/:id с title и baseTitle
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/library, поиск /api/documents
WikiPageFlowsFolder .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/library?parent, операции файла и папки
WikiPageFlowsRecent .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/recent
WikiPageFlowsBlocked .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /view: NOT_FOUND или ACCESS_DENIED
WikiPageFlowsPdf .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/pdf и PUT /pdf/layer
WikiPageFlowsPreview .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>Читает /view, /processing и артефакты
@enduml
`;case`wikiv_information`:return`@startuml
title "YourWiki · Информация о файле"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsInformation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSource>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRecovery>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Информация о файле\\n\\n/documents/:id · Информация о файле. Модальный диалог с форматом, ревизией и уровнем доступа. В нём находятся внешние изменения, оригинал, копии Office и перемещение в корзину." <<WikiPageFlowsInformation>> as WikiPageFlowsInformation
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi
rectangle "==Внешние изменения и оригинал\\n\\n/documents/:id · Информация о файле → внешние изменения. Статус доставки, внешние версии, конфликт и открытие оригинала. read, применить изменение — write, открыть оригинал — разрешения источника и идентичность. Provider sync/delivery API и /google-original, оригинал открывается через проверенный redirect." <<WikiPageFlowsSource>> as WikiPageFlowsSource
rectangle "==Копии восстановления Office\\n\\n/documents/:id · Информация о файле → копии Office. Показывает отклонённые или незаконченные операции записи. Участник с доступом к разрешённым копиям, скачивание требует export. GET /api/documents/:id/office-recovery. Содержимое и удаление копии повторно проверяются сервером." <<WikiPageFlowsRecovery>> as WikiPageFlowsRecovery

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsInformation : <color:#8D8D8D>Открыть информацию о файле
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsInformation .[#8D8D8D,thickness=2].> WikiPageFlowsSource : <color:#8D8D8D>Внешние изменения и оригинал
WikiPageFlowsInformation .[#8D8D8D,thickness=2].> WikiPageFlowsRecovery : <color:#8D8D8D>Копии восстановления Office
@enduml
`;case`wikiv_fullscreen`:return`@startuml
title "YourWiki · Полноэкранный режим"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsFullscreen>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Полноэкранный режим\\n\\n/documents/:id · полный экран. Разворачивает редактор или предпросмотр, удерживает фокус, Escape возвращает обычный режим. Открытие боковой панели завершает полный экран." <<WikiPageFlowsFullscreen>> as WikiPageFlowsFullscreen
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi

WikiPageFlowsFullscreen .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Escape или выход из полного экрана
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFullscreen : <color:#8D8D8D>Развернуть редактор или предпросмотр
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
@enduml
`;case`wikiv_rename`:return`@startuml
title "YourWiki · Переименование документа"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRename>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Переименование документа\\n\\n/documents/:id · переименование. Редактирование названия в шапке по write при незаблокированном восстановлении. PATCH с title и baseTitle сохраняет постоянный ID и показывает конфликт или ошибку." <<WikiPageFlowsRename>> as WikiPageFlowsRename
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsRename : <color:#8D8D8D>Переименовать по праву write
WikiPageFlowsRename .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>PATCH /api/documents/:id с title и baseTitle
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
@enduml
`;case`wikiv_blocked`:return`@startuml
title "YourWiki · Недоступный документ"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsBlocked>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Недоступный документ\\n\\n/documents/:id · отказ. Разрешает скопировать ссылку для обращения к администратору. Вошедший пользователь без доступа или документ не найден. GET /api/documents/:id/view проверяет ACL. Содержимое недоступного файла не выдаётся." <<WikiPageFlowsBlocked>> as WikiPageFlowsBlocked
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsBlocked : <color:#8D8D8D>Отказ чтения
WikiPageFlowsBlocked .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Вернуться к списку документов
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Назад к документам
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Открыть документ из дерева или поиска
WikiPageFlowsBlocked .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /view: NOT_FOUND или ACCESS_DENIED
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsLibrary .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/library, поиск /api/documents
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Каталог документов, права, processing и recent
@enduml
`;case`wikiv_markup`:return`@startuml
title "YourWiki · Markdown и текст"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHome>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsMarkup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsTextapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Главная\\n\\n/main. Локальная служебная Markdown-страница. Действующая сессия, запись по правам документа. GET /api/dashboard, привязка dashboard_local_file и тот же TextDocuments для редактирования." <<WikiPageFlowsHome>> as WikiPageFlowsHome
rectangle "==Markdown и текст\\n\\n/documents/:id · md, markdown, txt, text. Markdown редактор SDK: написание, предпросмотр, split и изменения; визуальный редактор для совместимого текста. Читать по read, автосохранение только по write. GET/PUT /api/documents/:id/text и POST /text/preview. Markdown использует @yourworkspace/markdown-editor с написанием, предпросмотром, split и сравнением. Визуальный Tiptap доступен совместимому тексту. Автосохранение TextEditorModel записывает baseRevision." <<WikiPageFlowsMarkup>> as WikiPageFlowsMarkup
rectangle "==TextDocuments и Markdown preview" <<WikiPageFlowsTextapi>> as WikiPageFlowsTextapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsMarkup : <color:#8D8D8D>Markdown или текст
WikiPageFlowsHome .[#8D8D8D,thickness=2].> WikiPageFlowsMarkup : <color:#8D8D8D>Открывает MarkdownWorkspace в режиме главной
WikiPageFlowsMarkup .[#8D8D8D,thickness=2].> WikiPageFlowsTextapi : <color:#8D8D8D>GET/PUT /text и POST /text/preview
WikiPageFlowsHome .[#8D8D8D,thickness=2].> WikiPageFlowsTextapi : <color:#8D8D8D>GET /api/dashboard и операции /text при правке
WikiPageFlowsTextapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Версии текста и журнал сохранений
WikiPageFlowsTextapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Версии текста и Markdown preview
@enduml
`;case`wikiv_office`:return`@startuml
title "YourWiki · Встроенный офисный редактор"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsOffice>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRecovery>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsOfficeExternal>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsOfficeapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRcloneProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Встроенный офисный редактор\\n\\n/documents/:id · офисный формат с capabilities.office. Встраивает OnlyOffice или Collabora и показывает состояние работы и конфликт. Читать по read, правка по write, офисный движок сконфигурирован. POST /office-opening, POST /api/office/:id/status. Движок обращается к Wiki через /wopi/files/:id, версия проверяется по источнику." <<WikiPageFlowsOffice>> as WikiPageFlowsOffice
rectangle "==Копии восстановления Office\\n\\n/documents/:id · Информация о файле → копии Office. Показывает отклонённые или незаконченные операции записи. Участник с доступом к разрешённым копиям, скачивание требует export. GET /api/documents/:id/office-recovery. Содержимое и удаление копии повторно проверяются сервером." <<WikiPageFlowsRecovery>> as WikiPageFlowsRecovery
rectangle "==OnlyOffice или Collabora" <<WikiPageFlowsOfficeExternal>> as WikiPageFlowsOfficeExternal
rectangle "==WOPI, офисные сессии и восстановление" <<WikiPageFlowsOfficeapi>> as WikiPageFlowsOfficeapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs
rectangle "==rclone backend" <<WikiPageFlowsRcloneProvider>> as WikiPageFlowsRcloneProvider

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsOffice : <color:#8D8D8D>Офисный режим при доступной конфигурации
WikiPageFlowsOffice .[#8D8D8D,thickness=2].> WikiPageFlowsRecovery : <color:#8D8D8D>Открыть копии восстановления
WikiPageFlowsOffice .[#8D8D8D,thickness=2].> WikiPageFlowsOfficeapi : <color:#8D8D8D>POST /office-opening и POST /api/office/:id/status
WikiPageFlowsRecovery .[#8D8D8D,thickness=2].> WikiPageFlowsOfficeapi : <color:#8D8D8D>Читает состояние и содержимое разрешённых копий
WikiPageFlowsOffice .[#8D8D8D,thickness=2].> WikiPageFlowsOfficeExternal : <color:#8D8D8D>Открывает iframe редактора
WikiPageFlowsOfficeExternal .[#8D8D8D,thickness=2].> WikiPageFlowsOfficeapi : <color:#8D8D8D>WOPI: чтение, блокировки и запись
WikiPageFlowsOfficeapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Сессии, журнал и recovery
WikiPageFlowsOfficeapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Исходные и восстановительные данные
WikiPageFlowsOfficeapi .[#8D8D8D,thickness=2].> WikiPageFlowsRcloneProvider : <color:#8D8D8D>Верифицирует источник при проверке конфликта
@enduml
`;case`wikiv_recovery`:return`@startuml
title "YourWiki · Копии восстановления Office"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsOffice>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsInformation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRecovery>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsOfficeapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Встроенный офисный редактор\\n\\n/documents/:id · офисный формат с capabilities.office. Встраивает OnlyOffice или Collabora и показывает состояние работы и конфликт. Читать по read, правка по write, офисный движок сконфигурирован. POST /office-opening, POST /api/office/:id/status. Движок обращается к Wiki через /wopi/files/:id, версия проверяется по источнику." <<WikiPageFlowsOffice>> as WikiPageFlowsOffice
rectangle "==Информация о файле\\n\\n/documents/:id · Информация о файле. Модальный диалог с форматом, ревизией и уровнем доступа. В нём находятся внешние изменения, оригинал, копии Office и перемещение в корзину." <<WikiPageFlowsInformation>> as WikiPageFlowsInformation
rectangle "==Копии восстановления Office\\n\\n/documents/:id · Информация о файле → копии Office. Показывает отклонённые или незаконченные операции записи. Участник с доступом к разрешённым копиям, скачивание требует export. GET /api/documents/:id/office-recovery. Содержимое и удаление копии повторно проверяются сервером." <<WikiPageFlowsRecovery>> as WikiPageFlowsRecovery
rectangle "==WOPI, офисные сессии и восстановление" <<WikiPageFlowsOfficeapi>> as WikiPageFlowsOfficeapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsOffice .[#8D8D8D,thickness=2].> WikiPageFlowsRecovery : <color:#8D8D8D>Открыть копии восстановления
WikiPageFlowsInformation .[#8D8D8D,thickness=2].> WikiPageFlowsRecovery : <color:#8D8D8D>Копии восстановления Office
WikiPageFlowsRecovery .[#8D8D8D,thickness=2].> WikiPageFlowsOfficeapi : <color:#8D8D8D>Читает состояние и содержимое разрешённых копий
WikiPageFlowsOffice .[#8D8D8D,thickness=2].> WikiPageFlowsOfficeapi : <color:#8D8D8D>POST /office-opening и POST /api/office/:id/status
WikiPageFlowsOfficeapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Сессии, журнал и recovery
WikiPageFlowsOfficeapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Исходные и восстановительные данные
@enduml
`;case`wikiv_pdf`:return`@startuml
title "YourWiki · PDF"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPdf>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==PDF\\n\\n/documents/:id · PDF. Просмотр через PDF.js, аннотации как отдельный слой. Чтение по read, запись слоя аннотаций по write. Превью, чтение/сохранение слоя PDF и отдельное восстановление. Браузер загружает подготовленные артефакты." <<WikiPageFlowsPdf>> as WikiPageFlowsPdf
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsPdf : <color:#8D8D8D>PDF-манифест
WikiPageFlowsPdf .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/pdf и PUT /pdf/layer
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Каталог документов, права, processing и recent
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Разрешённый контент и артефакты
@enduml
`;case`wikiv_graph`:return`@startuml
title "YourWiki · Canvas"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGraph>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Canvas\\n\\n/documents/:id · Canvas. Редактор узлов и связей в браузере. Чтение по read, редактирование по write. GET/PUT /api/documents/:id/graph, сериализованный граф и baseRevision." <<WikiPageFlowsGraph>> as WikiPageFlowsGraph
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsGraph : <color:#8D8D8D>Canvas-манифест
WikiPageFlowsGraph .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>GET/PUT /graph с baseRevision
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Графы, вложения и данные PDF
@enduml
`;case`wikiv_diagram`:return`@startuml
title "YourWiki · draw.io"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDiagram>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==draw.io\\n\\n/documents/:id · draw.io. Диаграмма через iframe того же origin. Чтение по read, редактирование по write, локальные assets draw.io настроены. Граф читает и сохраняет /api/documents/:id/graph. Движок iframe выдаётся локальным маршрутом /api/content/drawio/…." <<WikiPageFlowsDiagram>> as WikiPageFlowsDiagram
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsDiagram : <color:#8D8D8D>draw.io-манифест
WikiPageFlowsDiagram .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Локальный iframe и GET/PUT /graph
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Графы, вложения и данные PDF
@enduml
`;case`wikiv_preview`:return`@startuml
title "YourWiki · Предпросмотр без редактора"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPreview>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsFileapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsConverter>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Предпросмотр без редактора\\n\\n/documents/:id · готовый, ожидающий, ошибочный или неподдерживаемый манифест. HTML iframe и представление слайдов, остальные состояния отражают манифест. Чтение по read. Преобразователь готовит артефакты. GET /view и /processing показывают состояние, документы без универсального редактора остаются в предпросмотре." <<WikiPageFlowsPreview>> as WikiPageFlowsPreview
rectangle "==Документы, дерево, загрузка и ACL" <<WikiPageFlowsFileapi>> as WikiPageFlowsFileapi
rectangle "==Очередь и подготовка предпросмотра" <<WikiPageFlowsConverter>> as WikiPageFlowsConverter
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsPreview : <color:#8D8D8D>Ожидание, ошибка или подготовленный просмотр
WikiPageFlowsPreview .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>Читает /view, /processing и артефакты
WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsFileapi : <color:#8D8D8D>GET /api/documents/:id/view, GET /processing и POST /visit
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsConverter : <color:#8D8D8D>Ревизия и задание подготовки предпросмотра
WikiPageFlowsFileapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Разрешённый контент и артефакты
WikiPageFlowsConverter .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Читает разрешённый источник и сохраняет артефакты
@enduml
`;case`wikiv_sidebar`:return`@startuml
title "YourWiki · Боковая панель файла"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRecovery>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDiscussion>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsContributors>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAttachments>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAiSummary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==Версии и восстановление\\n\\n/documents/:id · Версии. Показывает ревизии, их предпросмотры, архив и операции восстановления. Видимость по политике истории и read, выгрузка по export, восстановление по write и правилам версии. История читает список и файлы через отдельные API. Восстановление освобождает редактор и ждёт receipt." <<WikiPageFlowsHistory>> as WikiPageFlowsHistory
rectangle "==Копии восстановления Office\\n\\n/documents/:id · Информация о файле → копии Office. Показывает отклонённые или незаконченные операции записи. Участник с доступом к разрешённым копиям, скачивание требует export. GET /api/documents/:id/office-recovery. Содержимое и удаление копии повторно проверяются сервером." <<WikiPageFlowsRecovery>> as WikiPageFlowsRecovery
rectangle "==Комментарии и предложения\\n\\n/documents/:id · Комментарии. Читает обсуждения, сохраняет комментарии и предложения. Read для просмотра и нового комментария, редактирование собственного открытого обсуждения, write для модерации. GET/POST /reviews, отдельные действия редактирования, статуса и принятия. Принятие поддерживаемой правки проверяет anchor и ревизию." <<WikiPageFlowsDiscussion>> as WikiPageFlowsDiscussion
rectangle "==Участники документа\\n\\n/documents/:id · Участники. Показывает участников и их профиль в боковой панели. Read для просмотра доступных метаданных. Список формируется по версиям файла и аннотациям, отдельный endpoint выдаёт разрешённый аватар." <<WikiPageFlowsContributors>> as WikiPageFlowsContributors
rectangle "==Вложения\\n\\n/documents/:id · Вложения. Загружает, показывает и скачивает вложения. Read для списка, write для добавления и удаления по правилам, export для файла. GET/POST /attachments, удаление и скачивание /content. Метаданные хранятся в SQLite, байты — в BlobStore." <<WikiPageFlowsAttachments>> as WikiPageFlowsAttachments
rectangle "==Сводка AI\\n\\n/documents/:id · AI Summary. Создаёт сводку из доступного текста текущего файла. Read и доступный настроенный AI-провайдер. GET /summary/providers и POST /summary. Сервер извлекает разрешённый текст и передаёт настроенному провайдеру." <<WikiPageFlowsAiSummary>> as WikiPageFlowsAiSummary
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsSidebar : <color:#8D8D8D>Открыть боковую панель
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsHistory : <color:#8D8D8D>Открыть версии при включённой истории
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsDiscussion : <color:#8D8D8D>Открыть обсуждения
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsContributors : <color:#8D8D8D>Показать участников
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsAttachments : <color:#8D8D8D>Открыть вложения
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsAiSummary : <color:#8D8D8D>Показать сводку при доступности провайдера
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Обсуждения, участники, вложения и AI
WikiPageFlowsDiscussion .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Открыть обсуждения через API Wiki
WikiPageFlowsContributors .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Показать участников через API Wiki
WikiPageFlowsAttachments .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Открыть вложения через API Wiki
WikiPageFlowsAiSummary .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Показать сводку при доступности провайдера через API Wiki
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Графы, вложения и данные PDF
@enduml
`;case`wikiv_history`:return`@startuml
title "YourWiki · Версии и восстановление"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryPreview>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryRestore>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryImport>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==Версии и восстановление\\n\\n/documents/:id · Версии. Показывает ревизии, их предпросмотры, архив и операции восстановления. Видимость по политике истории и read, выгрузка по export, восстановление по write и правилам версии. История читает список и файлы через отдельные API. Восстановление освобождает редактор и ждёт receipt." <<WikiPageFlowsHistory>> as WikiPageFlowsHistory
rectangle "==Предпросмотр исторической версии\\n\\n/documents/:id · Версии → Предпросмотр. Открывает предпросмотр выбранной версии в диалоге. Read при доступной записи истории и поддерживаемом предпросмотре. Маршруты /history/:entryId/previews ставят подготовку и выдают разрешённые артефакты HTML, PDF или слайдов." <<WikiPageFlowsHistoryPreview>> as WikiPageFlowsHistoryPreview
rectangle "==Восстановление версии\\n\\n/documents/:id · Версии → Восстановить. Сравнивает версии, подтверждает восстановление и перечитывает результат. Write и доступная для восстановления версия. RestoreEditorGate освобождает редактор, сервер проверяет базовые версии, сохраняет новую ревизию и возвращает receipt." <<WikiPageFlowsHistoryRestore>> as WikiPageFlowsHistoryRestore
rectangle "==Импорт истории\\n\\n/documents/:id · Версии → Импорт. Проверяет и импортирует версии в историю. simple/giga и write для данного документа. Маршруты истории принимают архив, проверяют состав и публикуют импортированные версии. Активный документ можно восстановить отдельным действием." <<WikiPageFlowsHistoryImport>> as WikiPageFlowsHistoryImport
rectangle "==История, подготовка и восстановление версий" <<WikiPageFlowsHistoryapi>> as WikiPageFlowsHistoryapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsSidebar : <color:#8D8D8D>Открыть боковую панель
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsHistory : <color:#8D8D8D>Открыть версии при включённой истории
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryPreview : <color:#8D8D8D>Открыть предпросмотр
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryRestore : <color:#8D8D8D>Восстановить версию
WikiPageFlowsHistoryRestore .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Перечитывает документ после подтверждённой ревизии
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryImport : <color:#8D8D8D>Импортировать архив версий
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Метаданные, оригинал, предпросмотр, архив, восстановление
WikiPageFlowsHistoryPreview .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Открыть предпросмотр через API истории
WikiPageFlowsHistoryRestore .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Восстановить версию через API истории
WikiPageFlowsHistoryImport .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Импортировать архив версий через API истории
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Версии, политика и задания восстановления
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Версии и артефакты
@enduml
`;case`wikiv_source`:return`@startuml
title "YourWiki · Внешние изменения и оригинал"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSource>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRcloneProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==Внешние изменения и оригинал\\n\\n/documents/:id · Информация о файле → внешние изменения. Статус доставки, внешние версии, конфликт и открытие оригинала. read, применить изменение — write, открыть оригинал — разрешения источника и идентичность. Provider sync/delivery API и /google-original, оригинал открывается через проверенный redirect." <<WikiPageFlowsSource>> as WikiPageFlowsSource
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider
rectangle "==rclone backend" <<WikiPageFlowsRcloneProvider>> as WikiPageFlowsRcloneProvider
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsDocument .[#8D8D8D,thickness=2].> WikiPageFlowsSidebar : <color:#8D8D8D>Открыть боковую панель
WikiPageFlowsSource .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Статус доставки, снимок и доступ к оригиналу
WikiPageFlowsSource .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Открывает оригинал, если сервер разрешил redirect
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsRcloneProvider : <color:#8D8D8D>Каталог и файловые операции при rclone backend
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
@enduml
`;case`wikiv_driveCallback`:return`@startuml
title "YourWiki · Возврат OAuth хранилища"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveCallback>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSettings>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Google Drive\\n\\n/settings · Google Drive. Подключение хранилища, проверка, операции, импорт и права Google. Обычная категория giga при features.googleConnect, дочерние панели зависят от своих feature flags. OAuth connection, discovery/import/lifecycle и диагностика через /api/admin/google/…, конфигурация и очередь в SQLite." <<WikiPageFlowsDrive>> as WikiPageFlowsDrive
rectangle "==Возврат OAuth хранилища\\n\\n/api/admin/google/oauth/callback. Служебная HTML-страница состояния OAuth хранилища. Результат рассчитан на начатую администратором привязку, API проверяет сессию, state и CSRF. Локальный JS завершает /api/admin/google/connect/complete и проверяет /result. Страница ведёт назад в настройки." <<WikiPageFlowsDriveCallback>> as WikiPageFlowsDriveCallback
rectangle "==Оболочка настроек Wiki\\n\\n/settings. Доступные категории в рамках одного URL. Только simple/giga. Для member показывается отказ. GET /api/account определяет роль и features. Вкладки меняют состояние React." <<WikiPageFlowsSettings>> as WikiPageFlowsSettings
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveCallback : <color:#8D8D8D>Начинает OAuth и показывает экран результата по возвращении
WikiPageFlowsDriveCallback .[#8D8D8D,thickness=2].> WikiPageFlowsSettings : <color:#8D8D8D>Ссылка назад в настройки
WikiPageFlowsSettings .[#8D8D8D,thickness=2].> WikiPageFlowsDrive : <color:#8D8D8D>Выбирает категорию, если доступна
WikiPageFlowsDriveCallback .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>POST /connect/complete и /connect/result
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Настраивает и проверяет Google Drive
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
WikiPageFlowsGoogleProvider .[#8D8D8D,thickness=2].> WikiPageFlowsDriveCallback : <color:#8D8D8D>OAuth redirect для хранилища
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
@enduml
`;case`wikiv_identityCallback`:return`@startuml
title "YourWiki · Возврат личной привязки Google"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsIdentityCallback>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSource>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Возврат личной привязки Google\\n\\n/api/google/identity/callback. Служебная HTML-страница результата личной связи Google. Только при зарегистрированном Google Identity, завершение требует активной сессии и state. Локальный JS завершает /api/google/identity/complete, результат читается через /result. Google отдельно проверяет права пользователя на оригинал." <<WikiPageFlowsIdentityCallback>> as WikiPageFlowsIdentityCallback
rectangle "==Аккаунт\\n\\n/account. Профиль, предпочтения, подсказки и управление сеансами. Любая действующая сессия. PUT /api/account/preferences и GET/DELETE /api/account/sessions, подсказки локальны браузеру." <<WikiPageFlowsAccount>> as WikiPageFlowsAccount
rectangle "==Внешние изменения и оригинал\\n\\n/documents/:id · Информация о файле → внешние изменения. Статус доставки, внешние версии, конфликт и открытие оригинала. read, применить изменение — write, открыть оригинал — разрешения источника и идентичность. Provider sync/delivery API и /google-original, оригинал открывается через проверенный redirect." <<WikiPageFlowsSource>> as WikiPageFlowsSource
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsIdentityCallback .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>POST /identity/complete и /identity/result
WikiPageFlowsSource .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Статус доставки, снимок и доступ к оригиналу
WikiPageFlowsSource .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Открывает оригинал, если сервер разрешил redirect
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
WikiPageFlowsGoogleProvider .[#8D8D8D,thickness=2].> WikiPageFlowsIdentityCallback : <color:#8D8D8D>OAuth redirect личной привязки
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
@enduml
`;case`wikiv_terms`:return`@startuml
title "YourWiki · Условия использования"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsLegal>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsTerms>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPrivacy>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Отдельное включение сайта nginx" <<WikiPageFlowsLegal>> as WikiPageFlowsLegal
rectangle "==Условия использования\\n\\n/terms · опциональный nginx. Описывает условия использования установки YourWiki. Публичная статическая страница при включённом конфиге. Nginx отдаёт HTML из отдельного каталога. API и вход не требуются." <<WikiPageFlowsTerms>> as WikiPageFlowsTerms
rectangle "==Политика конфиденциальности\\n\\n/privacy · опциональный nginx. Описание обработки данных. Публичная статическая страница при включённом конфиге. Nginx отдаёт HTML из отдельного каталога. API и вход не требуются." <<WikiPageFlowsPrivacy>> as WikiPageFlowsPrivacy
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary

WikiPageFlowsLegal .[#8D8D8D,thickness=2].> WikiPageFlowsTerms : <color:#8D8D8D>Отдаёт HTML по /terms
WikiPageFlowsTerms .[#8D8D8D,thickness=2].> WikiPageFlowsPrivacy : <color:#8D8D8D>Перейти к политике конфиденциальности
WikiPageFlowsLegal .[#8D8D8D,thickness=2].> WikiPageFlowsPrivacy : <color:#8D8D8D>Отдаёт HTML по /privacy
WikiPageFlowsPrivacy .[#8D8D8D,thickness=2].> WikiPageFlowsTerms : <color:#8D8D8D>Перейти к условиям использования
WikiPageFlowsTerms .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Ссылка YourWiki на корень
WikiPageFlowsPrivacy .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Ссылка YourWiki на корень
@enduml
`;case`wikiv_privacy`:return`@startuml
title "YourWiki · Политика конфиденциальности"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsLegal>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPrivacy>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsTerms>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLibrary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Отдельное включение сайта nginx" <<WikiPageFlowsLegal>> as WikiPageFlowsLegal
rectangle "==Политика конфиденциальности\\n\\n/privacy · опциональный nginx. Описание обработки данных. Публичная статическая страница при включённом конфиге. Nginx отдаёт HTML из отдельного каталога. API и вход не требуются." <<WikiPageFlowsPrivacy>> as WikiPageFlowsPrivacy
rectangle "==Условия использования\\n\\n/terms · опциональный nginx. Описывает условия использования установки YourWiki. Публичная статическая страница при включённом конфиге. Nginx отдаёт HTML из отдельного каталога. API и вход не требуются." <<WikiPageFlowsTerms>> as WikiPageFlowsTerms
rectangle "==Документы и поиск\\n\\n/. Корневое дерево и поиск по названию. Действующая сессия, видимость и создание по ACL. GET /api/library и /api/documents?q=…, результаты из SQLite. ChangeFeed побуждает перечитать индекс." <<WikiPageFlowsLibrary>> as WikiPageFlowsLibrary

WikiPageFlowsLegal .[#8D8D8D,thickness=2].> WikiPageFlowsPrivacy : <color:#8D8D8D>Отдаёт HTML по /privacy
WikiPageFlowsPrivacy .[#8D8D8D,thickness=2].> WikiPageFlowsTerms : <color:#8D8D8D>Перейти к условиям использования
WikiPageFlowsLegal .[#8D8D8D,thickness=2].> WikiPageFlowsTerms : <color:#8D8D8D>Отдаёт HTML по /terms
WikiPageFlowsTerms .[#8D8D8D,thickness=2].> WikiPageFlowsPrivacy : <color:#8D8D8D>Перейти к политике конфиденциальности
WikiPageFlowsPrivacy .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Ссылка YourWiki на корень
WikiPageFlowsTerms .[#8D8D8D,thickness=2].> WikiPageFlowsLibrary : <color:#8D8D8D>Ссылка YourWiki на корень
@enduml
`;case`wikiv_setup`:return`@startuml
title "YourWiki · Отдельный интерфейс установки"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSetup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsInstaller>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Отдельный интерфейс установки\\n\\n/ · процесс setup. Создаёт, переносит или восстанавливает рабочее пространство. Оператор с токеном установки в отдельном процессе. POST /setup, /migrate или /restore с X-Setup-Token, пишет рабочее пространство при валидном состоянии." <<WikiPageFlowsSetup>> as WikiPageFlowsSetup
rectangle "==Создание, перенос и восстановление workspace" <<WikiPageFlowsInstaller>> as WikiPageFlowsInstaller

WikiPageFlowsSetup .[#8D8D8D,thickness=2].> WikiPageFlowsInstaller : <color:#8D8D8D>POST /setup, /migrate или /restore
@enduml
`;case`wikiv_preferences`:return`@startuml
title "YourWiki · Личные настройки и подсказки"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsPreferences>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccountapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsLocal>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Аккаунт\\n\\n/account. Профиль, предпочтения, подсказки и управление сеансами. Любая действующая сессия. PUT /api/account/preferences и GET/DELETE /api/account/sessions, подсказки локальны браузеру." <<WikiPageFlowsAccount>> as WikiPageFlowsAccount
rectangle "==Личные настройки и подсказки\\n\\n/account · Настройки интерфейса. Язык, тема, анимация, фото и подсказки. Вошедший пользователь меняет свой профиль. PUT /api/account/preferences с ревизией. Подсказки хранятся отдельно в localStorage, черновик фото можно отменить." <<WikiPageFlowsPreferences>> as WikiPageFlowsPreferences
rectangle "==Сессии, предпочтения, профиль" <<WikiPageFlowsAccountapi>> as WikiPageFlowsAccountapi
rectangle "==Локальные настройки браузера" <<WikiPageFlowsLocal>> as WikiPageFlowsLocal
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsPreferences : <color:#8D8D8D>Изменить вид и профиль
WikiPageFlowsPreferences .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>PUT /api/account/preferences с rev
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>Читает /api/account, обновляет preferences и sessions
WikiPageFlowsPreferences .[#8D8D8D,thickness=2].> WikiPageFlowsLocal : <color:#8D8D8D>Сохранить видимость подсказок в браузере
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsLocal : <color:#8D8D8D>Включает и сбрасывает подсказки
WikiPageFlowsAccountapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Настройки, состояние сессий и роль
@enduml
`;case`wikiv_sessions`:return`@startuml
title "YourWiki · Сеансы YourWiki"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsSso>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAccountapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Аккаунт\\n\\n/account. Профиль, предпочтения, подсказки и управление сеансами. Любая действующая сессия. PUT /api/account/preferences и GET/DELETE /api/account/sessions, подсказки локальны браузеру." <<WikiPageFlowsAccount>> as WikiPageFlowsAccount
rectangle "==Сеансы YourWiki\\n\\n/account · Сеансы. Показывает устройства и позволяет завершить один или все сеансы Wiki. Вошедший пользователь управляет только собственными сеансами. GET и DELETE /api/account/sessions и DELETE /api/account/sessions/:id. Отзыв текущего сеанса переводит пользователя к входу." <<WikiPageFlowsSessions>> as WikiPageFlowsSessions
rectangle "==Вход через YourSpace или OIDC\\n\\nЛюбой из маршрутов SPA без действующей сессии. Открывает форму входа, показывает результат отмены или ошибки. Посетитель, настроен YourSpace или отдельный OIDC-провайдер, в том числе integrated. Пароль, MFA и приглашения обслуживает провайдер. GET /api/account и /api/auth/options. OIDC start/callback возвращают в исходное разрешённое место." <<WikiPageFlowsSso>> as WikiPageFlowsSso
rectangle "==Сессии, предпочтения, профиль" <<WikiPageFlowsAccountapi>> as WikiPageFlowsAccountapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsSessions : <color:#8D8D8D>Открыть сеансы
WikiPageFlowsSessions .[#8D8D8D,thickness=2].> WikiPageFlowsSso : <color:#8D8D8D>Возвращается ко входу после отзыва текущей сессии
WikiPageFlowsSessions .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>Читает и отзывает собственные сеансы
WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsAccountapi : <color:#8D8D8D>Читает /api/account, обновляет preferences и sessions
WikiPageFlowsAccountapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Настройки, состояние сессий и роль
@enduml
`;case`wikiv_identity`:return`@startuml
title "YourWiki · Личная связь Google"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsIdentity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsIdentityCallback>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Аккаунт\\n\\n/account. Профиль, предпочтения, подсказки и управление сеансами. Любая действующая сессия. PUT /api/account/preferences и GET/DELETE /api/account/sessions, подсказки локальны браузеру." <<WikiPageFlowsAccount>> as WikiPageFlowsAccount
rectangle "==Личная связь Google\\n\\n/account · Google Identity. Привязывает Google-аккаунт для доступа к оригиналу. Только при features.googleIdentity и локальном сеансе без account.yourspace. GET /api/google/identity, POST /start или /disconnect. Сеанс YourSpace вместо этой панели получает ссылку на внешний профиль." <<WikiPageFlowsIdentity>> as WikiPageFlowsIdentity
rectangle "==Возврат личной привязки Google\\n\\n/api/google/identity/callback. Служебная HTML-страница результата личной связи Google. Только при зарегистрированном Google Identity, завершение требует активной сессии и state. Локальный JS завершает /api/google/identity/complete, результат читается через /result. Google отдельно проверяет права пользователя на оригинал." <<WikiPageFlowsIdentityCallback>> as WikiPageFlowsIdentityCallback
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsAccount .[#8D8D8D,thickness=2].> WikiPageFlowsIdentity : <color:#8D8D8D>Открыть личную интеграцию по условиям
WikiPageFlowsIdentity .[#8D8D8D,thickness=2].> WikiPageFlowsIdentityCallback : <color:#8D8D8D>Браузер возвращается после Google OAuth
WikiPageFlowsIdentity .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Читает личную привязку, начинает или отключает её
WikiPageFlowsIdentityCallback .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>POST /identity/complete и /identity/result
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
WikiPageFlowsGoogleProvider .[#8D8D8D,thickness=2].> WikiPageFlowsIdentityCallback : <color:#8D8D8D>OAuth redirect личной привязки
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
@enduml
`;case`wikiv_driveFiles`:return`@startuml
title "YourWiki · Просмотр и импорт файлов Google"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveFiles>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsRcloneProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Google Drive\\n\\n/settings · Google Drive. Подключение хранилища, проверка, операции, импорт и права Google. Обычная категория giga при features.googleConnect, дочерние панели зависят от своих feature flags. OAuth connection, discovery/import/lifecycle и диагностика через /api/admin/google/…, конфигурация и очередь в SQLite." <<WikiPageFlowsDrive>> as WikiPageFlowsDrive
rectangle "==Просмотр и импорт файлов Google\\n\\n/settings · Google Drive → Файлы Google. Запускает поиск, открывает папки и выбирает файл для импорта. Доступная категория Google, discovery и импорт включаются отдельными feature flags. Маршруты Google discovery и imports ставят задания и читают состояние. Идентификаторы подключения, источника и назначения проверяются сервером." <<WikiPageFlowsDriveFiles>> as WikiPageFlowsDriveFiles
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider
rectangle "==rclone backend" <<WikiPageFlowsRcloneProvider>> as WikiPageFlowsRcloneProvider

WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveFiles : <color:#8D8D8D>Открывает вложенную панель при наличии возможности
WikiPageFlowsDriveFiles .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Просмотр источника и импорт
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Настраивает и проверяет Google Drive
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsRcloneProvider : <color:#8D8D8D>Каталог и файловые операции при rclone backend
@enduml
`;case`wikiv_driveOperations`:return`@startuml
title "YourWiki · Операции с файлами Google"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveOperations>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Google Drive\\n\\n/settings · Google Drive. Подключение хранилища, проверка, операции, импорт и права Google. Обычная категория giga при features.googleConnect, дочерние панели зависят от своих feature flags. OAuth connection, discovery/import/lifecycle и диагностика через /api/admin/google/…, конфигурация и очередь в SQLite." <<WikiPageFlowsDrive>> as WikiPageFlowsDrive
rectangle "==Операции с файлами Google\\n\\n/settings · Google Drive → Создание и перемещение. Выполняет доступные операции создания, перемещения и переименования. Доступная категория Google и включённый googleLifecycle. POST /api/admin/google/operations, проверка и перечитывание существующей операции по ID. При неопределённом ответе используется прежний requestId." <<WikiPageFlowsDriveOperations>> as WikiPageFlowsDriveOperations
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider

WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveOperations : <color:#8D8D8D>Открывает вложенную панель при наличии возможности
WikiPageFlowsDriveOperations .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Создание, перемещение и переименование
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Настраивает и проверяет Google Drive
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
@enduml
`;case`wikiv_driveAccess`:return`@startuml
title "YourWiki · Права и корзина Google"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsTrash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveAccess>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDriveapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsGoogleProvider>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Google Drive\\n\\n/settings · Google Drive. Подключение хранилища, проверка, операции, импорт и права Google. Обычная категория giga при features.googleConnect, дочерние панели зависят от своих feature flags. OAuth connection, discovery/import/lifecycle и диагностика через /api/admin/google/…, конфигурация и очередь в SQLite." <<WikiPageFlowsDrive>> as WikiPageFlowsDrive
rectangle "==Корзина\\n\\n/settings · Корзина. Просмотр, восстановление и окончательное удаление, статус фоновой очистки. simple/giga для просмотра, восстановление и окончательное удаление — giga. Административный API корзины и подтверждение опасных действий. Для Google-операций доступны отдельные статусы." <<WikiPageFlowsTrash>> as WikiPageFlowsTrash
rectangle "==Права и корзина Google\\n\\n/settings · Google Drive → Права и корзина. Показывает доставку прав и удалённые Google-объекты. Права: googleIdentity и giga. Корзина: googleTrash, восстановление дополнительно требует giga. GoogleSharingPanel и GoogleTrashPanel читают состояние у Wiki, а внешние действия проходят через сервер." <<WikiPageFlowsDriveAccess>> as WikiPageFlowsDriveAccess
rectangle "==OAuth, файловые провайдеры, импорт и доставка" <<WikiPageFlowsDriveapi>> as WikiPageFlowsDriveapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==Google Identity и Drive" <<WikiPageFlowsGoogleProvider>> as WikiPageFlowsGoogleProvider

WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveAccess : <color:#8D8D8D>Открывает вложенную панель при наличии возможности
WikiPageFlowsDriveAccess .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Права и корзина Google
WikiPageFlowsDrive .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Настраивает и проверяет Google Drive
WikiPageFlowsTrash .[#8D8D8D,thickness=2].> WikiPageFlowsDriveapi : <color:#8D8D8D>Статус операций удаления и восстановления Google
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Подключения, привязки источников, очереди и статусы
WikiPageFlowsDriveapi .[#8D8D8D,thickness=2].> WikiPageFlowsGoogleProvider : <color:#8D8D8D>Аутентификация и операции Google там, где включены
@enduml
`;case`wikiv_discussion`:return`@startuml
title "YourWiki · Комментарии и предложения"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDiscussion>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==Комментарии и предложения\\n\\n/documents/:id · Комментарии. Читает обсуждения, сохраняет комментарии и предложения. Read для просмотра и нового комментария, редактирование собственного открытого обсуждения, write для модерации. GET/POST /reviews, отдельные действия редактирования, статуса и принятия. Принятие поддерживаемой правки проверяет anchor и ревизию." <<WikiPageFlowsDiscussion>> as WikiPageFlowsDiscussion
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsDiscussion : <color:#8D8D8D>Открыть обсуждения
WikiPageFlowsDiscussion .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Открыть обсуждения через API Wiki
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Обсуждения, участники, вложения и AI
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
@enduml
`;case`wikiv_contributors`:return`@startuml
title "YourWiki · Участники документа"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsContributors>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==Участники документа\\n\\n/documents/:id · Участники. Показывает участников и их профиль в боковой панели. Read для просмотра доступных метаданных. Список формируется по версиям файла и аннотациям, отдельный endpoint выдаёт разрешённый аватар." <<WikiPageFlowsContributors>> as WikiPageFlowsContributors
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsContributors : <color:#8D8D8D>Показать участников
WikiPageFlowsContributors .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Показать участников через API Wiki
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Обсуждения, участники, вложения и AI
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
@enduml
`;case`wikiv_attachments`:return`@startuml
title "YourWiki · Вложения"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAttachments>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==Вложения\\n\\n/documents/:id · Вложения. Загружает, показывает и скачивает вложения. Read для списка, write для добавления и удаления по правилам, export для файла. GET/POST /attachments, удаление и скачивание /content. Метаданные хранятся в SQLite, байты — в BlobStore." <<WikiPageFlowsAttachments>> as WikiPageFlowsAttachments
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsAttachments : <color:#8D8D8D>Открыть вложения
WikiPageFlowsAttachments .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Открыть вложения через API Wiki
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Обсуждения, участники, вложения и AI
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Графы, вложения и данные PDF
@enduml
`;case`wikiv_aiSummary`:return`@startuml
title "YourWiki · Сводка AI"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsSidebar>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsAiSummary>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsParity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsConfiguredAi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Боковая панель файла\\n\\n/documents/:id · боковая панель. Обсуждения, участники, вложения, восстановление изменений Markdown, AI и история по флагам. Чтение по read. Мутации и экспорт зависят от конкретного действия. API content parity проверяет ACL, AI и история показываются при наличии возможностей." <<WikiPageFlowsSidebar>> as WikiPageFlowsSidebar
rectangle "==Сводка AI\\n\\n/documents/:id · AI Summary. Создаёт сводку из доступного текста текущего файла. Read и доступный настроенный AI-провайдер. GET /summary/providers и POST /summary. Сервер извлекает разрешённый текст и передаёт настроенному провайдеру." <<WikiPageFlowsAiSummary>> as WikiPageFlowsAiSummary
rectangle "==Графы, PDF, обсуждения, вложения и AI" <<WikiPageFlowsParity>> as WikiPageFlowsParity
rectangle "==Настроенный AI-провайдер" <<WikiPageFlowsConfiguredAi>> as WikiPageFlowsConfiguredAi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsAiSummary : <color:#8D8D8D>Показать сводку при доступности провайдера
WikiPageFlowsAiSummary .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Показать сводку при доступности провайдера через API Wiki
WikiPageFlowsSidebar .[#8D8D8D,thickness=2].> WikiPageFlowsParity : <color:#8D8D8D>Обсуждения, участники, вложения и AI
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsConfiguredAi : <color:#8D8D8D>Отправляет разрешённый извлечённый текст на сводку
WikiPageFlowsParity .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обсуждения, описание вложений, слои PDF и ревизии
@enduml
`;case`wikiv_historyPreview`:return`@startuml
title "YourWiki · Предпросмотр исторической версии"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsHistory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryPreview>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsConverter>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Версии и восстановление\\n\\n/documents/:id · Версии. Показывает ревизии, их предпросмотры, архив и операции восстановления. Видимость по политике истории и read, выгрузка по export, восстановление по write и правилам версии. История читает список и файлы через отдельные API. Восстановление освобождает редактор и ждёт receipt." <<WikiPageFlowsHistory>> as WikiPageFlowsHistory
rectangle "==Предпросмотр исторической версии\\n\\n/documents/:id · Версии → Предпросмотр. Открывает предпросмотр выбранной версии в диалоге. Read при доступной записи истории и поддерживаемом предпросмотре. Маршруты /history/:entryId/previews ставят подготовку и выдают разрешённые артефакты HTML, PDF или слайдов." <<WikiPageFlowsHistoryPreview>> as WikiPageFlowsHistoryPreview
rectangle "==История, подготовка и восстановление версий" <<WikiPageFlowsHistoryapi>> as WikiPageFlowsHistoryapi
rectangle "==Очередь и подготовка предпросмотра" <<WikiPageFlowsConverter>> as WikiPageFlowsConverter
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase

WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryPreview : <color:#8D8D8D>Открыть предпросмотр
WikiPageFlowsHistoryPreview .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Открыть предпросмотр через API истории
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Метаданные, оригинал, предпросмотр, архив, восстановление
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsConverter : <color:#8D8D8D>Готовит предпросмотр выбранной исторической версии
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Версии и артефакты
WikiPageFlowsConverter .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Читает разрешённый источник и сохраняет артефакты
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Версии, политика и задания восстановления
WikiPageFlowsConverter .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Обновляет состояние задания и публикует манифест
@enduml
`;case`wikiv_historyRestore`:return`@startuml
title "YourWiki · Восстановление версии"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsHistory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryRestore>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Версии и восстановление\\n\\n/documents/:id · Версии. Показывает ревизии, их предпросмотры, архив и операции восстановления. Видимость по политике истории и read, выгрузка по export, восстановление по write и правилам версии. История читает список и файлы через отдельные API. Восстановление освобождает редактор и ждёт receipt." <<WikiPageFlowsHistory>> as WikiPageFlowsHistory
rectangle "==Восстановление версии\\n\\n/documents/:id · Версии → Восстановить. Сравнивает версии, подтверждает восстановление и перечитывает результат. Write и доступная для восстановления версия. RestoreEditorGate освобождает редактор, сервер проверяет базовые версии, сохраняет новую ревизию и возвращает receipt." <<WikiPageFlowsHistoryRestore>> as WikiPageFlowsHistoryRestore
rectangle "==Оболочка документа\\n\\n/documents/:id. Выбирает редактор по формату, манифесту и capabilities. Действующая сессия и ACL чтения. GET /api/documents/:id/view, при необходимости /processing. Недоступный файл имеет свой экран отказа." <<WikiPageFlowsDocument>> as WikiPageFlowsDocument
rectangle "==История, подготовка и восстановление версий" <<WikiPageFlowsHistoryapi>> as WikiPageFlowsHistoryapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryRestore : <color:#8D8D8D>Восстановить версию
WikiPageFlowsHistoryRestore .[#8D8D8D,thickness=2].> WikiPageFlowsDocument : <color:#8D8D8D>Перечитывает документ после подтверждённой ревизии
WikiPageFlowsHistoryRestore .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Восстановить версию через API истории
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Метаданные, оригинал, предпросмотр, архив, восстановление
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Версии, политика и задания восстановления
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Версии и артефакты
@enduml
`;case`wikiv_historyImport`:return`@startuml
title "YourWiki · Импорт истории"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<WikiPageFlowsHistory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryImport>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsHistoryapi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiDatabase>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<WikiPageFlowsWikiBlobs>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Версии и восстановление\\n\\n/documents/:id · Версии. Показывает ревизии, их предпросмотры, архив и операции восстановления. Видимость по политике истории и read, выгрузка по export, восстановление по write и правилам версии. История читает список и файлы через отдельные API. Восстановление освобождает редактор и ждёт receipt." <<WikiPageFlowsHistory>> as WikiPageFlowsHistory
rectangle "==Импорт истории\\n\\n/documents/:id · Версии → Импорт. Проверяет и импортирует версии в историю. simple/giga и write для данного документа. Маршруты истории принимают архив, проверяют состав и публикуют импортированные версии. Активный документ можно восстановить отдельным действием." <<WikiPageFlowsHistoryImport>> as WikiPageFlowsHistoryImport
rectangle "==История, подготовка и восстановление версий" <<WikiPageFlowsHistoryapi>> as WikiPageFlowsHistoryapi
rectangle "==SQLite метаданных, ACL и заданий" <<WikiPageFlowsWikiDatabase>> as WikiPageFlowsWikiDatabase
rectangle "==BlobStore оригиналов и артефактов" <<WikiPageFlowsWikiBlobs>> as WikiPageFlowsWikiBlobs

WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryImport : <color:#8D8D8D>Импортировать архив версий
WikiPageFlowsHistoryImport .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Импортировать архив версий через API истории
WikiPageFlowsHistory .[#8D8D8D,thickness=2].> WikiPageFlowsHistoryapi : <color:#8D8D8D>Метаданные, оригинал, предпросмотр, архив, восстановление
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiDatabase : <color:#8D8D8D>Версии, политика и задания восстановления
WikiPageFlowsHistoryapi .[#8D8D8D,thickness=2].> WikiPageFlowsWikiBlobs : <color:#8D8D8D>Версии и артефакты
@enduml
`;case`yourdash_pages_source_setup`:return`@startuml
title "admin"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensSourceSetup>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensGantt>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayPageAccess>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayTicketReads>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
  skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
  skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
  skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

  rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
    skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

    rectangle "==Источники автономной установки · /admin\\n\\nВ standalone-поставке локальный администратор назначает группы по OIDC subject, выбирает установленный адаптер, сохраняет источник и импортирует снимок. CSV, Jira и Taiga показывают разные поля. Статус загрузки и ошибки видны над формами." <<YourdashFrontendScreensSourceSetup>> as YourdashFrontendScreensSourceSetup
    rectangle "==Гант · /gant\\n\\nLiveWork в режиме gantt. Читает разрешённые тикеты, плановые даты, историю статусов. Масштаб, панорамирование и журнал. Запись в YourTask не выполняется." <<YourdashFrontendScreensGantt>> as YourdashFrontendScreensGantt
  }
}
rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
  skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
  skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
  skinparam RectangleBorderStyle<<YourdashGateway>> dashed

  rectangle "==Маршрут и допуск страницы\\n\\nFastify проверяет cookie и активную роль member, admin или superadmin. Без сеанса отдаёт 303 только для зарегистрированного HTML-маршрута. renderPage выбирает режим по work-делегированию и роли." <<YourdashGatewayPageAccess>> as YourdashGatewayPageAccess
  rectangle "==API рабочих тикетов\\n\\nСписок TQL, детали, журнал и периоды статусов. Делегирование содержит текущего зрителя. YourTask проверяет права доступа на данные." <<YourdashGatewayTicketReads>> as YourdashGatewayTicketReads
}

YourdashFrontendScreensSourceSetup .[#8D8D8D,thickness=2].> YourdashGatewayPageAccess : <color:#8D8D8D>Standalone: проверяет сеанс и локальную роль admin
YourdashFrontendScreensSourceSetup .[#8D8D8D,thickness=2].> YourdashGatewayTicketReads : <color:#8D8D8D>Сохранённые снимки читаются через общие API тикетов
YourdashFrontendScreensSourceSetup .[#8D8D8D,thickness=2].> YourdashFrontendScreensGantt : <color:#8D8D8D>Рабочее пространство → /gant
YourdashFrontendScreensGantt .[#8D8D8D,thickness=2].> YourdashGatewayTicketReads : <color:#8D8D8D>GET tickets с TQL, детали и status-history
@enduml
`;case`yourdash_pages_activity`:return`@startuml
title "activity"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendScreensNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensActivity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensActivityCell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayActivity>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayDelegation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Портал и продуктовая навигация\\n\\nPortal переключает разрешённые ссылки через pushState и popstate. Демо-маршруты из профиля суперадмина загружает браузер." <<YourdashFrontendScreensNav>> as YourdashFrontendScreensNav
      rectangle "==Активность · /activity\\n\\nLiveActivity запрашивает период до 93 дней в доступной области. Сетка отражает подтверждённую работу и отсутствие. Неполные данные помечаются вопросительным знаком." <<YourdashFrontendScreensActivity>> as YourdashFrontendScreensActivity
      rectangle "==Детали клетки рабочей активности\\n\\nДата, человек, состояние и доступные тикеты из загруженного снимка. Escape и кнопка закрытия возвращают фокус на клетку." <<YourdashFrontendScreensActivityCell>> as YourdashFrontendScreensActivityCell
    }
  }
  rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
    skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
    skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashGateway>> dashed

    rectangle "==Вычисление активности" <<YourdashGatewayActivity>> as YourdashGatewayActivity
    rectangle "==Подписанные запросы в YourTask" <<YourdashGatewayDelegation>> as YourdashGatewayDelegation
  }
}
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
}

YourdashFrontendScreensNav .[#8D8D8D,thickness=2].> YourdashFrontendScreensActivity : <color:#8D8D8D>Активность: /activity
YourdashFrontendScreensActivity .[#8D8D8D,thickness=2].> YourdashFrontendScreensActivityCell : <color:#8D8D8D>Открытие клетки из данных ответа
YourdashFrontendScreensActivity .[#8D8D8D,thickness=2].> YourdashGatewayActivity : <color:#8D8D8D>GET /api/yourtask/activity?from&to
YourdashGatewayActivity .[#8D8D8D,thickness=2].> YourdashGatewayDelegation : <color:#8D8D8D>Тикеты и история статусов
YourdashGatewayDelegation .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
@enduml
`;case`yourdash_pages_board`:return`@startuml
title "board"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendScreensNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensBoard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayTicketReads>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayDelegation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Портал и продуктовая навигация\\n\\nPortal переключает разрешённые ссылки через pushState и popstate. Демо-маршруты из профиля суперадмина загружает браузер." <<YourdashFrontendScreensNav>> as YourdashFrontendScreensNav
      rectangle "==Доска · /board\\n\\nLiveWork в режиме board. TQL, страницы выборки и группировка разрешённых тикетов по статусу. Карточка в рабочей доске только для чтения." <<YourdashFrontendScreensBoard>> as YourdashFrontendScreensBoard
    }
  }
  rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
    skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
    skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashGateway>> dashed

    rectangle "==API рабочих тикетов\\n\\nСписок TQL, детали, журнал и периоды статусов. Делегирование содержит текущего зрителя. YourTask проверяет права доступа на данные." <<YourdashGatewayTicketReads>> as YourdashGatewayTicketReads
    rectangle "==Подписанные запросы в YourTask" <<YourdashGatewayDelegation>> as YourdashGatewayDelegation
  }
}
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
}

YourdashFrontendScreensNav .[#8D8D8D,thickness=2].> YourdashFrontendScreensBoard : <color:#8D8D8D>Доска: /board
YourdashFrontendScreensBoard .[#8D8D8D,thickness=2].> YourdashGatewayTicketReads : <color:#8D8D8D>GET tickets с TQL, детали и status-history для полных записей
YourdashGatewayTicketReads .[#8D8D8D,thickness=2].> YourdashGatewayDelegation : <color:#8D8D8D>Подпись заявления work:read от текущего пользователя
YourdashGatewayDelegation .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
@enduml
`;case`yourdash_pages_dashboard`:return`@startuml
title "dash"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendScreensNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensDash>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayTicketReads>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayDelegation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Портал и продуктовая навигация\\n\\nPortal переключает разрешённые ссылки через pushState и popstate. Демо-маршруты из профиля суперадмина загружает браузер." <<YourdashFrontendScreensNav>> as YourdashFrontendScreensNav
      rectangle "==Дашборды · /dash\\n\\nLiveAnalytics: сводки статусов и исполнителей по TQL, переход между двумя статусами и P85 после явной загрузки истории." <<YourdashFrontendScreensDash>> as YourdashFrontendScreensDash
    }
  }
  rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
    skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
    skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashGateway>> dashed

    rectangle "==API рабочих тикетов\\n\\nСписок TQL, детали, журнал и периоды статусов. Делегирование содержит текущего зрителя. YourTask проверяет права доступа на данные." <<YourdashGatewayTicketReads>> as YourdashGatewayTicketReads
    rectangle "==Подписанные запросы в YourTask" <<YourdashGatewayDelegation>> as YourdashGatewayDelegation
  }
}
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
}

YourdashFrontendScreensNav .[#8D8D8D,thickness=2].> YourdashFrontendScreensDash : <color:#8D8D8D>Дашборды: /dash
YourdashFrontendScreensDash .[#8D8D8D,thickness=2].> YourdashGatewayTicketReads : <color:#8D8D8D>GET tickets и status-history по кнопке
YourdashGatewayTicketReads .[#8D8D8D,thickness=2].> YourdashGatewayDelegation : <color:#8D8D8D>Подпись заявления work:read от текущего пользователя
YourdashGatewayDelegation .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
@enduml
`;case`yourdash_pages_gantt`:return`@startuml
title "gant"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendScreensNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensGantt>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensJournal>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayTicketReads>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayDelegation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Портал и продуктовая навигация\\n\\nPortal переключает разрешённые ссылки через pushState и popstate. Демо-маршруты из профиля суперадмина загружает браузер." <<YourdashFrontendScreensNav>> as YourdashFrontendScreensNav
      rectangle "==Гант · /gant\\n\\nLiveWork в режиме gantt. Читает разрешённые тикеты, плановые даты, историю статусов. Масштаб, панорамирование и журнал. Запись в YourTask не выполняется." <<YourdashFrontendScreensGantt>> as YourdashFrontendScreensGantt
      rectangle "==Журнал тикета на рабочем Ганте\\n\\nДиалог из строки тикета с полным доступом. Закрытие возвращает фокус. Отдельного URL у диалога нет." <<YourdashFrontendScreensJournal>> as YourdashFrontendScreensJournal
    }
  }
  rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
    skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
    skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashGateway>> dashed

    rectangle "==API рабочих тикетов\\n\\nСписок TQL, детали, журнал и периоды статусов. Делегирование содержит текущего зрителя. YourTask проверяет права доступа на данные." <<YourdashGatewayTicketReads>> as YourdashGatewayTicketReads
    rectangle "==Подписанные запросы в YourTask" <<YourdashGatewayDelegation>> as YourdashGatewayDelegation
  }
}
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
}

YourdashFrontendScreensNav .[#8D8D8D,thickness=2].> YourdashFrontendScreensGantt : <color:#8D8D8D>Гант: /gant
YourdashFrontendScreensGantt .[#8D8D8D,thickness=2].> YourdashFrontendScreensJournal : <color:#8D8D8D>Действие История в строке с полным доступом
YourdashFrontendScreensGantt .[#8D8D8D,thickness=2].> YourdashGatewayTicketReads : <color:#8D8D8D>GET tickets с TQL, детали и status-history
YourdashFrontendScreensJournal .[#8D8D8D,thickness=2].> YourdashGatewayTicketReads : <color:#8D8D8D>GET /api/yourtask/tickets/:key/history
YourdashGatewayTicketReads .[#8D8D8D,thickness=2].> YourdashGatewayDelegation : <color:#8D8D8D>Подпись заявления work:read от текущего пользователя
YourdashGatewayDelegation .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
@enduml
`;case`yourdash_pages_profile`:return`@startuml
title "profile"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendScreensNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensAccount>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensSessionPanel>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashPreferences>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewaySessionReads>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashSessions>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Портал и продуктовая навигация\\n\\nPortal переключает разрешённые ссылки через pushState и popstate. Демо-маршруты из профиля суперадмина загружает браузер." <<YourdashFrontendScreensNav>> as YourdashFrontendScreensNav
      rectangle "==Профиль · /profile\\n\\nВсегда рабочий маршрут. AppShell показывает продуктовую навигацию и настройки языка, темы, движения и подсказок. Ссылка ведёт на собственный центральный профиль." <<YourdashFrontendScreensAccount>> as YourdashFrontendScreensAccount
      rectangle "==Сеансы в рабочем профиле\\n\\nСписок собственных сеансов, повтор запроса, отзыв одного или всех своих сеансов и возврат на вход после отзыва текущего." <<YourdashFrontendScreensSessionPanel>> as YourdashFrontendScreensSessionPanel
    }
  }
  rectangle "==Параметры вкладки и браузера\\n<size:10>[localStorage]</size>" <<YourdashPreferences>> as YourdashPreferences
  rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
    skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
    skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashGateway>> dashed

    rectangle "==API собственных сеансов\\n\\nGET /api/account/sessions, POST /api/account/sessions/revoke и POST /auth/logout. Origin и CSRF проверяются для отзыва." <<YourdashGatewaySessionReads>> as YourdashGatewaySessionReads
  }
  rectangle "==Хранилище сессий установки\\n<size:10>[Встроенное или Redis / AES-GCM]</size>" <<YourdashSessions>> as YourdashSessions
}
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==Профиль человека\\n\\nGET /people/:id → Context.require → loadProfile → Profiles.profile → profilePage." <<YourspaceAppProfile>> as YourspaceAppProfile
}

YourdashFrontendScreensNav .[#8D8D8D,thickness=2].> YourdashFrontendScreensAccount : <color:#8D8D8D>Аватар: /profile
YourdashFrontendScreensAccount .[#8D8D8D,thickness=2].> YourdashFrontendScreensSessionPanel : <color:#8D8D8D>Показывает сеансы и действия
YourdashFrontendScreensAccount .[#8D8D8D,thickness=2].> YourdashPreferences : <color:#8D8D8D>Язык, тема, движение, подсказки
YourdashFrontendScreensAccount .[#8D8D8D,thickness=2].> YourdashGatewaySessionReads : <color:#8D8D8D>POST /auth/logout из нативной формы
YourdashFrontendScreensSessionPanel .[#8D8D8D,thickness=2].> YourdashGatewaySessionReads : <color:#8D8D8D>GET sessions, POST revoke
YourdashGatewaySessionReads .[#8D8D8D,thickness=2].> YourdashSessions : <color:#8D8D8D>Список и отзыв сеансов своего subject
YourdashFrontendScreensAccount .[#8D8D8D,thickness=2].> YourspaceAppProfile : <color:#8D8D8D>Открывает собственный профиль
@enduml
`;case`yourdash_pages_directory`:return`@startuml
title "directory"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashFrontendDemoPagesShell>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensNav>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashFrontendScreensPeople>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayPeopleReads>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourdashGatewayDelegation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppProfile>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApiIntegration>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppDirectory>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "Страницы портала и аналитики" <<YourdashFrontend>> as YourdashFrontend {
    skinparam RectangleBorderColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleFontColor<<YourdashFrontend>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashFrontend>> dashed

    rectangle "Демо и автономный YourDash" <<YourdashFrontendDemoPages>> as YourdashFrontendDemoPages {
      skinparam RectangleBorderColor<<YourdashFrontendDemoPages>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendDemoPages>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendDemoPages>> dashed

      rectangle "==Переключение демо-экранов\\n\\nАвтономно: index.html и кнопки setMode. Под Fastify: прежняя оболочка только для суперадмина без work-делегирования." <<YourdashFrontendDemoPagesShell>> as YourdashFrontendDemoPagesShell
    }
    rectangle "Рабочие страницы YourDash" <<YourdashFrontendScreens>> as YourdashFrontendScreens {
      skinparam RectangleBorderColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleFontColor<<YourdashFrontendScreens>> #3b82f6
      skinparam RectangleBorderStyle<<YourdashFrontendScreens>> dashed

      rectangle "==Портал и продуктовая навигация\\n\\nPortal переключает разрешённые ссылки через pushState и popstate. Демо-маршруты из профиля суперадмина загружает браузер." <<YourdashFrontendScreensNav>> as YourdashFrontendScreensNav
      rectangle "==Справочник · /directory\\n\\nОдин рабочий Directory внутри Portal либо демо-оболочки. Поиск, колонки, сортировка и фильтры применяются к уже разрешённым строкам. CSV отключён." <<YourdashFrontendScreensPeople>> as YourdashFrontendScreensPeople
    }
  }
  rectangle "Fastify gateway" <<YourdashGateway>> as YourdashGateway {
    skinparam RectangleBorderColor<<YourdashGateway>> #3b82f6
    skinparam RectangleFontColor<<YourdashGateway>> #3b82f6
    skinparam RectangleBorderStyle<<YourdashGateway>> dashed

    rectangle "==API справочника\\n\\nGET /api/directory/people. Участник видит свою запись. ПМ и лид получают область YourTask. Суперадмин запрашивает расширенный центральный каталог. Маски полей применяет YourSpace." <<YourdashGatewayPeopleReads>> as YourdashGatewayPeopleReads
    rectangle "==Подписанные запросы в YourTask" <<YourdashGatewayDelegation>> as YourdashGatewayDelegation
  }
}
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "Fastify и серверные страницы" <<YourspaceApp>> as YourspaceApp {
    skinparam RectangleBorderColor<<YourspaceApp>> #3b82f6
    skinparam RectangleFontColor<<YourspaceApp>> #3b82f6
    skinparam RectangleBorderStyle<<YourspaceApp>> dashed

    rectangle "==Профиль человека\\n\\nGET /people/:id → Context.require → loadProfile → Profiles.profile → profilePage." <<YourspaceAppProfile>> as YourspaceAppProfile
    rectangle "==Каталог, маскирование и импорт" <<YourspaceAppDirectory>> as YourspaceAppDirectory
  }
}
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Делегирование и продуктовые API" <<YourtaskApiIntegration>> as YourtaskApiIntegration
}

YourdashFrontendScreensNav .[#8D8D8D,thickness=2].> YourdashFrontendScreensPeople : <color:#8D8D8D>Справочник: /directory
YourdashFrontendDemoPagesShell .[#8D8D8D,thickness=2].> YourdashFrontendScreensPeople : <color:#8D8D8D>Справочник в защищённом демо: рабочий /directory
YourdashFrontendScreensPeople .[#8D8D8D,thickness=2].> YourdashGatewayPeopleReads : <color:#8D8D8D>GET /api/directory/people с expanded и метаданными зрителя
YourdashGatewayPeopleReads .[#8D8D8D,thickness=2].> YourdashGatewayDelegation : <color:#8D8D8D>people:read определяет область зрителя в YourTask
YourdashGatewayPeopleReads .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Читает защищённый каталог, профили и маски
YourdashFrontendScreensPeople .[#8D8D8D,thickness=2].> YourspaceAppProfile : <color:#8D8D8D>Открывает центральный профиль видимого участника
YourspaceAppProfile .[#8D8D8D,thickness=2].> YourspaceAppDirectory : <color:#8D8D8D>Загрузка и маскирование профиля
YourdashGatewayDelegation .[#8D8D8D,thickness=2].> YourtaskApiIntegration : <color:#8D8D8D>Подписанные directory/work запросы
@enduml
`;case`wiki_api_login`:return`@startuml
title "API через YourSpace"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Colleague>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceAppOidc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Участник команды" <<Colleague>> as Colleague
rectangle "==Fastify API" <<YourwikiServer>> as YourwikiServer
rectangle "==OIDC и делегированные токены\\n\\nAuthorization Code + PKCE, refresh, JWKS, YourTask → Wiki token exchange и introspection." <<YourspaceAppOidc>> as YourspaceAppOidc

Colleague .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>Открывает /API без сеанса
YourwikiServer .[#8D8D8D,thickness=2].> Colleague : <color:#8D8D8D>Предлагает войти с возвратом на /API
Colleague .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Проходит вход у провайдера
Colleague .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>Браузер следует на callback с кодом
YourwikiServer .[#8D8D8D,thickness=2].> YourspaceAppOidc : <color:#8D8D8D>Обменивает код и проверяет идентичность
Colleague .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>Возвращается на /API с сеансом Wiki
YourwikiServer .[#8D8D8D,thickness=2].> Colleague : <color:#8D8D8D>200 и форма для суперадминистратора, 403 для участника
@enduml
`;case`local_api_keys`:return`@startuml
title "API в четырёх продуктах"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YourdashGateway>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourspaceApp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourtaskApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YourwikiServer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AccessSdkKeys>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "YourDash" <<Yourdash>> as Yourdash {
  skinparam RectangleBorderColor<<Yourdash>> #3b82f6
  skinparam RectangleFontColor<<Yourdash>> #3b82f6
  skinparam RectangleBorderStyle<<Yourdash>> dashed

  rectangle "==Fastify gateway" <<YourdashGateway>> as YourdashGateway
}
rectangle "YourSpace" <<Yourspace>> as Yourspace {
  skinparam RectangleBorderColor<<Yourspace>> #3b82f6
  skinparam RectangleFontColor<<Yourspace>> #3b82f6
  skinparam RectangleBorderStyle<<Yourspace>> dashed

  rectangle "==Fastify и серверные страницы\\n<size:10>[TypeScript / Fastify]</size>" <<YourspaceApp>> as YourspaceApp
}
rectangle "YourTask" <<Yourtask>> as Yourtask {
  skinparam RectangleBorderColor<<Yourtask>> #3b82f6
  skinparam RectangleFontColor<<Yourtask>> #3b82f6
  skinparam RectangleBorderStyle<<Yourtask>> dashed

  rectangle "==Fastify API" <<YourtaskApi>> as YourtaskApi
}
rectangle "YourWiki" <<Yourwiki>> as Yourwiki {
  skinparam RectangleBorderColor<<Yourwiki>> #3b82f6
  skinparam RectangleFontColor<<Yourwiki>> #3b82f6
  skinparam RectangleBorderStyle<<Yourwiki>> dashed

  rectangle "==Fastify API" <<YourwikiServer>> as YourwikiServer
}
rectangle "Шаблоны SDK в сборке продукта" <<AccessSdk>> as AccessSdk {
  skinparam RectangleBorderColor<<AccessSdk>> #3b82f6
  skinparam RectangleFontColor<<AccessSdk>> #3b82f6
  skinparam RectangleBorderStyle<<AccessSdk>> dashed

  rectangle "==Форма управления ключами" <<AccessSdkKeys>> as AccessSdkKeys
}

YourspaceApp .[#8D8D8D,thickness=2].> YourtaskApi : <color:#8D8D8D>profile-org:read, viewer и target
YourtaskApi .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>[...]
YourtaskApi .[#8D8D8D,thickness=2].> YourwikiServer : <color:#8D8D8D>Приватные метаданные от имени участника
YourwikiServer .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>[...]
YourdashGateway .[#8D8D8D,thickness=2].> YourspaceApp : <color:#8D8D8D>[...]
YourdashGateway .[#8D8D8D,thickness=2].> YourtaskApi : <color:#8D8D8D>Подписанные directory/work запросы
YourspaceApp .[#8D8D8D,thickness=2].> AccessSdkKeys : <color:#8D8D8D>Использует на /API
YourtaskApi .[#8D8D8D,thickness=2].> AccessSdkKeys : <color:#8D8D8D>Использует на /API
YourwikiServer .[#8D8D8D,thickness=2].> AccessSdkKeys : <color:#8D8D8D>Использует на /API
YourdashGateway .[#8D8D8D,thickness=2].> AccessSdkKeys : <color:#8D8D8D>Использует на /API
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};