import { useQuery, useQueryClient } from "@tanstack/react-query";
import { mockSessions } from "./mockSessions";

const sessionsKey = ["admin", "demo", "sessions"] as const;

export function useSessions() {
  return useQuery({ queryKey: sessionsKey, queryFn: mockSessions.list, staleTime: 0, retry: false });
}

export function useRefreshSessions() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: sessionsKey });
}
