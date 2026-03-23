export type AttendanceItem = {
  id: number;
  userId?: number;
  sessionId?: number;
  attendedAt?: string;
};

export type AttendanceCount = {
  userId?: number;
  sessionId?: number;
  count: number;
};
