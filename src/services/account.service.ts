import { apiRequest } from "./api.client";
import type { AccountDetailsResponse } from "../Types/api.types";

export const accountService = {
  getDemoAccount(): Promise<AccountDetailsResponse> {
    return apiRequest<AccountDetailsResponse>("/accounts/demo", {
      method: "GET",
    });
  },

  getRealAccount(): Promise<AccountDetailsResponse> {
    return apiRequest<AccountDetailsResponse>("/accounts/real", {
      method: "GET",
    });
  },
};