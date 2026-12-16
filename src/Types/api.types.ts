export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user_id: string;
  email: string;
  expires_in: number;
}

export interface AccountDto {
  id: string;
  user_id: string;
  account_type: "demo" | "real" | "unspecified";
  created_at: string | null;
  updated_at: string | null;
}

export interface CashBalanceDto {
  id: string;
  account_id: string;
  currency: "USD" | "SGD" | "UNSPECIFIED";
  balance_minor: number;
  available_minor: number;
  reserved_minor: number;
  updated_at: string | null;
}

export interface PositionDto {
  id: string;
  account_id: string;
  symbol: string;
  asset_type: "STOCK" | "ETF" | "CRYPTO" | "FOREX" | "COMMODITY" | "UNSPECIFIED";
  currency: "USD" | "SGD" | "UNSPECIFIED";
  quantity: string;
  reserved_quantity: string;
  avg_entry_price_minor: number;
  updated_at: string | null;
}

export interface AccountDetailsResponse {
  account: AccountDto;
  cash_balances: CashBalanceDto[];
  positions: PositionDto[];
}