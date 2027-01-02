import { useQuery, keepPreviousData } from "@tanstack/react-query";

import {
  getStaffAccounts,
  getStaffDepartments,
} from "../../services/staff/staff.mock.service";

export const staffKeys = {
  all: ["staff-accounts"],

  list: (params) => [...staffKeys.all, "list", params],

  departments: () => [...staffKeys.all, "departments"],
};

export function useStaffAccounts(params) {
  return useQuery({
    queryKey: staffKeys.list(params),
    queryFn: () => getStaffAccounts(params),
    placeholderData: keepPreviousData,
  });
}

export function useStaffDepartments() {
  return useQuery({
    queryKey: staffKeys.departments(),
    queryFn: getStaffDepartments,
    staleTime: Infinity,
  });
}
