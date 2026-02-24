# Миграция БД - Новые функции

## ⚠️ ВАЖНО: Выполните миграцию перед запуском приложения!

### Что добавлено:
1. **interface_link** - таблица для связей между портами
2. **device_config** - таблица конфигурации устройств (SNMP, SSH, Telnet)
3. **topology_node** - позиции устройств на топологии
4. **topology_connection** - видимые связи на топологии

### Как выполнить миграцию:

```bash
# 1. Перейдите в папку frontend
cd /path/to/switchmap/frontend

# 2. Создайте миграцию
npx prisma migrate dev --name add_interface_links_and_config

# 3. Если хотите создать миграцию без запуска:
npx prisma migrate create --name add_interface_links_and_config

# 4. Если уже готово, примените:
npx prisma migrate deploy
```

### Что произойдет:
- ✅ Создадутся 4 новые таблицы в БД
- ✅ Добавятся связи (relations) между существующими и новыми таблицами
- ✅ Device получит поле config для конфигурации

### После миграции:
```bash
# Перезагрузите Prisma Client
npx prisma generate

# Запустите приложение
npm run dev
```

## Новые API endpoints:

### 1. Интерфейс-линки (связи между портами)

**GET /api/interface-links**
```bash
# Получить все связи
curl http://localhost:3000/api/interface-links

# Получить связи для устройства
curl http://localhost:3000/api/interface-links?deviceId=1
```

**POST /api/interface-links**
```bash
curl -X POST http://localhost:3000/api/interface-links \
  -H "Content-Type: application/json" \
  -d '{
    "sourceDeviceId": "1",
    "sourceInterfaceId": "1",
    "targetDeviceId": "2",
    "targetInterfaceId": "2",
    "linkType": "ethernet"
  }'
```

### 2. Конфигурация устройства

**GET /api/device-config?deviceId=1**
```bash
curl http://localhost:3000/api/device-config?deviceId=1
```

**PUT /api/device-config**
```bash
curl -X PUT http://localhost:3000/api/device-config \
  -H "Content-Type: application/json" \
  -d '{
    "deviceId": "1",
    "snmpVersion": "2c",
    "snmpCommunity": "public",
    "snmpPort": 161,
    "sshEnabled": true,
    "sshPort": 22,
    "monitoringEnabled": true
  }'
```

## Структура новых таблиц:

### interface_link
```sql
CREATE TABLE switchmap.interface_link (
  id BIGINT PRIMARY KEY,
  source_device_id BIGINT NOT NULL,
  source_interface_id BIGINT NOT NULL,
  target_device_id BIGINT NOT NULL,
  target_interface_id BIGINT NOT NULL,
  link_type VARCHAR(50) DEFAULT 'ethernet',
  status VARCHAR(20) DEFAULT 'up',
  created_at BIGINT DEFAULT 0
);
```

### device_config
```sql
CREATE TABLE switchmap.device_config (
  id BIGINT PRIMARY KEY,
  device_id BIGINT UNIQUE NOT NULL,
  snmp_version VARCHAR(10) DEFAULT '2c',
  snmp_community VARCHAR(255) DEFAULT 'public',
  snmp_port INT DEFAULT 161,
  ssh_enabled BOOLEAN DEFAULT false,
  ssh_port INT DEFAULT 22,
  telnet_enabled BOOLEAN DEFAULT false,
  telnet_port INT DEFAULT 23,
  monitoring_enabled BOOLEAN DEFAULT true,
  backup_interval INT DEFAULT 86400,
  config_backup TEXT,
  last_backup_time BIGINT,
  updated_at BIGINT DEFAULT 0
);
```

### topology_node
```sql
CREATE TABLE switchmap.topology_node (
  id BIGINT PRIMARY KEY,
  device_id BIGINT UNIQUE NOT NULL,
  x FLOAT NOT NULL,
  y FLOAT NOT NULL,
  locked BOOLEAN DEFAULT false,
  z_index INT DEFAULT 0
);
```

### topology_connection
```sql
CREATE TABLE switchmap.topology_connection (
  id BIGINT PRIMARY KEY,
  source_node_id BIGINT NOT NULL,
  target_node_id BIGINT NOT NULL,
  interface_link_id BIGINT,
  connection_type VARCHAR(50) DEFAULT 'link',
  created_at BIGINT DEFAULT 0
);
```

## Проверка миграции:

```bash
# Проверить статус миграций
npx prisma migrate status

# Просмотреть историю миграций
npx prisma migrate resolve --rolled-back add_interface_links_and_config
```

## Если что-то пошло не так:

```bash
# Откатить последнюю миграцию (будьте осторожны!)
npx prisma migrate resolve --rolled-back migration_name

# Сбросить БД (удалит все данные!)
npx prisma migrate reset

# Просмотреть SQL миграции
cat prisma/migrations/[timestamp]_add_interface_links_and_config/migration.sql
```

## Следующие шаги в приложении:

1. ✅ API created
2. ⏳ Миграция БД (ВЫ ДОЛЖНЫ ВЫПОЛНИТЬ)
3. ⏳ Update device detail page с функционалом связывания портов
4. ⏳ Update topology page с сохранением в БД
5. ⏳ Configuration panel на странице деталей устройства
