import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useNotification } from "../context/NotificationContext";

export const RequireAuth = () => {
  const token = useAuthStore((state) => state.token);
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const logout = useAuthStore((state) => state.logout);
  const { notify } = useNotification();

  useEffect(() => {
    if (!token) {
      return;
    }
    const expiryMs = expiresAt ? Date.parse(expiresAt) : NaN;
    if (Number.isFinite(expiryMs) && expiryMs <= Date.now()) {
      logout();
      notify("Session expirée, veuillez vous reconnecter", "error");
    }
  }, [token, expiresAt, logout, notify]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};
