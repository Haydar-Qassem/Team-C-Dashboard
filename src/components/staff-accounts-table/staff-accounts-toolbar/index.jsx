import { FiSearch, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import {
  Toolbar,
  SearchField,
  SearchInput,
  Filters,
  FilterSelect,
  ClearButton,
} from "./styles";

import TableRefreshControl from "../../tables/table-refresh-control";

function StaffAccountsToolbar({
  searchQuery,
  roleFilter,
  statusFilter,
  departmentFilter,
  departments = [],
  onSearchChange,
  onRoleChange,
  onStatusChange,
  onDepartmentChange,
  onClearFilters,
  hasActiveFilters,
  lastUpdatedAt,
  refreshing,
  onRefresh,
}) {
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage || i18n.language;

  return (
    <Toolbar>
      <SearchField className="search-field">
        <FiSearch aria-hidden="true" />
        <SearchInput
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("staffAccounts.filters.search")}
          aria-label={t("staffAccounts.filters.search")}
        />
      </SearchField>

      <Filters className="filters">
        {hasActiveFilters && (
          <ClearButton type="button" onClick={onClearFilters}>
            <FiX size={15} />
            {t("staffAccounts.filters.clear")}
          </ClearButton>
        )}

        <FilterSelect
          className="filter-select"
          value={roleFilter}
          onChange={(event) => onRoleChange(event.target.value)}
          aria-label={t("staffAccounts.filters.role")}
        >
          <option value="">{t("staffAccounts.filters.allRoles")}</option>

          <option value="staff">{t("staffAccounts.roles.staff")}</option>

          <option value="admin">{t("staffAccounts.roles.admin")}</option>
        </FilterSelect>

        <FilterSelect
          value={statusFilter}
          onChange={(event) => onStatusChange(event.target.value)}
          aria-label={t("staffAccounts.filters.status")}
        >
          <option value="">{t("staffAccounts.filters.allStatuses")}</option>

          <option value="active">{t("staffAccounts.status.active")}</option>

          <option value="deactivated">
            {t("staffAccounts.status.deactivated")}
          </option>
        </FilterSelect>

        <FilterSelect
          value={departmentFilter}
          onChange={(event) => onDepartmentChange(event.target.value)}
          aria-label={t("staffAccounts.filters.department")}
        >
          <option value="">{t("staffAccounts.filters.allDepartments")}</option>

          {departments.map((department) => (
            <option key={department.id} value={department.id}>
              {language === "ar" ? department.name_ar : department.name_en}
            </option>
          ))}
        </FilterSelect>
      </Filters>

      <TableRefreshControl
        lastUpdatedAt={lastUpdatedAt}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </Toolbar>
  );
}

export default StaffAccountsToolbar;
