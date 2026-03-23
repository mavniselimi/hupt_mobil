import { api } from './client';
import type { SessionItem } from '@/src/types/session';

export async function getActiveSessions() {
  const { data } = await api.get<SessionItem[]>('/api/sessions/active');
  return data;
}

export async function getSessionsByEvent(eventId: number | string) {
  const { data } = await api.get<SessionItem[]>(`/api/sessions/event/${eventId}`);
  return data;
}
