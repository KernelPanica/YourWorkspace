# Локальная SMB-папка для тестов rclone

Адрес — `smb://127.0.0.1:1445/sdk-test`. Пользователь — `sdktest`. Docker публикует порт только на loopback. У папки свой файловый том в памяти с пределом 1 ГиБ (1 073 741 824 байта). При остановке или пересоздании контейнера его содержимое исчезает.

Выполните из корня Shared SDK. Нужны Docker Compose, OpenSSL, Node.js и rclone. Стенд использует локальную копию rclone 1.76.0 из SDK либо команду `rclone` из PATH. Путь к другому бинарному файлу можно задать через `YOURWORKSPACE_TEST_RCLONE`.

```sh
sh tests/storage/smb/setup.sh
sh tests/storage/smb/verify.sh
```

Первый запуск создаёт личный пароль в `.local/smb-test/password` и настройки rclone в `.local/smb-test/rclone.conf`. Повторный запуск сохраняет пароль. Для ручной работы:

```sh
.local/rclone-v1.76.0/rclone --config .local/smb-test/rclone.conf about sdk-smb:sdk-test
.local/rclone-v1.76.0/rclone --config .local/smb-test/rclone.conf lsf sdk-smb:sdk-test
```

Чтобы проверить предел тома, запустите `sh tests/storage/smb/verify.sh --quota`, когда никто не пользуется папкой. Тест временно занимает доступное место, проверяет отказ сервера и удаляет свой каталог. SDK можно проверить отдельно из Engineering командой `sh scripts/verify-sdk-smb.sh`. Она запускает временный rclone RC на loopback, загружает случайные байты, считывает их обратно и удаляет тестовый объект.

Для полной очистки тестовых данных и остановки стенда выполните:

```sh
docker compose -f tests/storage/smb/compose.yaml down
```
