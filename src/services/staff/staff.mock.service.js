import staffAccounts, {
  staffDepartments,
} from "../../mock-data/staff-accounts-page";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const normalizeSearch = (value = "") =>
  String(value).normalize("NFKC").replace(/\s+/g, "").toLocaleLowerCase();

const buildPageUrl = (page, params) => {
  const query = new URLSearchParams();

  if (params.search) query.set("search", params.search);
  if (params.role) query.set("role", params.role);
  if (params.status) query.set("status", params.status);

  if (params.departmentId) {
    query.set("department_id", params.departmentId);
  }

  query.set("page", String(page));
  query.set("page_size", String(params.pageSize));

  return `/api/v1/manage/staff/?${query.toString()}`;
};

export const getStaffAccounts = async ({
  page = 1,
  pageSize = 20,
  search = "",
  role = "",
  status = "",
  departmentId = "",
} = {}) => {
  await delay(500);

  // comment out this line to test error state
  // throw Object.assign(new Error(), { response: { status: 503 } });

  const normalizedQuery = normalizeSearch(search);

  // 1. Search
  let filteredAccounts = staffAccounts.filter((account) => {
    if (!normalizedQuery) return true;

    const searchableFields = [
      account.first_name,
      account.last_name,
      account.email,
      account.phone,
    ];

    return searchableFields.some((field) =>
      normalizeSearch(field).includes(normalizedQuery),
    );
  });

  // 2. Role filtering
  if (role) {
    filteredAccounts = filteredAccounts.filter(
      (account) => account.role === role,
    );
  }

  // 3. Status filtering
  if (status) {
    const isActive = status === "active";

    filteredAccounts = filteredAccounts.filter(
      (account) => account.is_active === isActive,
    );
  }

  // 4. Department filtering
  if (departmentId) {
    filteredAccounts = filteredAccounts.filter(
      (account) => account.department.id === departmentId,
    );
  }

  // 5. Alphabetical ordering
  filteredAccounts.sort((a, b) => {
    const firstNameComparison = a.first_name.localeCompare(b.first_name, "en", {
      sensitivity: "base",
    });

    if (firstNameComparison !== 0) {
      return firstNameComparison;
    }

    return a.last_name.localeCompare(b.last_name, "en", {
      sensitivity: "base",
    });
  });

  // 6. Pagination
  const count = filteredAccounts.length;
  const totalPages = Math.ceil(count / pageSize);

  const safePage = Math.max(1, Math.min(page, Math.max(totalPages, 1)));

  const startIndex = (safePage - 1) * pageSize;

  const results = filteredAccounts.slice(startIndex, startIndex + pageSize);
  // const results = null;

  return {
    count,
    page: safePage,
    page_size: pageSize,
    total_pages: totalPages,

    next:
      safePage < totalPages
        ? buildPageUrl(safePage + 1, {
            search,
            role,
            status,
            departmentId,
            pageSize,
          })
        : null,

    previous:
      safePage > 1
        ? buildPageUrl(safePage - 1, {
            search,
            role,
            status,
            departmentId,
            pageSize,
          })
        : null,

    results,
  };
};

// Mock implementation of DEPT-02
export const getStaffDepartments = async () => {
  await delay(300);

  return {
    departments: staffDepartments,
  };
};
