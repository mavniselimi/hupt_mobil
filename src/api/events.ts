import { api } from './client';
import type { EventItem } from '@/src/types/event';

export async function getAllEvents() {
  const { data } = await api.get<EventItem[]>('/api/events');
  return data;
}

export async function getEventById(id: number | string) {
  const { data } = await api.get<EventItem>(`/api/events/${id}`);
  return data;
}

export async function getMyRegisteredEvents() {
  const { data } = await api.get<EventItem[]>('/api/events/me/registered');
  return data;
}

export async function registerMeToEvent(id: number | string) {
  const { data } = await api.post<EventItem>(`/api/events/${id}/register/me`);
  return data;
}
