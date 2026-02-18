import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import { populateSampleContacts } from '../services/contactsApi';

export function useContacts() {
  const { actor, isFetching: isActorFetching } = useActor();
  const queryClient = useQueryClient();

  const contactsQuery = useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      if (!actor) return [];
      return populateSampleContacts(actor);
    },
    enabled: !!actor && !isActorFetching,
  });

  const importMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return populateSampleContacts(actor);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['contacts'], data);
    },
  });

  return {
    contacts: contactsQuery.data,
    isLoading: contactsQuery.isLoading,
    isError: contactsQuery.isError,
    error: contactsQuery.error,
    importContacts: importMutation.mutateAsync,
    isImporting: importMutation.isPending,
  };
}
