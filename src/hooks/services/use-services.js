import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createService,
  getServices,
  toggleServiceStatus,
  updateService,
} from "../../services/services/services.mock.service";

export function useServices({ search = "" } = {}) {
  const queryClient = useQueryClient();

  const servicesQuery = useQuery({
    queryKey: ["services", { search }],
    queryFn: () => getServices({ search }),
    placeholderData: (previousData) => previousData,
  });

  const saveMutation = useMutation({
    mutationFn: ({ service, isNew }) =>
      isNew ? createService(service) : updateService(service.id, service),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["services"],
      });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: toggleServiceStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["services"],
      });
    },
  });

  return {
    ...servicesQuery,

    saveService: saveMutation.mutateAsync,
    isSaving: saveMutation.isPending,

    toggleServiceStatus: toggleMutation.mutateAsync,
    isTogglingStatus: toggleMutation.isPending,
  };
}
