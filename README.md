# Real-Time Chat App with Rooms

A full-stack **real-time chat application** built with the **MERN stack and Socket.IO**.  
Users can sign up, log in, create or join chat rooms, and send messages instantly with live updates.

The application uses **WebSockets for real-time communication**, **JWT for authentication**, and **MongoDB for message storage**.

---

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected routes for authenticated users
- Secure password handling

### Chat Rooms
- Create and join chat rooms
- View available rooms
- Load previous messages for each room

### Real-Time Messaging
- Instant messaging using **Socket.IO**
- Join/leave room events
- Live message broadcasting
- Online user presence
- Typing indicators

### Message Storage
Messages are stored in **MongoDB** with:
- sender
- room
- message text
- timestamps

### Security & Validation
- JWT middleware protection
- Request validation
- Rate limiting for API protection

---

# Tech Stack

### Frontend
- React
- Vite
- Axios
- Socket.IO Client
- Context API

### Backend
- Node.js
- Express.js
- Socket.IO
- MongoDB
- Mongoose
- JWT Authentication
- Joi Validation

---

# Project Structure

```
chat-app
│
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── api.js
│   │   ├── main.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   └── RoomList.jsx
│   │   └── pages/
│   │       ├── LoginPage.jsx
│   │       ├── RegisterPage.jsx
│   │       └── ChatPage.jsx
│
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── validate.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── messageRoutes.js
│   │   │   └── roomRoutes.js
│   │   ├── controllers/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Room.js
│   │   │   └── Message.js
│   │   ├── sockets/
│   │   │   └── chatSocket.js
│   │   ├── validators/
│   │   └── utils/
│   │       ├── asyncHandler.js
│   │       └── generateToken.js
│
└── README.md
```

---

# Installation

Clone the repository:

```bash
git clone https://github.com/itsaayush77/realtime-chat-app.git
cd realtime-chat-app
```

---

# Backend Setup

Navigate to the server folder:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

---

# Frontend Setup

Open a new terminal and run:

```bash
cd client
npm install
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

# API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
```

### Rooms

```
GET /api/rooms
POST /api/rooms
GET /api/rooms/:id/messages
```

### Messages

```
POST /api/messages
GET /api/messages/:roomId
```

---

# Socket Events

### Client → Server

```
join_room
send_message
typing
disconnect
```

### Server → Client

```
receive_message
user_joined
user_left
typing_indicator
```

---

# Real-Time Messaging Flow

1. User logs in and receives a JWT token.
2. Client connects to the Socket.IO server.
3. User joins a chat room.
4. Messages are sent via WebSocket.
5. Server broadcasts the message to all users in the room.
6. Messages are stored in MongoDB.

---

# Future Improvements

- Private direct messages
- File and image sharing
- Message read receipts
- Notifications
- Redis for scaling WebSockets
- Docker deployment

---

# Author

**Aayush Koirala**

