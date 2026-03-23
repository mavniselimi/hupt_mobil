import { useQuery } from '@tanstack/react-query';
import { getActiveSessions, getSessionsByEvent } from '@/src/api/sessions';

export function useActiveSessions() {
  return useQuery({
    queryKey: ['sessions', 'active'],
    queryFn: getActiveSessions
  });
}

export function useSessionsByEvent(eventId: number) {
  return useQuery({
    queryKey: ['sessions', 'event', eventId],
    queryFn: () => getSessionsByEvent(eventId),
    enabled: Number.isFinite(eventId)
  });
}
