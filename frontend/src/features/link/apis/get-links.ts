import { queryOptions, useQuery } from "@tanstack/react-query";

import { axiosInstance } from "@/lib/axios";
import { QueryConfig } from "@/lib/react-query";

import { getLinksQueryKey } from "../constants/query-key";
import { Link } from "../types";

export const getLinks = async (): Promise<Link[]> => {
  const { data: response } = await axiosInstance.get("/links");
  return response.data;
};

export const getLinksQueryOptions = () =>
  queryOptions({
    queryKey: getLinksQueryKey(),
    queryFn: getLinks,
  });

type UseGetLinksParams = {
  queryConfig?: QueryConfig<typeof getLinksQueryOptions>;
};

export const useGetLinks = (params: UseGetLinksParams = {}) => {
  return useQuery({
    ...getLinksQueryOptions(),
    ...params.queryConfig,
  });
};
