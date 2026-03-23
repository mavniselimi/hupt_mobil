import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getAllEvents, getMyRegisteredEvents, registerMeToEvent } from '@/src/api/events';

export function useEvents() {
  return useQuery({
    queryKey: ['events'],
    queryFn: getAllEvents
  });
}

export function useMyRegisteredEvents() {
  return useQuery({
    queryKey: ['my-registered-events'],
    queryFn: getMyRegisteredEvents
  });
}

export function useRegisterEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => registerMeToEvent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['my-registered-events'] });
    }
  });
}
