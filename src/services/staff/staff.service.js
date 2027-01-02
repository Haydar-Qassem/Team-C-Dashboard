import environment from "../../environment";
import apiClient from "../api/http.service";

export const getStaffAccounts = async (params = {}) => {
  const response = await apiClient.get(environment.staff, {
    params: {
      search: params.search || undefined,
      role: params.role || undefined,
      status: params.status || undefined,
      department_id: params.departmentId || undefined,
      page: params.page || 1,
      page_size: params.pageSize || 20,
    },
  });

  return response.data.data;
};
