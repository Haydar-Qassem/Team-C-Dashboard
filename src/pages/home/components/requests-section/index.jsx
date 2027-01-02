import { useState } from "react";
import { useNavigate } from "react-router-dom";

import RequestsTable from "../../../../components/requests-table";
import TablePagination from "../../../../components/tables/table-pagination";
import { downloadCsv } from "../../../../helpers/download-csv";
import { useRequests } from "../../../../hooks/requests/use-requests";
import PathConstants from "../../../../routes/pathConstants";
import RequestsToolbar from "../requests-toolbar";

import { RequestsPanel } from "./styles";

const pageSize = 5;

function RequestsSection({
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchQueryChange,
  t,
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isRefetchError,
    refetch,
  } = useRequests({
    page: currentPage,
    pageSize,
    search: searchQuery,
    status: statusFilter,
  });

  const requests = data?.results ?? [];

  const totalPages = data?.total_pages ?? 0;
  const totalCount = data?.count ?? 0;

  const filters = [
    { key: "all", count: data?.status_counts?.all ?? 0 },
    {
      key: "pending",
      count: data?.status_counts?.pending ?? 0,
    },
    {
      key: "info",
      count: data?.status_counts?.info ?? 0,
    },
    {
      key: "approved",
      count: data?.status_counts?.approved ?? 0,
    },
    {
      key: "rejected",
      count: data?.status_counts?.rejected ?? 0,
    },
  ];

  const reviewRequest = (request) => {
    navigate(
      PathConstants.REQUEST_DETAILS.replace(
        ":id",
        encodeURIComponent(request.id),
      ),
    );
  };

  const handleStatusFilterChange = (status) => {
    setCurrentPage(1);
    onStatusFilterChange(status);
  };

  const handleSearchQueryChange = (query) => {
    setCurrentPage(1);
    onSearchQueryChange(query);
  };

  const clearFilters = () => {
    handleSearchQueryChange("");
    handleStatusFilterChange("all");
  };

  const downloadRequests = () => {
    const headers = [
      "id",
      "applicant",
      "service",
      "date",
      "employee",
      "status",
    ];

    downloadCsv("requests.csv", [
      headers.map((key) => t(`home.table.${key}`)),
      ...requests.map((row) => [
        row.id,
        row.name,
        row.service,
        row.date,
        row.employeeInitials || t("home.unassigned"),
        t(`home.status.${row.status}`),
      ]),
    ]);
  };

  const firstRecord = totalCount ? (currentPage - 1) * pageSize + 1 : 0;

  const lastRecord = Math.min(currentPage * pageSize, totalCount);

  return (
    <RequestsPanel>
      <RequestsToolbar
        filters={filters}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
        onDownload={downloadRequests}
        isDownloadDisabled={totalCount === 0 || isPending}
        t={t}
      />

      <RequestsTable
        requests={requests}
        loading={isPending}
        error={isError ? error : null}
        refreshing={isFetching && !isPending}
        refreshError={isRefetchError ? error : null}
        onRetry={refetch}
        hasActiveFilters={Boolean(searchQuery || statusFilter !== "all")}
        onReviewRequest={reviewRequest}
        onClearFilters={clearFilters}
        t={t}
      />

      <TablePagination
        currentPage={data?.page ?? currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        summary={t("home.recordCount", {
          from: firstRecord,
          to: lastRecord,
          total: totalCount,
        })}
        ariaLabel={t("home.pagination")}
        previousLabel={t("home.previousPage")}
        nextLabel={t("home.nextPage")}
        getPageLabel={(page) => t("home.pageNumber", { page })}
      />
    </RequestsPanel>
  );
}

export default RequestsSection;
