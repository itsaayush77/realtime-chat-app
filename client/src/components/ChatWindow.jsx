import { useEffect, useRef, useState } from "react";

export default function ChatWindow({ room, messages, onlineUsers, typingUsers, onSend, onTyping }) {
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  if (!room) {
    return (
      <section className="panel chat-panel empty">
        <p>Select or create a room to start chatting.</p>
      </section>
    );
  }

  const submitMessage = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }

    onSend(trimmed);
    setInput("");
    onTyping(false);
  };

  return (
    <section className="panel chat-panel">
      <header className="chat-header">
        <div>
          <h2>{room.name}</h2>
          <p>{room.description}</p>
        </div>
        <div className="presence">
          <strong>Online:</strong>
          <span>{onlineUsers.map((u) => u.name).join(", ") || "No one"}</span>
        </div>
      </header>

      <div className="message-list" ref={listRef}>
        {messages.map((m) => (
          <article key={m.id || m._id} className="message-item">
            <div className="message-meta">
              <strong>{m.user?.name || "Unknown"}</strong>
              <time>{new Date(m.createdAt).toLocaleTimeString()}</time>
            </div>
            <p>{m.text}</p>
          </article>
        ))}
      </div>

      {typingUsers.length > 0 ? (
        <p className="typing-indicator">{typingUsers.map((u) => u.name).join(", ")} typing...</p>
      ) : (
        <p className="typing-indicator">&nbsp;</p>
      )}

      <form onSubmit={submitMessage} className="composer">
        <input
          placeholder="Write a message"
          value={input}
          onChange={(e) => {
            const next = e.target.value;
            setInput(next);
            onTyping(Boolean(next.trim()));
          }}
          maxLength={500}
        />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
