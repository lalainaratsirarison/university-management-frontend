import { useQuery, useQueryClient } from "@tanstack/react-query";
import { mockAudit } from "./mockAudit";

const auditKey = ["admin", "demo", "audit"] as const;

export function useAudit() {
  return useQuery({ queryKey: auditKey, queryFn: mockAudit.list, staleTime: 0, retry: false });
}

export function useRefreshAudit() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: auditKey });
}
