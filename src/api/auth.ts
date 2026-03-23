import { api } from './client';
import type { AuthResponse, LoginPayload, User } from '@/src/types/auth';

export async function login(payload: LoginPayload) {
  const { data } = await api.post<AuthResponse>('/api/auth/login', payload);
  return data;
}

export async function getMe() {
  const { data } = await api.get<User>('/api/auth/me');
  return data;
}
