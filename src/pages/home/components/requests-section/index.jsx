import { useState } from "react";
import {
  FiArrowLeft,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiSearch,
  FiX,
} from "react-icons/fi";
import Avatar from "../../../../components/common/Avatar";
import StatusBadge from "../../../../components/common/StatusBadge";
import { STATUS } from "../../../../constants/Statuses";
import {
  ApplicantEmail,
  ApplicantInfo,
  ApplicantName,
  DateFilter,
  DateSelect,
  DetailsDialog,
  DetailsOverlay,
  DialogClose,
  DownloadButton,
  EmptyState,
  FilterButton,
  PageNumber,
  Pagination,
  RecordCount,
  RequestRow,
  RequestsPanel,
  RequestsTable,
  RequestsToolbar,
  ReviewAction,
  SearchField,
  SearchInput,
  StatusField,
  StatusFilters,
  StatusSelect,
  TableCell,
  TableFooter,
  TableHeader,
  TableScroll,
  ToolbarActions,
  UnassignedBadge,
} from "./styles";

const statuses = ["pending", "info", "approved", "rejected"];
const pageSize = 5;

const statusByKey = {
  pending: STATUS.PENDING,
  info: STATUS.MORE_INFO,
  approved: STATUS.APPROVED,
  rejected: STATUS.REJECTED,
};

function getVisiblePages(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("start-ellipsis");
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (end < totalPages - 1) pages.push("end-ellipsis");
  pages.push(totalPages);

  return pages;
}

