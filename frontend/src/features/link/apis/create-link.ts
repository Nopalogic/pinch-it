import { useMutation } from "@tanstack/react-query";

import { axiosInstance } from "@/lib/axios";
import { MutationConfig, queryClient } from "@/lib/react-query";

import { getLinksQueryKey } from "../constants/query-key";
import { Link } from "../types";

export const createLink = async (
  payload: Pick<Link, "originalUrl" | "shortCode" | "title">,
): Promise<string> => {
  const { data: response } = await axiosInstance.post("/links", payload);
  return response.message;
};

type UseCreateLinkParams = {
  mutationConfig?: MutationConfig<typeof createLink>;
};

export const useCreateLink = ({ mutationConfig }: UseCreateLinkParams = {}) => {
  return useMutation({
    ...mutationConfig,
    mutationFn: createLink,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getLinksQueryKey() });
      mutationConfig?.onSuccess?.(data, variables, onMutateResult, context);
    },
  });
};
