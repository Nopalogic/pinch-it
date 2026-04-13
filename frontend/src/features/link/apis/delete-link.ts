import { useMutation } from "@tanstack/react-query";

import { axiosInstance } from "@/lib/axios";
import { MutationConfig, queryClient } from "@/lib/react-query";

import { getLinkQueryKey, getLinksQueryKey } from "../constants/query-key";

export const deleteLink = async (id: string) => {
  const { data: response } = await axiosInstance.delete(`/links/${id}`);
  return response.message;
};

type UseDeleteLinkParams = {
  mutationConfig?: MutationConfig<typeof deleteLink>;
};

export const useDeleteLink = ({ mutationConfig }: UseDeleteLinkParams = {}) => {
  return useMutation({
    ...mutationConfig,
    mutationFn: deleteLink,
    onSuccess: (data, id, onMutateResult, context) => {
      queryClient.invalidateQueries({
        queryKey: getLinkQueryKey(id),
      });
      queryClient.invalidateQueries({
        queryKey: getLinksQueryKey(),
      });

      mutationConfig?.onSuccess?.(data, id, onMutateResult, context);
    },
  });
};
