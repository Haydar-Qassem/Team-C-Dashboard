import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getStaffAccounts } from "../../services/staff/staff.service";

export const staffKeys = {
  all: ["staff-accounts"],

  list: (params) => [...staffKeys.all, "list", params],
};

export function useStaffAccounts(params) {
  return useQuery({
    queryKey: staffKeys.list(params),

    queryFn: () => getStaffAccounts(params),

    placeholderData: keepPreviousData,
  });
}
