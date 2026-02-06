# Sol Game Online

Полноценный каркас проекта для многопользовательской рулетки SOLS на домене `sol-game.online`.

## Структура

- `frontend/` — Next.js (многостраничный сайт).
- `backend/` — Node.js + Express API, WebSocket (Socket.IO), PostgreSQL.

## Роутинг (frontend)

- `/login`
- `/register`
- `/game`
- `/wallet`
- `/profile`
- `/admin`

## Архитектура и безопасность

- Вся бизнес-логика (балансы, ставки, комиссии, выигрыши) выполняется **только на сервере**.
- Клиент отображает данные и отправляет запросы, но не влияет на расчеты.
- Авторизация через JWT.
- Роли пользователей (`user`, `admin`).
- Проверки от гонок и отрицательных балансов через транзакции и блокировки на уровне базы.

## Backend

### Установка

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### База данных

Создайте PostgreSQL и выполните `schema.sql`:

```bash
psql "$DATABASE_URL" -f schema.sql
```

### Основные эндпоинты

- `POST /api/auth/register` — регистрация
- `POST /api/auth/verify` — подтверждение email
- `POST /api/auth/login` — вход
- `GET /api/game/round` — текущий раунд
- `POST /api/game/stake` — ставка
- `GET /api/wallet/profile` — баланс
- `POST /api/wallet/bind` — привязка Solana-кошелька
- `GET /api/admin/users` — список пользователей (admin)
- `POST /api/admin/users/:id/adjust-balance` — ручное изменение баланса (admin)

## WebSocket

Socket.IO используется для событий по раундам и ставкам. Серверные хендлеры находятся в `backend/src/services/socket.js`.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Дизайн и ассеты

Для полноценного продакшн-дизайна потребуются:

- Логотип SOLS (SVG).
- Иконки Solana, Phantom, Solflare.
- Градиентные фоны/абстрактные 3D формы.
- Состояния рулетки (сегменты/слайсы для анимации).
- Иллюстрации для пустых состояний (пополнение/вывод).

## Что дальше

- Реализовать реальные обработчики ставок, таймер и выбор победителя на стороне сервера.
- Подключить Solana RPC для отслеживания транзакций.
- Реализовать админские журналы и аналитику.
