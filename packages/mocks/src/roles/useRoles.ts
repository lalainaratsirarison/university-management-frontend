import { useQuery, useQueryClient } from "@tanstack/react-query";
import { mockRoles } from "./mockRoles";

const rolesKey = ["admin", "demo", "roles"] as const;

export function useRoles() {
  return useQuery({ queryKey: rolesKey, queryFn: mockRoles.list, retry: false });
}

export function useRefreshRoles() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: rolesKey });
}
