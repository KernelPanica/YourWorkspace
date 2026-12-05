# YourWorkspace

Публичная документация четырёх независимых продуктов для совместной работы: YourSpace, YourTask, YourWiki и YourDash. Каждый продукт можно устанавливать и обновлять отдельно.

Откройте [сайт документации YourWorkspace](https://kernelpanica.github.io/YourWorkspace/) или выберите продукт:

- [YourSpace](https://kernelpanica.github.io/YourWorkspace/products/yourspace.html) — аккаунты и каталог участников.
- [YourTask](https://kernelpanica.github.io/YourWorkspace/products/yourtask.html) — задачи, доски и рабочие процессы.
- [YourWiki](https://kernelpanica.github.io/YourWorkspace/products/yourwiki.html) — документы, библиотеки и версии.
- [YourDash](https://kernelpanica.github.io/YourWorkspace/products/yourdash.html) — панели и аналитические представления.

[Атлас экранов всех четырёх продуктов](https://kernelpanica.github.io/YourWorkspace/atlas.html)

[Инженерный справочник, карты C4 и Storybook SDK](https://kernelpanica.github.io/YourWorkspace/engineering/)

## Установка

Получите комплект установки выбранного продукта из его репозитория и следуйте включённому в комплект руководству. У каждого продукта свои Compose-файл, конфигурация и постоянные данные. Для запуска используется Docker Compose v2.

Пример запуска YourSpace после получения комплекта:

```sh
cd yourspace
sudo ./install.sh
docker compose ps
```

Имена переменных, обязательные секреты и адреса зависят от версии комплекта. Используйте шаблон `.env.example` и инструкции именно той версии, которую устанавливаете; не публикуйте файл с секретами. Для доступности из интернета настройте HTTPS на своём прокси и укажите публичные адреса в настройках приложения.

### Репозитории продуктов

- [YourTask](https://github.com/KernelPanica/YourTask)
- [YourWiki](https://github.com/KernelPanica/YourWiki)
- [YourSpace](https://github.com/KernelPanica/YourSpace)
- [YourDash](https://github.com/KernelPanica/YourDash)

Доступ к репозиториям и комплектам установки может быть ограничен настройками владельца.

## Архитектурная модель

```mermaid
flowchart LR
  Space[YourSpace<br/>аккаунты и каталог]
  Task[YourTask<br/>задачи и доски]
  Wiki[YourWiki<br/>документы и файлы]
  Dash[YourDash<br/>панели и аналитика]
  IdP[Провайдер входа]
  IdP --> Space
  Space -. единый вход при настройке .-> Task
  Space -. единый вход при настройке .-> Wiki
  Space -. единый вход при настройке .-> Dash
  Task -. подключаемый источник данных .-> Dash
```

Пунктирные связи являются настраиваемыми интеграциями. Каждый продукт сохраняет отдельную установку и хранилище; интеграции включаются только при соответствующей настройке.
