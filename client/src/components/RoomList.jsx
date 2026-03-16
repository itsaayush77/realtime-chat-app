import { useMemo, useState } from "react";

export default function RoomList({ rooms, activeRoomId, onJoinRoom, onCreateRoom }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const sortedRooms = useMemo(() => [...rooms].sort((a, b) => a.name.localeCompare(b.name)), [rooms]);

  const submitRoom = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Room name is required");
      return;
    }

    try {
      await onCreateRoom({ name: name.trim(), description: description.trim() });
      setName("");
      setDescription("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <aside className="panel rooms-panel">
      <h2>Rooms</h2>
      <form onSubmit={submitRoom} className="room-form">
        <input placeholder="Room name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} required />
        <input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={160}
        />
        <button type="submit">Create Room</button>
        {error ? <p className="error">{error}</p> : null}
      </form>

      <ul className="room-list">
        {sortedRooms.map((room) => (
          <li key={room._id}>
            <button
              className={room._id === activeRoomId ? "room-btn active" : "room-btn"}
              onClick={() => onJoinRoom(room)}
            >
              <span>{room.name}</span>
              <small>{room.description}</small>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
