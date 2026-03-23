import { useQuery } from '@tanstack/react-query';
import { getMe } from '@/src/api/auth';
import { useAuthStore } from '@/src/store/authStore';

export function useCurrentUser() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['me'],
    queryFn: getMe,
    enabled: !!token
  });
}
