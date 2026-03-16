import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { io } from "socket.io-client";

import { API_URL, api } from "../api";
import RoomList from "../components/RoomList";
import ChatWindow from "../components/ChatWindow";

export default function ChatPage({ token, user, onLogout }) {
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [error, setError] = useState("");

  const socketRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const activeRoomRef = useRef(null);

  useEffect(() => {
    api
      .listRooms(token)
      .then((res) => setRooms(res.rooms))
      .catch((err) => setError(err.message));
  }, [token]);

  useEffect(() => {
    activeRoomRef.current = activeRoom;
  }, [activeRoom]);

  useEffect(() => {
    const socket = io(API_URL, {
      auth: { token }
    });

    socketRef.current = socket;

    socket.on("receive_message", (payload) => {
      if (payload.roomId === activeRoomRef.current?._id) {
        setMessages((prev) => [...prev, payload]);
      }
    });

    socket.on("online_users", ({ roomId, users }) => {
      if (roomId === activeRoomRef.current?._id) {
        setOnlineUsers(users);
      }
    });

    socket.on("typing", ({ roomId, user: typingUser, isTyping }) => {
      if (roomId !== activeRoomRef.current?._id || typingUser.id === user.id) {
        return;
      }

      setTypingUsers((prev) => {
        const exists = prev.some((u) => u.id === typingUser.id);
        if (isTyping && !exists) {
          return [...prev, typingUser];
        }
        if (!isTyping) {
          return prev.filter((u) => u.id !== typingUser.id);
        }
        return prev;
      });
    });

    socket.on("socket_error", ({ message }) => setError(message));

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      socket.disconnect();
    };
  }, [token, user.id]);

  const joinRoom = useCallback(
    async (room) => {
      setError("");
      await api.joinRoom(token, room._id);
      const history = await api.roomHistory(token, room._id, 50);
      setActiveRoom(room);
      activeRoomRef.current = room;
      setMessages(history.messages.map((m) => ({ ...m, id: m._id, roomId: room._id })));
      setOnlineUsers([]);
      setTypingUsers([]);
      socketRef.current?.emit("join_room", { roomId: room._id });
    },
    [token]
  );

  const createRoom = useCallback(
    async (payload) => {
      const res = await api.createRoom(token, payload);
      setRooms((prev) => [res.room, ...prev]);
      await joinRoom(res.room);
    },
    [token, joinRoom]
  );

  const sendMessage = (text) => {
    if (!activeRoom?._id) {
      return;
    }

    socketRef.current?.emit("send_message", {
      roomId: activeRoom._id,
      text
    });
  };

  const emitTyping = (isTyping) => {
    if (!activeRoom?._id) {
      return;
    }

    socketRef.current?.emit("typing", { roomId: activeRoom._id, isTyping });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    if (isTyping) {
      typingTimeoutRef.current = setTimeout(() => {
        socketRef.current?.emit("typing", { roomId: activeRoom._id, isTyping: false });
      }, 1200);
    }
  };

  const headerInfo = useMemo(() => `${user.name} (${user.email})`, [user]);

  return (
    <div className="chat-layout">
      <header className="topbar">
        <div>
          <h1>Real-Time Rooms Chat</h1>
          <p>{headerInfo}</p>
        </div>
        <button onClick={onLogout}>Logout</button>
      </header>

      {error ? <p className="error global-error">{error}</p> : null}

      <main className="main-grid">
        <RoomList rooms={rooms} activeRoomId={activeRoom?._id} onJoinRoom={joinRoom} onCreateRoom={createRoom} />
        <ChatWindow
          room={activeRoom}
          messages={messages}
          onlineUsers={onlineUsers}
          typingUsers={typingUsers}
          onSend={sendMessage}
          onTyping={emitTyping}
        />
      </main>
    </div>
  );
}
