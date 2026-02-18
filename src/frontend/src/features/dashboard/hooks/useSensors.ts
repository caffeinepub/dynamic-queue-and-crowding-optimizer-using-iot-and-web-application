import { useQuery } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import { getAllSensors } from '../services/sensorsApi';

export function useSensors() {
  const { actor, isFetching: isActorFetching } = useActor();

  return useQuery({
    queryKey: ['sensors'],
    queryFn: async () => {
      if (!actor) return [];
      return getAllSensors(actor);
    },
    enabled: !!actor && !isActorFetching,
    refetchInterval: 5000, // Auto-refresh every 5 seconds
    staleTime: 4000,
  });
}
