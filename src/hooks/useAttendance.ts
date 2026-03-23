import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getMyAttendanceCount, getMyAttendances, submitAttendance } from '@/src/api/attendance';

export function useMyAttendances() {
  return useQuery({
    queryKey: ['attendance', 'me'],
    queryFn: getMyAttendances
  });
}

export function useMyAttendanceCount() {
  return useQuery({
    queryKey: ['attendance', 'me', 'count'],
    queryFn: getMyAttendanceCount
  });
}

export function useSubmitAttendance() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitAttendance,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    }
  });
}
