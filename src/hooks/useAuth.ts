import { useState, useCallback } from "react";
import { authService } from "../services/auth.service";
import { ApiError } from "../services/api.client";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "../Types/api.types";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    authService.isAuthenticated()
  );
  const [user, setUser] = useState<Omit<AuthResponse, "token"> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (payload: LoginPayload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authService.login(payload);
      setUser({
        user_id: res.user_id,
        email: res.email,
        expires_in: res.expires_in,
      });
      setIsAuthenticated(true);
      return res;
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Login failed";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authService.register(payload);
      setUser({
        user_id: res.user_id,
        email: res.email,
        expires_in: res.expires_in,
      });
      setIsAuthenticated(true);
      return res;
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Registration failed";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    register,
    logout,
  };
}