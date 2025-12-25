import { FormEvent, useState } from "react";
import { changePassword } from "../services/auth";
import { useNotification } from "../context/NotificationContext";
import { useAuthStore } from "../store/authStore";

export const ChangePasswordPage = () => {
  const { notify } = useNotification();
  const logout = useAuthStore((state) => state.logout);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!currentPassword || !newPassword) {
      notify("Veuillez remplir les champs", "error");
      return;
    }
    try {
      setLoading(true);
      await changePassword({ currentPassword, newPassword });
      notify("Mot de passe mis a jour", "success");
      setCurrentPassword("");
      setNewPassword("");
      logout();
    } catch (error) {
      notify(String(error), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <div className="form-card">
        <h2>Modifier mon mot de passe</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label className="full">
            Ancien mot de passe
            <input
              type="password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          <label className="full">
            Nouveau mot de passe
            <input
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              autoComplete="new-password"
            />
          </label>
          <div className="full">
            <button type="submit" disabled={loading}>
              {loading ? "Mise a jour..." : "Enregistrer"}
            </button>
          </div>
        </form>
        <p className="hint">Pour des raisons de securite, une nouvelle connexion est demandee apres modification.</p>
      </div>
    </section>
  );
};
