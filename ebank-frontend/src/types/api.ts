export interface AuthResponse {
  token: string;
  expiresAt: string;
  profile: "CLIENT" | "AGENT_GUICHET";
  fullName: string;
  email: string;
}

export interface ClientPayload {
  firstName: string;
  lastName: string;
  identityNumber: string;
  birthDate: string;
  postalAddress: string;
  email: string;
}

export interface ClientResponse extends ClientPayload {
  id: string;
  generatedLogin: string;
}

export interface CreateAccountPayload {
  rib: string;
  clientIdentityNumber: string;
}

export interface CashOperationPayload {
  accountRib: string;
  amount: number;
  reason?: string;
}

export interface BankAccountResponse {
  id: string;
  rib: string;
  balance: number;
  status: "OUVERT" | "BLOQUE" | "CLOTURE";
  clientId: string;
  clientFullName: string;
}

export interface OperationSummary {
  id: string;
  label: string;
  type: "DEBIT" | "CREDIT";
  date: string;
  amount: number;
}

export interface AccountOverview {
  accountId: string;
  rib: string;
  balance: number;
  status: "OUVERT" | "BLOQUE" | "CLOTURE";
  recentOperations: OperationSummary[];
}

export interface DashboardResponse {
  clientName: string;
  accounts: AccountOverview[];
}

export interface PagedOperationResponse {
  operations: OperationSummary[];
  page: number;
  size: number;
  totalElements: number;
}

export interface TransferPayload {
  sourceAccountId: string;
  destinationRib: string;
  amount: number;
  reason: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}
