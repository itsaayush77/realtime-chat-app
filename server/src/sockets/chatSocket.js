import jwt from "jsonwebtoken";
import Message from "../models/Message.js";
import Room from "../models/Room.js";
import User from "../models/User.js";

const socketMessageCounters = new Map();
const roomPresence = new Map();

const SOCKET_WINDOW_MS = 10000;
const SOCKET_MESSAGE_LIMIT = 8;

const getCounterKey = (socket) => `${socket.user.id}:${Math.floor(Date.now() / SOCKET_WINDOW_MS)}`;

const canSendMessage = (socket) => {
  const key = getCounterKey(socket);
  const used = socketMessageCounters.get(key) || 0;

  if (used >= SOCKET_MESSAGE_LIMIT) {
    return false;
  }

  socketMessageCounters.set(key, used + 1);
  return true;
};

const isValidMessage = (text) => {
  return typeof text === "string" && text.trim().length > 0 && text.trim().length <= 500;
};

const addToPresence = (roomId, user) => {
  if (!roomPresence.has(roomId)) {
    roomPresence.set(roomId, new Map());
  }

  roomPresence.get(roomId).set(user.id, user.name);
};

const removeFromPresence = (roomId, userId) => {
  if (!roomPresence.has(roomId)) {
    return;
  }

  const roomUsers = roomPresence.get(roomId);
  roomUsers.delete(userId);

  if (roomUsers.size === 0) {
    roomPresence.delete(roomId);
  }
};

const presencePayload = (roomId) => {
  const usersMap = roomPresence.get(roomId) || new Map();
  return Array.from(usersMap.entries()).map(([id, name]) => ({ id, name }));
};

export const attachSocketHandlers = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) {
        return next(new Error("Unauthorized"));
      }

      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(payload.sub).select("_id name");
      if (!user) {
        return next(new Error("Unauthorized"));
      }

      socket.user = { id: user._id.toString(), name: user.name };
      next();
    } catch (_error) {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    socket.data.joinedRooms = new Set();

    socket.on("join_room", async ({ roomId }) => {
      if (!roomId) {
        socket.emit("socket_error", { message: "roomId is required" });
        return;
      }

      const room = await Room.findById(roomId);
      if (!room) {
        socket.emit("socket_error", { message: "Room not found" });
        return;
      }

      const isMember = room.members.some((id) => id.toString() === socket.user.id);
      if (!isMember) {
        room.members.push(socket.user.id);
        await room.save();
      }

      socket.join(roomId);
      socket.data.joinedRooms.add(roomId);
      addToPresence(roomId, socket.user);

      io.to(roomId).emit("online_users", {
        roomId,
        users: presencePayload(roomId)
      });
    });

    socket.on("typing", ({ roomId, isTyping }) => {
      if (!roomId || !socket.data.joinedRooms.has(roomId)) {
        return;
      }

      socket.to(roomId).emit("typing", {
        roomId,
        user: socket.user,
        isTyping: Boolean(isTyping)
      });
    });

    socket.on("send_message", async ({ roomId, text }) => {
      if (!roomId || !socket.data.joinedRooms.has(roomId)) {
        socket.emit("socket_error", { message: "Join room before messaging" });
        return;
      }

      if (!canSendMessage(socket)) {
        socket.emit("socket_error", { message: "Too many messages. Slow down." });
        return;
      }

      if (!isValidMessage(text)) {
        socket.emit("socket_error", { message: "Message must be 1-500 chars" });
        return;
      }

      const message = await Message.create({
        room: roomId,
        user: socket.user.id,
        text: text.trim()
      });

      const messagePayload = {
        id: message._id,
        roomId,
        text: message.text,
        user: socket.user,
        createdAt: message.createdAt
      };

      io.to(roomId).emit("receive_message", messagePayload);
    });

    socket.on("disconnect", () => {
      for (const roomId of socket.data.joinedRooms || []) {
        removeFromPresence(roomId, socket.user.id);
        io.to(roomId).emit("online_users", {
          roomId,
          users: presencePayload(roomId)
        });
      }
    });
  });
};
