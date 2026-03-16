# Real-Time Chat App with Rooms (MERN + Socket.io)

Production-style full-stack project for junior MERN / entry-level web developer interviews.

## Features
- JWT auth (`register`, `login`, `me`) with protected routes.
- Room management APIs (`list`, `create`, `join`).
- Message history API with pagination support (`limit`, `before`).
- Real-time chat with Socket.io.
- Typing indicators per room.
- Online presence per room.
- MongoDB message persistence with user + room references.
- Input validation with `express-validator`.
- REST and auth rate limiting (`express-rate-limit`).
- Socket message rate limiting and message length validation.

## Project Structure
- `server/` Express + MongoDB + Socket.io backend
- `client/` React (Vite) frontend

## Backend Setup
1. Open terminal in `server/`
2. Install deps:
```bash
npm install
```
3. Create env file:
```bash
Copy-Item .env.example .env
```
4. Update `.env` values (especially `JWT_SECRET` and `MONGO_URI`)
5. Run server:
```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

## Frontend Setup
1. Open terminal in `client/`
2. Install deps:
```bash
npm install
```
3. Create env file:
```bash
Copy-Item .env.example .env
```
4. Run frontend:
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Socket Events
Client to server:
- `join_room` `{ roomId }`
- `send_message` `{ roomId, text }`
- `typing` `{ roomId, isTyping }`

Server to client:
- `receive_message` `{ id, roomId, text, user, createdAt }`
- `typing` `{ roomId, user, isTyping }`
- `online_users` `{ roomId, users }`
- `socket_error` `{ message }`

## APIs
### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Rooms
- `GET /api/rooms`
- `POST /api/rooms`
- `POST /api/rooms/:roomId/join`
- `GET /api/rooms/:roomId/messages?limit=50&before=ISO_DATE`

All room/message endpoints require `Authorization: Bearer <token>`.

## Interview CV Line (copy-ready)
Built a production-style real-time chat platform using MERN + Socket.io with JWT auth, room-based messaging, typing indicators, online presence tracking, MongoDB message history, protected REST APIs, validation, and rate limiting.
