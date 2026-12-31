import { cloneElement, isValidElement } from "react";
import { useTranslation } from "react-i18next";

import TableState from "../table-state";
import TableSkeleton from "../table-skeleton";
import { DataTableStyles } from "./styles";

/**
 * Shared table shell for Requests, Services and Staff Accounts.
 *
 * columns: [{ key, label, align?, width?, minWidth? }]
 * renderRow: (row, index) => a <tr> element
 */
function DataTable({
  columns = [],
  data = [],
  renderRow,
  getRowKey = (row) => row.id,
  loading = false,
  error = null,
  onRetry,
  emptyTitle,
  emptyDescription,
  loadingRows = 5,
  ariaLabel,
  className,
}) {
  const { t } = useTranslation();
  const hasError = Boolean(error);
  const isEmpty = !loading && !hasError && data.length === 0;
  const errorMessage =
    (typeof error === "string" && error) ||
    error?.response?.data?.message ||
    error?.message ||
    error?.data?.message ||
    t("tables.states.errorDescription");

  return (
    <DataTableStyles className={className}>
      <div className="table-scroll" role="region" aria-label={ariaLabel} tabIndex={0}>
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

          <tbody aria-live={loading || hasError || isEmpty ? "polite" : undefined}>
            {loading ? (
              <>
                <tr className="sr-only"><td colSpan={Math.max(columns.length, 1)}>{t("tables.states.loading")}</td></tr>
                <TableSkeleton columns={columns.length} rows={loadingRows} />
              </>
            ) : hasError ? (
              <tr>
                <td colSpan={Math.max(columns.length, 1)} className="state-cell">
                  <TableState
                    variant="error"
                    title={t("tables.states.errorTitle")}
                    description={errorMessage}
                    actionLabel={t("tables.states.retry")}
                    onAction={onRetry}
                  />
                </td>
              </tr>
            ) : isEmpty ? (
              <tr>
                <td colSpan={Math.max(columns.length, 1)} className="state-cell">
                  <TableState
                    variant="empty"
                    title={emptyTitle || t("tables.states.emptyTitle")}
                    description={emptyDescription || t("tables.states.emptyDescription")}
                  />
                </td>
              </tr>
            ) : (
              data.map((row, index) => {
                const renderedRow = renderRow ? renderRow(row, index) : (
                  <tr>
                    {columns.map((column) => (
                      <td key={column.key} className={`align-${column.align || "start"}`}>
                        {row[column.key] ?? "—"}
                      </td>
                    ))}
                  </tr>
                );

                return isValidElement(renderedRow)
                  ? cloneElement(renderedRow, { key: getRowKey(row) })
                  : renderedRow;
              })
            )}
          </tbody>
        </table>
      </div>
    </DataTableStyles>
  );
}

export default DataTable;
