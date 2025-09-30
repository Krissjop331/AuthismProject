
# Server (Node.js + Express + Sequelize + MySQL)

REST API для **Autism Birge**.

## Запуск
```bash
npm i
cp .env.example .env   # отредактируйте под свою БД/порт/секрет
npm run start:dev
# или npm start
```

По умолчанию API доступен на `http://localhost:5000/api`.

## Переменные окружения
```
NODE_ENV=development
SERVER_PORT=5000

# БД
DB_HOST=localhost
DB_PORT=3306
DB_NAME=authism_birge
DB_USER=root
DB_PASS=root

# JWT
JWT_SECRET=change-me

# CORS (пример)
CORS_ORIGINS=http://localhost:3000
```

> Рекомендуется не использовать `sequelize.sync({ force: true })` на проде. Настройте миграции через `sequelize-cli`.

## Основные модули
- Auth & Users: JWT-логин/регистрация, роли, middleware.
- Forum/Topics/Tags: создание/чтение, лайки/дизлайки, избранное, комментарии.
- Posts: текст/файлы/картинки/ссылки (multer).
- News: новости и детальные страницы.
- Resources: типы/модули/ресурсы.
- Diagnosis (модели): тесты, вопросы, ответы, результаты.

## Полезное
- CORS: добавьте боевые домены в whitelist в `server/server.js`.
- Конфигурация: переносите секреты из `config/config.json` в `.env`.
- Загрузка файлов: директории `uploads/`, `images/`, `stories/images/` держите вне VCS (см. .gitignore).
