import { useMutation } from "@tanstack/react-query";

import { axiosInstance } from "@/lib/axios";
import { MutationConfig, queryClient } from "@/lib/react-query";

import { getLinkQueryKey, getLinksQueryKey } from "../constants/query-key";
import { Link } from "../types";

export const updateLink = async ({
  id,
  ...payload
}: Pick<
  Link,
  "id" | "originalUrl" | "shortCode" | "title"
>): Promise<string> => {
  const { data: response } = await axiosInstance.patch(`/links/${id}`, payload);
  return response.message;
};

type UseUpdateLinkParams = {
  mutationConfig?: MutationConfig<typeof updateLink>;
};

export const useUpdateLink = ({ mutationConfig }: UseUpdateLinkParams = {}) => {
  return useMutation({
    ...mutationConfig,
    mutationFn: updateLink,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({
        queryKey: getLinkQueryKey(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: getLinksQueryKey() });

      mutationConfig?.onSuccess?.(data, variables, onMutateResult, context);
    },
  });
};
