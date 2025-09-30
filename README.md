
# Client (React)

SPA на React (CRA) для проекта **Autism Birge**.

## Скрипты
```bash
npm start       # запуск dev-сервера на 3000
npm run build  # продакшн-сборка
npm test       # тесты (если добавите)
```

## Переменные окружения
Создайте `client/.env` из шаблона:
```
REACT_APP_API_URL=http://localhost:5000/api
PUBLIC_URL=/
```
Во всём клиентском коде используйте `process.env.REACT_APP_API_URL` вместо хардкода.

## Технологии
React 18, React Router 6, Redux Toolkit, React Query 3, Axios, Bootstrap.
