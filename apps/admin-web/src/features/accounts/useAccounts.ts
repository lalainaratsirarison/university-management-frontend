import { useQuery, useQueryClient } from "@tanstack/react-query";
import { mockAccounts } from "./mockAccounts";

const accountsKey = ["admin", "demo", "accounts"] as const;

export function useAccounts() {
  return useQuery({ queryKey: accountsKey, queryFn: mockAccounts.list, retry: false });
}

export function useRefreshAccounts() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: accountsKey });
}
