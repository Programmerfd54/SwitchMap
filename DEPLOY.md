# Развёртывание SwitchMap (Docker)

## Требования

- Docker и Docker Compose
- PostgreSQL с базой `switchmap` и схемой `switchmap`
- Файл `.env` с переменными окружения

## Подготовка

### 1. Создайте `.env`

Скопируйте `.env.example` в `.env` и заполните:

```bash
cp .env.example .env
```

Отредактируйте `.env`:

```env
# Подключение к БД (обязательно)
DATABASE_URL="postgresql://saroot:ВАШ_ПАРОЛЬ@ХОСТ_БД/switchmap?schema=switchmap"

# WebSocket (опционально) — для real-time обновлений
# NEXT_PUBLIC_WS_URL=http://your-ws-server:8080
```

**Важно:** Если БД на той же машине, что и контейнер, используйте `host.docker.internal` (см. ниже).

### 2. Доступ к БД из контейнера

**БД на той же машине (хост):**

В `docker-compose.yml` раскомментируйте `extra_hosts`:

```yaml
services:
  app:
    # ...
    extra_hosts:
      - "host.docker.internal:host-gateway"
```

В `.env` укажите:

```
DATABASE_URL="postgresql://saroot:PASSWORD@host.docker.internal/switchmap?schema=switchmap"
```

**БД на другой машине:** укажите IP или hostname вместо `host.docker.internal`.

## Развёртывание

### Вариант 1: Docker Compose (рекомендуется)

```bash
cd frontend
docker compose up -d --build
```

Приложение будет доступно по адресу из `ports` в `docker-compose.yml` (по умолчанию `http://10.76.52.150` на порту 80 — без указания порта в URL).

### Вариант 2: Только Docker

```bash
cd frontend
docker build -t switchmap-frontend .
docker run -d \
  --name switchmap \
  -p 80:3000 \
  -e DATABASE_URL="postgresql://saroot:PASSWORD@host.docker.internal/switchmap?schema=switchmap" \
  --add-host=host.docker.internal:host-gateway \
  switchmap-frontend
```

### Вариант 3: Сборка без Docker (на машине, например Debian)

```bash
cd frontend
cp .env.example .env
# Отредактируйте .env
npm ci
# postinstall выполнит prisma generate автоматически; при ошибках — вручную:
npx prisma generate
npm run build
npm run start
```

## Проверка

- Откройте в браузере: `http://<IP>` (порт 80) или `http://<IP>:3000` (если используете порт 3000)
- Вход: `/login`
- Dashboard: `/dashboard`

## Полезные команды

```bash
# Логи
docker compose logs -f app

# Остановка
docker compose down

# Пересборка после изменений
docker compose up -d --build
```

## Устранение неполадок

| Проблема | Решение |
|----------|---------|
| `Cannot find module '.prisma/client/default'` | Выполните `npx prisma generate` после `npm install`. Или `rm -rf node_modules && npm install` (postinstall запустит prisma generate). |
| Ошибка подключения к БД | Проверьте `DATABASE_URL`, доступность хоста БД, firewall |
| `host.docker.internal` не работает | Добавьте `extra_hosts: - "host.docker.internal:host-gateway"` |
| Порт 80 занят | Измените маппинг в `ports`, например `"8080:3000"` |
