const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const request = async (path, { method = "GET", body, token } = {}) => {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: body ? JSON.stringify(body) : undefined
    });
  } catch (_error) {
    throw new Error(`Cannot reach API server at ${API_URL}. Make sure backend is running.`);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const api = {
  register: (payload) => request("/api/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/api/auth/login", { method: "POST", body: payload }),
  me: (token) => request("/api/auth/me", { token }),
  listRooms: (token) => request("/api/rooms", { token }),
  createRoom: (token, payload) => request("/api/rooms", { method: "POST", token, body: payload }),
  joinRoom: (token, roomId) => request(`/api/rooms/${roomId}/join`, { method: "POST", token }),
  roomHistory: (token, roomId, limit = 50) => request(`/api/rooms/${roomId}/messages?limit=${limit}`, { token })
};

export { API_URL };
