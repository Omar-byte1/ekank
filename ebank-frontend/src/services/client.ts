import { api } from "./api";
import { DashboardResponse, PagedOperationResponse, TransferPayload } from "../types/api";

export const fetchDashboard = async (): Promise<DashboardResponse> => {
  const { data } = await api.get<DashboardResponse>("/api/accounts/dashboard");
  return data;
};

export const fetchOperations = async (
  accountId: string,
  page: number,
  size: number
): Promise<PagedOperationResponse> => {
  const { data } = await api.get<PagedOperationResponse>(`/api/accounts/${accountId}/operations`, {
    params: { page, size }
  });
  return data;
};

export const submitTransfer = async (payload: TransferPayload): Promise<void> => {
  await api.post("/api/transfers", payload);
};
