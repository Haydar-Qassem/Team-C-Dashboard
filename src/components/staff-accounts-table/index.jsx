import { useState } from "react";
import { useTranslation } from "react-i18next";

import DataTable from "../tables/data-table";
import AccountRow from "./account-row";
import StaffAccountsToolbar from "./staff-accounts-toolbar";

import { StaffAccountsTableStyles } from "./styles";

function StaffAccountsTable({
  accounts = [],
  departments = [],

  searchQuery = "",
  roleFilter = "",
  statusFilter = "",
  departmentFilter = "",

  onSearchChange,
  onRoleChange,
  onStatusChange,
  onDepartmentChange,
  onClearFilters,

  onEditAccount,
  onToggleStatus,

  loading = false,
  error = null,
  refreshing = false,
  refreshError = null,
  onRetry,

  lastUpdatedAt,
  onRefresh,

  hasActiveFilters = false,
}) {
  const { t, i18n } = useTranslation();

  const [openMenuId, setOpenMenuId] = useState(null);

  const language = i18n.resolvedLanguage || i18n.language;

  const columns = [
    {
      key: "employee",
      label: t("staffAccounts.table.employee"),
      minWidth: "240px",
    },
    {
      key: "role",
      label: t("staffAccounts.table.role"),
      minWidth: "110px",
    },
    {
      key: "department",
      label: t("staffAccounts.table.department"),
      minWidth: "150px",
    },
    {
      key: "phone",
      label: t("staffAccounts.table.phone"),
      minWidth: "140px",
    },
    {
      key: "status",
      label: t("staffAccounts.table.status"),
      minWidth: "110px",
    },
    {
      key: "actions",
      label: t("staffAccounts.table.actions"),
      align: "center",
      minWidth: "100px",
    },
  ];

  return (
    <StaffAccountsTableStyles>
      <StaffAccountsToolbar
        searchQuery={searchQuery}
        roleFilter={roleFilter}
        statusFilter={statusFilter}
        departmentFilter={departmentFilter}
        departments={departments}
        onSearchChange={onSearchChange}
        onRoleChange={onRoleChange}
        onStatusChange={onStatusChange}
        onDepartmentChange={onDepartmentChange}
        onClearFilters={onClearFilters}
        hasActiveFilters={hasActiveFilters}
        lastUpdatedAt={lastUpdatedAt}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />

      <DataTable
        ariaLabel={t("staffAccounts.pageTitle")}
        columns={columns}
        data={accounts}
        loading={loading}
        error={error}
        // refreshing={refreshing}
        refreshError={refreshError}
        onRetry={onRetry}
        hasActiveFilters={hasActiveFilters}
        noResultsTitle={t("staffAccounts.table.noResults")}
        noResultsActionLabel={t("staffAccounts.filters.clear")}
        onNoResultsAction={onClearFilters}
        lastUpdatedAt={lastUpdatedAt}
        refreshing={refreshing}
        onRefresh={onRefresh}
        renderRow={(account, index) => (
          <AccountRow
            account={account}
            index={index}
            language={language}
            isMenuOpen={openMenuId === account.id}
            onToggleMenu={() =>
              setOpenMenuId((current) =>
                current === account.id ? null : account.id,
              )
            }
            onEdit={() => {
              setOpenMenuId(null);
              onEditAccount?.(account);
            }}
            onToggleStatus={() => {
              setOpenMenuId(null);
              onToggleStatus?.(account);
            }}
          />
        )}
      />
    </StaffAccountsTableStyles>
  );
}

export default StaffAccountsTable;
