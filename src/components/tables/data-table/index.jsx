import { cloneElement, isValidElement } from "react";
import { useTranslation } from "react-i18next";

import EmptyState from "../table-states/empty-state";
import NoResultsState from "../table-states/no-results-state";
import ErrorState from "../table-states/error-state";
import ForbiddenState from "../table-states/forbidden-state";

import TableSkeleton from "../table-skeleton";
import { DataTableStyles } from "./styles";

function DataTable({
  columns = [],
  data = [],
  renderRow,
  getRowKey = (row) => row.id,

  loading = false,
  error = null,
  refreshing = false,
  refreshError = null,
  onRetry,

  hasActiveFilters = false,
  errorTitle,
  emptyTitle,
  emptyDescription,
  noResultsTitle,
  noResultsDescription,
  noResultsActionLabel,
  onNoResultsAction,

  loadingRows = 5,
  ariaLabel,
  className,
}) {
  const { t } = useTranslation();

  const hasData = data.length > 0;

  const isInitialLoading = loading && !hasData;
  const hasInitialError = Boolean(error) && !hasData && !loading;

  const isNoResults = !loading && !error && !hasData && hasActiveFilters;

  const isEmpty = !loading && !error && !hasData && !hasActiveFilters;

  const errorCode = error?.response?.data?.errors?.code;

  const isForbidden = errorCode === "permission_denied";

  const getErrorMessage = (currentError, fallback) => {
    return currentError?.response?.data?.message || fallback;
  };

  const errorStatus = error?.response?.status;

  const getErrorDescription = () => {
    if (!error?.response) {
      return t("tables.states.networkErrorDescription");
    }

    if (errorStatus >= 500) {
      return t("tables.states.serverErrorDescription", { status: errorStatus });
    }

    return getErrorMessage(error, t("tables.states.errorDescription"));
  };

  const errorMessage = getErrorDescription();

  const refreshErrorMessage = getErrorMessage(
    refreshError,
    t("tables.states.refreshErrorDescription"),
  );

  const columnCount = Math.max(columns.length, 1);

  return (
    <DataTableStyles className={className}>
      {/* {refreshing && hasData && (
        <div className="table-refresh-indicator" role="status">
          {t("tables.states.refreshing")}
        </div>
      )} */}

      {refreshError && hasData && (
        <div className="table-refresh-error" role="alert">
          <span>{refreshErrorMessage}</span>

          {onRetry && (
            <button type="button" onClick={onRetry}>
              {t("tables.states.retry")}
            </button>
          )}
        </div>
      )}

      <div
        className="table-scroll"
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`align-${column.align || "start"}`}
                  style={{
                    width: column.width,
                    minWidth: column.minWidth,
                  }}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody aria-live="polite">
            {isInitialLoading && (
              <>
                <tr className="sr-only">
                  <td colSpan={columnCount}>{t("tables.states.loading")}</td>
                </tr>

                <TableSkeleton columns={columns.length} rows={loadingRows} />
              </>
            )}

            {hasInitialError && (
              <tr>
                <td colSpan={columnCount} className="state-cell">
                  {isForbidden ? (
                    <ForbiddenState description={errorMessage} />
                  ) : (
                    <ErrorState
                      title={errorTitle}
                      description={errorMessage}
                      onAction={onRetry}
                    />
                  )}
                </td>
              </tr>
            )}

            {isEmpty && (
              <tr>
                <td colSpan={columnCount} className="state-cell">
                  <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                  />
                </td>
              </tr>
            )}

            {isNoResults && (
              <tr>
                <td colSpan={columnCount} className="state-cell">
                  <NoResultsState
                    title={noResultsTitle}
                    description={noResultsDescription}
                    actionLabel={noResultsActionLabel}
                    onAction={onNoResultsAction}
                  />
                </td>
              </tr>
            )}

            {hasData &&
              data.map((row, index) => {
                const renderedRow = renderRow ? (
                  renderRow(row, index)
                ) : (
                  <tr>
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={`align-${column.align || "start"}`}
                      >
                        {row[column.key] ?? "—"}
                      </td>
                    ))}
                  </tr>
                );

                return isValidElement(renderedRow)
                  ? cloneElement(renderedRow, {
                      key: getRowKey(row),
                    })
                  : renderedRow;
              })}
          </tbody>
        </table>
      </div>
    </DataTableStyles>
  );
}

export default DataTable;
