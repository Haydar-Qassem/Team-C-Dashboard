import { useQuery } from "@tanstack/react-query";

import { getRequests } from "../../services/requests/requests.mock.service";

export function useRequests({
  page = 1,
  pageSize = 5,
  search = "",
  status = "all",
} = {}) {
  return useQuery({
    queryKey: ["requests", { page, pageSize, search, status }],
    queryFn: () =>
      getRequests({
        page,
        pageSize,
        search,
        status,
      }),
    placeholderData: (previousData) => previousData,
  });
}
