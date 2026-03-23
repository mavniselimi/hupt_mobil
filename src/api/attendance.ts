import { api } from './client';
import type { AttendanceCount, AttendanceItem } from '@/src/types/attendance';

export async function getMyAttendances() {
  const { data } = await api.get<AttendanceItem[]>('/api/attendance/me');
  return data;
}

export async function getMyAttendanceCount() {
  const { data } = await api.get<AttendanceCount>('/api/attendance/me/count');
  return data;
}

export async function submitAttendance(payload: { sessionId: number; qrKey: string }) {
  const { data } = await api.post<AttendanceItem>('/api/attendance/submit', payload);
  return data;
}
