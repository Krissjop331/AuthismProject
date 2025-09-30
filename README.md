
# Autism Birge - Full-stack (React + Node/Express + MySQL)

Портфолио-проект: многостраничная платформа с авторизацией, ролями и контент-модулями (форум, новости, ресурсы, посты и др.).
Код разделён на **client/** (React) и **server/** (Express + Sequelize + MySQL).

## 🔧 Технологии
**Frontend:** React 18 (CRA), React Router 6, Redux Toolkit, React Query, Bootstrap  
**Backend:** Node.js, Express, Sequelize, MySQL, JWT, Multer  
**DevOps:** Docker/Docker Compose (опционально), phpMyAdmin

## 📂 Структура
```
.
├─ client/                # SPA на React
├─ server/                # API на Express + Sequelize
├─ docker-compose.yml     # (пример для БД/phpMyAdmin)
├─ Dockerfile             # Сборка backend'а (упрощённый пример)
└─ stories/               # Демо-ресурсы/изображения
```

## ✅ Возможности
- Авторизация/регистрация по JWT, роли (admin/doctor/parent и пр.).
- Форум: темы, теги, комментарии, лайки/дизлайки, “избранное”.
- Новости: список и детальная страница.
- Ресурсы: типы/модули, загрузка файлов/изображений.
- Посты: текст/файлы/картинки/ссылки.
- Профили пользователей, базовые проверки прав.
- Загрузка изображений (multer) с ограничениями по типу/размеру.

> Примечание: некоторые сущности/экраны могут быть реализованы частично; цель - демонстрация full-stack навыков.

## 🚀 Быстрый старт (локально)
1) **Установить зависимости**
```bash
cd server && npm i
cd ../client && npm i
```

2) **Создать БД MySQL** (локально или в Docker)
```bash
# Пример Docker (MySQL 8)
docker run --name mysql8 -p 3306:3306 -e MYSQL_ROOT_PASSWORD=root -d mysql:8
```

3) **Настроить переменные окружения**  
Скопируйте `server/.env.example` → `server/.env` и `client/.env.example` → `client/.env`.
Отредактируйте значения под свою среду.

4) **Запустить**
```bash
# Backend
cd server
npm run start:dev          # или: npm start

# Frontend
cd ../client
npm start
```

SPA доступен на `http://localhost:3000`, API - `http://localhost:5000/api`.

## 🐳 Быстрый старт через Docker Compose (опционно)
В корне уже есть `docker-compose.yml` для **db + phpMyAdmin**.  
Вы можете расширить его сервисами `server` и `client` (см. раздел “Идеи для доработок”).

Запуск БД и phpMyAdmin:
```bash
docker compose up -d
# БД: localhost:3306 (root/root)
# phpMyAdmin: http://localhost:8082
```

## 🔐 Переменные окружения
Создайте и используйте **.env** (секреты не коммитим!):
- `server/.env` - порт API, JWT-секрет, доступ к БД и пр.
- `client/.env` - базовый адрес API для фронтенда.

Примеры - в `server/.env.example` и `client/.env.example`.

## ⚠️ Перед публикацией в GitHub
- Уберите секреты из репозитория: **не коммитить `.env` и `config.json` с секретами**.
- Проверьте `server/server.js`: выключите разрушительный режим БД
  (`db.sequelize.sync({ force: true })` → `force: false`), либо используйте миграции.
- Сведите к одному Node LTS (напр., **Node 20**) в Dockerfile'ах.
- Замените хардкод `http://localhost:5000/api` во фронте на переменную `REACT_APP_API_URL`.
- Вычистите лишние бинарные/временные файлы (например, `client/build/`, `desktop.ini`).

## 🌿 Ветки (рекомендация для портфолио)
- `main` - монорепозиторий (**client/** + **server/**).
- `frontend` - только **client/** (удалены backend-директории).
- `backend` - только **server/** (удалены frontend-директории).

Каждая ветка содержит свой `README.md` и `.gitignore` (см. шаблоны в этом архиве).

### Как подготовить ветки
```bash
# Создать репозиторий и загрузить main
git init
git add .
git commit -m "chore: initial import"
git branch -M main
git remote add origin <ВАШ_УРЛ_РЕПО>
git push -u origin main

# Ветка frontend
git checkout -b frontend
git rm -r --cached server stories Dockerfile docker-compose.yml
git commit -m "chore(frontend): isolate client-only"
git push -u origin frontend

# Ветка backend
git checkout main
git checkout -b backend
git rm -r --cached client stories
git commit -m "chore(backend): isolate server-only"
git push -u origin backend
```

## 🧭 Идеи для доработок (если захотите)
- Перенести секреты из `server/config/config.json` в `.env` и использовать `process.env` везде.
- Настроить миграции/сидинг через `sequelize-cli` вместо `sync({ force })`.
- Добавить **docker-compose** для server/client (reverse-proxy nginx).
- Поднять версию React Query (или перейти на TanStack Query v5) и Redux Toolkit для лучшей DX.
- Вынести axios-инстансы на `.env` (`REACT_APP_API_URL`).
- Добавить e2e/интеграционные тесты (Playwright / Vitest).
- Настроить CI (GitHub Actions) - линт/сборка/тесты.
- Добавить страницы “About/Docs” с архитектурной схемой.
