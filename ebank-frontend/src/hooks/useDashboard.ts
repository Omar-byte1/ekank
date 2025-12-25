import { useCallback, useEffect, useState } from "react";
import { fetchDashboard } from "../services/client";
import { AccountOverview, DashboardResponse } from "../types/api";
import { useNotification } from "../context/NotificationContext";

interface DashboardState {
  loading: boolean;
  data?: DashboardResponse;
  error?: string;
}

export const useDashboard = () => {
  const [state, setState] = useState<DashboardState>({ loading: true });
  const { notify } = useNotification();

  const load = useCallback(async () => {
    setState({ loading: true });
    try {
      const data = await fetchDashboard();
      setState({ loading: false, data });
    } catch (error) {
      const message = typeof error === "string" ? error : "Impossible de charger le tableau de bord";
      setState({ loading: false, error: message });
      notify(message, "error");
    }
  }, [notify]);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    ...state,
    refresh: load,
    accounts: state.data?.accounts ?? []
  };
};

export const findAccount = (accounts: AccountOverview[], accountId?: string) =>
  accounts.find((account) => account.accountId === accountId);