function escapeCsv(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function RequestsSection({
  rows = [],
  statusFilter,
  onStatusFilterChange,
  onRequestStatusChange,
  searchQuery,
  onSearchQueryChange,
  t,
}) {
  const [dateRange, setDateRange] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRequestId, setSelectedRequestId] = useState(null);

  const filters = [
    { key: "all", count: rows.length },
    ...statuses.map((key) => ({
      key,
      count: rows.filter((row) => row.status === key).length,
    })),
  ];

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const visiblePage = Math.min(currentPage, totalPages);
  const changePage = (nextPage) => {
    setCurrentPage(
      typeof nextPage === "function" ? nextPage(visiblePage) : nextPage,
    );
  };
  const visibleRows = rows.slice(
    (visiblePage - 1) * pageSize,
    visiblePage * pageSize,
  );
  const firstRecord = rows.length ? (visiblePage - 1) * pageSize + 1 : 0;
  const lastRecord = Math.min(visiblePage * pageSize, rows.length);
  const selectedRequest = rows.find((row) => row.id === selectedRequestId);

  const downloadCsv = () => {
    const headers = [
      t("home.table.id"),
      t("home.table.applicant"),
      t("home.table.service"),
      t("home.table.date"),
      t("home.table.employee"),
      t("home.table.status"),
    ];
    const csvRows = rows.map((row) => [
      row.id,
      row.name,
      row.service,
      row.date,
      row.employeeInitials || t("home.unassigned"),
      t(`home.status.${row.status}`),
    ]);
    const csv = [headers, ...csvRows]
      .map((record) => record.map(escapeCsv).join(","))
      .join("\r\n");
    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "requests.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <RequestsPanel>
      <RequestsToolbar>
        <StatusFilters>
          {filters.map((filter) => (
            <FilterButton
              key={filter.key}
              type="button"
              $active={statusFilter === filter.key}
              aria-pressed={statusFilter === filter.key}
              onClick={() => onStatusFilterChange(filter.key)}
            >
              <span>{t(`home.filters.${filter.key}`)}</span>
              <small>{filter.count}</small>
            </FilterButton>
          ))}
        </StatusFilters>

        <ToolbarActions>
          <DownloadButton
            type="button"
            aria-label={t("home.download")}
            title={t("home.download")}
            onClick={downloadCsv}
            disabled={rows.length === 0}
          >
            <FiDownload />
          </DownloadButton>

          <DateFilter>
            <FiCalendar aria-hidden="true" />
            <DateSelect
              aria-label={t("home.dateRange")}
              value={dateRange}
              onChange={(event) => {
                setDateRange(event.target.value);
                console.log(
                  "TODO: call endpoint requests with method GET and date range:",
                  event.target.value,
                );
              }}
            >
              <option value="7">{t("home.dateRanges.7")}</option>
              <option value="30">{t("home.dateRanges.30")}</option>
              <option value="90">{t("home.dateRanges.90")}</option>
              <option value="all">{t("home.dateRanges.all")}</option>
            </DateSelect>
          </DateFilter>

          <SearchField>
            <FiSearch aria-hidden="true" />
            <SearchInput
              type="search"
              aria-label={t("home.searchRequests")}
              placeholder={t("home.searchRequests")}
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
            />
          </SearchField>
        </ToolbarActions>
      </RequestsToolbar>

      <TableScroll>
        <RequestsTable>
          <TableHeader>
            <TableCell>{t("home.table.id")}</TableCell>
            <TableCell>{t("home.table.applicant")}</TableCell>
            <TableCell>{t("home.table.service")}</TableCell>
            <TableCell>{t("home.table.date")}</TableCell>
            <TableCell>{t("home.table.employee")}</TableCell>
            <TableCell>{t("home.table.status")}</TableCell>
            <TableCell>{t("home.table.action")}</TableCell>
          </TableHeader>

          {visibleRows.length ? (
            visibleRows.map((row, index) => (
              <RequestRow key={row.id} $alternate={index % 2 === 1}>
                <TableCell className="request-id">{row.id}</TableCell>

                <TableCell>
                  <ApplicantInfo>
                    <ApplicantName>{row.name}</ApplicantName>
                    <ApplicantEmail>{row.email}</ApplicantEmail>
                  </ApplicantInfo>
                </TableCell>

                <TableCell>{row.service}</TableCell>
                <TableCell className="date-cell">{row.date}</TableCell>

                <TableCell>
                  {row.employeeInitials ? (
                    <Avatar initials={row.employeeInitials} size="S" />
                  ) : (
                    <UnassignedBadge>{t("home.unassigned")}</UnassignedBadge>
                  )}
                </TableCell>

                <TableCell>
                  <StatusBadge
                    status={statusByKey[row.status] ?? STATUS.PENDING}
                  />
                </TableCell>

                <TableCell>
                  <ReviewAction
                    type="button"
                    onClick={() => setSelectedRequestId(row.id)}
                  >
                    {t("home.review")}
                    <FiArrowLeft aria-hidden="true" />
                  </ReviewAction>
                </TableCell>
              </RequestRow>
            ))
          ) : (
            <EmptyState>{t("home.noResults")}</EmptyState>
          )}
        </RequestsTable>
      </TableScroll>

      <TableFooter>
        <RecordCount>
          {t("home.recordCount", {
            from: firstRecord,
            to: lastRecord,
            total: rows.length,
          })}
        </RecordCount>

        <Pagination aria-label={t("home.pagination")}>
          <PageNumber
            type="button"
            aria-label={t("home.previousPage")}
            disabled={visiblePage === 1}
            onClick={() => changePage((page) => Math.max(1, page - 1))}
          >
            <FiChevronRight />
          </PageNumber>

          {getVisiblePages(visiblePage, totalPages).map((page) =>
            typeof page === "number" ? (
              <PageNumber
                key={page}
                type="button"
                $active={visiblePage === page}
                aria-current={visiblePage === page ? "page" : undefined}
                aria-label={t("home.pageNumber", { page })}
                onClick={() => changePage(page)}
              >
                {page}
              </PageNumber>
            ) : (
              <span key={page} aria-hidden="true">
                …
              </span>
            ),
          )}

          <PageNumber
            type="button"
            aria-label={t("home.nextPage")}
            disabled={visiblePage === totalPages}
            onClick={() => changePage((page) => Math.min(totalPages, page + 1))}
          >
            <FiChevronLeft />
          </PageNumber>
        </Pagination>
      </TableFooter>

      {selectedRequest && (
        <DetailsOverlay onClick={() => setSelectedRequestId(null)}>
          <DetailsDialog
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-dialog-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") setSelectedRequestId(null);
            }}
          >
            <DialogClose
              type="button"
              aria-label={t("home.close")}
              onClick={() => setSelectedRequestId(null)}
            >
              <FiX />
            </DialogClose>
            <h2 id="request-dialog-title">
              {t("home.requestDetails")} {selectedRequest.id}
            </h2>
            <ApplicantName>{selectedRequest.name}</ApplicantName>
            <ApplicantEmail>{selectedRequest.email}</ApplicantEmail>
            <p>{selectedRequest.service}</p>
            <p>{selectedRequest.date}</p>
            <StatusField>
              <span>{t("home.changeStatus")}</span>
              <StatusSelect
                value={selectedRequest.status}
                onChange={(event) =>
                  onRequestStatusChange(selectedRequest.id, event.target.value)
                }
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {t(`home.status.${status}`)}
                  </option>
                ))}
              </StatusSelect>
            </StatusField>
          </DetailsDialog>
        </DetailsOverlay>
      )}
    </RequestsPanel>
  );
}

export default RequestsSection;
