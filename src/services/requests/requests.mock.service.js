import { requestsData } from "../../mock-data/requests-table";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const getRequests = async ({
  page = 1,
  pageSize = 5,
  search = "",
  status = "all",
} = {}) => {
  await delay(800);

  // comment out this line to test error state
  // throw Object.assign(new Error(), { response: { status: 503 } });

  // Search
  const searchedRequests = requestsData.filter((request) => {
    const query = search.trim().toLowerCase();

    if (!query) return true;

    return (
      request.name.toLowerCase().includes(query) ||
      request.service.toLowerCase().includes(query) ||
      request.id.toLowerCase().includes(query)
    );
  });

  // Status filter counts (based on search, before status filtering)
  const statusCounts = {
    all: searchedRequests.length,
    pending: 0,
    info: 0,
    approved: 0,
    rejected: 0,
  };

  searchedRequests.forEach((request) => {
    statusCounts[request.status] += 1;
  });

  // Status filtering
  const filteredRequests =
    status === "all"
      ? searchedRequests
      : searchedRequests.filter((request) => request.status === status);

  // Pagination
  const count = filteredRequests.length;
  const totalPages = Math.ceil(count / pageSize);

  const safePage = Math.max(1, Math.min(page, Math.max(totalPages, 1)));

  const startIndex = (safePage - 1) * pageSize;

  const results = filteredRequests.slice(startIndex, startIndex + pageSize);

  return {
    count,
    page: safePage,
    page_size: pageSize,
    total_pages: totalPages,
    next: safePage < totalPages ? safePage + 1 : null,
    previous: safePage > 1 ? safePage - 1 : null,
    results,

    // Temporary mock field; not confirmed by Requests API contract.
    status_counts: statusCounts,
  };
};
