import RequestRow from "./request-row";
import { RequestsDataTable } from "./styles";

// --column is defined in styles.js; 20px is the padding at both row edges
const COLUMN = "var(--column)";
const FIRST_COLUMN = "calc(var(--column) + 20px)";
const ACTION_COLUMN = "calc(var(--column) * 0.7 + 20px)";

function RequestsTable({
  requests = [],
  onReviewRequest,
  t,
  loading = false,
  error = null,
  onRetry,
  refreshing = false,
  refreshError = null,
  hasActiveFilters = false,
  onClearFilters,
}) {
  const columns = [
    { key: "id", label: t("home.table.id"), width: FIRST_COLUMN },
    { key: "applicant", label: t("home.table.applicant"), width: COLUMN },
    { key: "service", label: t("home.table.service"), width: COLUMN },
    { key: "date", label: t("home.table.date"), width: COLUMN },
    { key: "employee", label: t("home.table.employee"), width: COLUMN },
    { key: "status", label: t("home.table.status"), width: COLUMN },
    { key: "action", label: t("home.table.action"), width: ACTION_COLUMN },
  ];

  return (
    <RequestsDataTable
      ariaLabel={t("home.pageTitle")}
      columns={columns}
      data={requests}
      loading={loading}
      error={error}
      refreshing={refreshing}
      refreshError={refreshError}
      onRetry={onRetry}
      hasActiveFilters={hasActiveFilters}
      errorTitle={t("home.errorTitle")}
      emptyTitle={t("tables.states.emptyTitle")}
      noResultsTitle={t("home.noResults")}
      renderRow={(request) => (
        <RequestRow request={request} onReview={onReviewRequest} t={t} />
      )}
      // noResultsActionLabel={t("staffAccounts.filters.clear")}
      onNoResultsAction={onClearFilters}
    />
  );
}

export default RequestsTable;
