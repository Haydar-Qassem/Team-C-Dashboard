import DataTable from "../tables/data-table";
import ServiceRow from "./service-row";

function ServicesTable({
  services = [],
  onToggleStatus,
  onEditService,
  t,
  loading = false,
  error = null,
  onRetry,
  hasActiveFilters = false,
}) {
  const columns = [
    {
      key: "service",
      label: t("services.table.service"),
      minWidth: "220px",
    },
    {
      key: "category",
      label: t("services.table.category"),
      align: "center",
    },
    {
      key: "responseTime",
      label: t("services.table.responseTime"),
      align: "center",
    },
    {
      key: "requests",
      label: t("services.table.requests"),
      align: "center",
    },
    {
      key: "status",
      label: t("services.table.status"),
      align: "center",
    },
    {
      key: "actions",
      label: t("services.table.actions"),
      align: "center",
    },
  ];

  return (
    <DataTable
      ariaLabel={t("services.table.service")}
      columns={columns}
      data={services}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyTitle={
        hasActiveFilters
          ? t("services.table.noResults")
          : t("tables.states.emptyTitle")
      }
      renderRow={(service) => (
        <ServiceRow
          service={service}
          onToggleStatus={onToggleStatus}
          onEditService={onEditService}
          t={t}
        />
      )}
      // noResultsTitle={t("services.table.noResults")}
      // noResultsActionLabel={t("staffAccounts.filters.clear")}
      // onNoResultsAction={onClearFilters}
    />
  );
}

export default ServicesTable;
