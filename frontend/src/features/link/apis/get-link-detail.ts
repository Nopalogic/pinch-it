import { queryOptions, useQuery } from "@tanstack/react-query";

import { axiosInstance } from "@/lib/axios";
import { QueryConfig } from "@/lib/react-query";

import { getLinkQueryKey } from "../constants/query-key";
import { Link } from "../types";

export const getLinkDetail = async (id: string): Promise<Link> => {
  const { data: response } = await axiosInstance.get(`/links/${id}`);
  return response.data;
};

const getLinkDetailQueryOptions = (id: string) => {
  return queryOptions({
    queryKey: getLinkQueryKey(id),
    queryFn: () => getLinkDetail(id),
  });
};

type UseGetLinkDetailParams = {
  linkId: string;
  queryConfig?: QueryConfig<typeof getLinkDetailQueryOptions>;
};

export const useGetLinkDetail = ({
  linkId,
  queryConfig,
}: UseGetLinkDetailParams) => {
  return useQuery({
    ...getLinkDetailQueryOptions(linkId),
    ...queryConfig,
  });
};
