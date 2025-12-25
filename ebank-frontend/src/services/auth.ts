import { api } from "./api";
import { AuthResponse, ChangePasswordPayload } from "../types/api";

export const login = async (username: string, password: string): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>("/api/auth/login", { username, password });
  return data;
};

export const changePassword = async (payload: ChangePasswordPayload): Promise<void> => {
  await api.post("/api/auth/change-password", payload);
};
