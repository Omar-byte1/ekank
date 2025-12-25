import { api } from "./api";
import {
  BankAccountResponse,
  CashOperationPayload,
  ClientPayload,
  ClientResponse,
  CreateAccountPayload
} from "../types/api";

export const createClient = async (payload: ClientPayload): Promise<ClientResponse> => {
  const { data } = await api.post<ClientResponse>("/api/clients", payload);
  return data;
};

export const createAccount = async (payload: CreateAccountPayload): Promise<BankAccountResponse> => {
  const { data } = await api.post<BankAccountResponse>("/api/accounts", payload);
  return data;
};

export const fetchClients = async (): Promise<ClientResponse[]> => {
  const { data } = await api.get<ClientResponse[]>("/api/clients");
  return data;
};

export const fetchClientById = async (clientId: string): Promise<ClientResponse> => {
  const { data } = await api.get<ClientResponse>(`/api/clients/${clientId}`);
  return data;
};

export const depositToAccount = async (payload: CashOperationPayload): Promise<BankAccountResponse> => {
  const { data } = await api.post<BankAccountResponse>("/api/agent/cash/deposit", payload);
  return data;
};

export const withdrawFromAccount = async (payload: CashOperationPayload): Promise<BankAccountResponse> => {
  const { data } = await api.post<BankAccountResponse>("/api/agent/cash/withdraw", payload);
  return data;
};
