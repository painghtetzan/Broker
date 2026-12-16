import { useState, useEffect, useCallback } from "react";
import { accountService } from "../services/account.service";
import { ApiError } from "../services/api.client";
import type { AccountDetailsResponse } from "../Types/api.types";

export type ActiveAccountType = "demo" | "real";

export function useAccount(initialType: ActiveAccountType = "demo") {
  const [accountType, setAccountType] = useState<ActiveAccountType>(initialType);
  const [data, setData] = useState<AccountDetailsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAccount = useCallback(async (type: ActiveAccountType) => {
    setLoading(true);
    setError(null);
    try {
      const res =
        type === "real"
          ? await accountService.getRealAccount()
          : await accountService.getDemoAccount();
      setData(res);
    } catch (err) {
      const msg =
        err instanceof ApiError ? err.message : "Failed to load account";
      setError(msg);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res =
          accountType === "real"
            ? await accountService.getRealAccount()
            : await accountService.getDemoAccount();
        if (!cancelled) {
          setData(res);
        }
      } catch (err) {
        if (!cancelled) {
          const msg =
            err instanceof ApiError ? err.message : "Failed to load account";
          setError(msg);
          setData(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [accountType]);

  const refresh = useCallback(() => {
    return fetchAccount(accountType);
  }, [accountType, fetchAccount]);

  return {
    accountType,
    setAccountType,
    account: data?.account ?? null,
    cashBalances: data?.cash_balances ?? [],
    positions: data?.positions ?? [],
    loading,
    error,
    refresh,
  };
}