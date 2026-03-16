import { useState } from "react";
import { useAuth } from "./context/AuthContext";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ChatPage from "./pages/ChatPage";

export default function App() {
  const { loading, isAuthenticated, user, token, saveSession, logout } = useAuth();
  const [authMode, setAuthMode] = useState("login");

  if (loading) {
    return <div className="center-screen">Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="center-screen">
        {authMode === "login" ? (
          <LoginPage onLoggedIn={({ token: t, user: u }) => saveSession(t, u)} switchToRegister={() => setAuthMode("register")} />
        ) : (
          <RegisterPage
            onRegistered={({ token: t, user: u }) => saveSession(t, u)}
            switchToLogin={() => setAuthMode("login")}
          />
        )}
      </div>
    );
  }

  return <ChatPage token={token} user={user} onLogout={logout} />;
}
