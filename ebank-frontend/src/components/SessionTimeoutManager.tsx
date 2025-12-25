import { useEffect, useRef } from "react";
import { useAuthStore } from "../store/authStore";
import { useNotification } from "../context/NotificationContext";

const SessionTimeoutManager = () => {
  const token = useAuthStore((state) => state.token);
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const logout = useAuthStore((state) => state.logout);
  const { notify } = useNotification();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!token) {
      return;
    }

    const expiryMs = expiresAt ? Date.parse(expiresAt) : NaN;
    const timeLeft = Number.isFinite(expiryMs) ? expiryMs - Date.now() : 0;

    if (timeLeft <= 0) {
      logout();
      notify("Session expirée, veuillez vous reconnecter", "error");
      return;
    }

    timerRef.current = window.setTimeout(() => {
      logout();
      notify("Session expirée, veuillez vous reconnecter", "error");
      timerRef.current = null;
    }, timeLeft);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [token, expiresAt, logout, notify]);

  return null;
};

export default SessionTimeoutManager;
