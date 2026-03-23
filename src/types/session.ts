export type SessionItem = {
  id: number;
  title: string;
  description?: string;
  speaker?: string;
  startTime?: string;
  endTime?: string;
  attendanceEnabled?: boolean;
  isActive?: boolean;
  qrKey?: string;
  eventId?: number;
};
