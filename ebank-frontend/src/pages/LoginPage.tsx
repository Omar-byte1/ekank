import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginRequest } from "../services/auth";
import { useAuthStore } from "../store/authStore";
import { useNotification } from "../context/NotificationContext";

export const LoginPage = () => {
  const navigate = useNavigate();
  const notify = useNotification();
  const login = useAuthStore((state) => state.login);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [helpVisible, setHelpVisible] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!username || !password) {
      notify.notify("Identifiants requis", "error");
      return;
    }
    try {
      setLoading(true);
      const response = await loginRequest(username, password);
      login(response);
      notify.notify("Connexion reussie", "success");
      navigate(response.profile === "AGENT_GUICHET" ? "/agent" : "/dashboard", { replace: true });
    } catch (error) {
      notify.notify(String(error), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page" style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div className="auth-card" style={{ padding: "2rem", borderRadius: "8px", boxShadow: "0 0 10px #ccc", width: "320px", position: "relative" }}>
        <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}> eBank Omar et Adam</h1>
        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", marginBottom: "1rem" }}>
            Identifiant
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Email ou login"
              autoComplete="username"
              style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem", boxSizing: "border-box" }}
            />
          </label>
          <label style={{ display: "block", marginBottom: "1rem", position: "relative" }}>
            Mot de passe
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              style={{ width: "100%", padding: "0.5rem 2.5rem 0.5rem 0.5rem", marginTop: "0.25rem", boxSizing: "border-box" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "0.5rem",
                top: "70%",
                transform: "translateY(-50%)",
                border: "none",
                background: "none",
                cursor: "pointer",
                padding: "0",
                fontSize: "1.25rem",
                userSelect: "none"
              }}
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </label>
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.75rem",
              backgroundColor: "#4f46e5",
              color: "white",
              fontWeight: "bold",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <div style={{ marginTop: "1rem", textAlign: "center" }}>
          <button
            type="button"
            onClick={() => setHelpVisible(!helpVisible)}
            style={{ background: "none", border: "none", color: "#4f46e5", cursor: "pointer", textDecoration: "underline", fontWeight: "bold" }}
          >
            Help Center
          </button>
        </div>

        {helpVisible && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              marginTop: "0.5rem",
              padding: "1rem",
              width: "280px",
              backgroundColor: "white",
              boxShadow: "0 0 10px rgba(0,0,0,0.2)",
              borderRadius: "8px",
              zIndex: 1000,
              textAlign: "left"
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: "0.5rem" }}>Bank Help Center</h2>
            <p>For assistance, contact our agents:</p>
            <ul style={{ paddingLeft: "1rem" }}>
              <li>Agent 1: +33 1 23 45 67 89</li>
              <li>Agent 2: +33 1 98 76 54 32</li>
              <li>Agent 3: +33 6 12 34 56 78</li>
            </ul>
            <p>Bank hours: Mon-Fri 9:00 AM - 6:00 PM</p>
          </div>
        )}
      </div>
    </section>
  );
};
