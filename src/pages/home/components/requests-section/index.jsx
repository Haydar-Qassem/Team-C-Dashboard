import { useState } from "react";
import { useNavigate } from "react-router-dom";

import RequestsTable from "../../../../components/requests-table";
import TablePagination from "../../../../components/tables/table-pagination";
import { downloadCsv } from "../../../../helpers/download-csv";
import PathConstants from "../../../../routes/pathConstants";
import RequestsToolbar from "../requests-toolbar";
import { RequestsPanel } from "./styles";

const statuses = ["pending", "info", "approved", "rejected"];
const pageSize = 5;

function RequestsSection({
  rows = [],
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchQueryChange,
  t,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const filters = [
    { key: "all", count: rows.length },
    ...statuses.map((key) => ({
      key,
      count: rows.filter((row) => row.status === key).length,
    })),
  ];

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const visiblePage = Math.min(currentPage, totalPages);
  const visibleRows = rows.slice(
    (visiblePage - 1) * pageSize,
    visiblePage * pageSize,
  );
  const firstRecord = rows.length ? (visiblePage - 1) * pageSize + 1 : 0;
  const lastRecord = Math.min(visiblePage * pageSize, rows.length);

  const reviewRequest = (request) => {
    navigate(
      PathConstants.REQUEST_DETAILS.replace(
        ":id",
        encodeURIComponent(request.id),
      ),
    );
  };

  const downloadRequests = () => {
    const headers = ["id", "applicant", "service", "date", "employee", "status"];

    downloadCsv("requests.csv", [
      headers.map((key) => t(`home.table.${key}`)),
      ...rows.map((row) => [
        row.id,
        row.name,
        row.service,
        row.date,
        row.employeeInitials || t("home.unassigned"),
        t(`home.status.${row.status}`),
      ]),
    ]);
  };

  return (
    <RequestsPanel>
      <RequestsToolbar
        filters={filters}
        statusFilter={statusFilter}
        onStatusFilterChange={onStatusFilterChange}
        searchQuery={searchQuery}
        onSearchQueryChange={onSearchQueryChange}
        onDownload={downloadRequests}
        isDownloadDisabled={rows.length === 0}
        t={t}
      />

      <RequestsTable
        requests={visibleRows}
        onReviewRequest={reviewRequest}
        t={t}
      />

      <TablePagination
        currentPage={visiblePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        summary={t("home.recordCount", {
          from: firstRecord,
          to: lastRecord,
          total: rows.length,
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
