import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import AppTemplate from "../../components/app-template";
import Button from "../../components/common/Button";
import StaffAccountsTable from "../../components/staff-accounts-table";
import TablePagination from "../../components/tables/table-pagination";
import StaffAccountModal from "../../components/modals/staff-account-modal";

import TopBar from "../home/components/topbar";
import PathConstants from "../../routes/pathConstants";

import PlusIcon from "../../assets/icons/plus.svg";
import { StaffAccountsStyles } from "./styles";

import {
  useStaffAccounts,
  useStaffDepartments,
} from "../../hooks/staff/use-staff-accounts";

function StaffAccounts() {
  const { t, i18n } = useTranslation();

  // Search and filters
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedAccount, setSelectedAccount] = useState(null);

  const language = i18n.resolvedLanguage || i18n.language;

  const params = useMemo(
    () => ({
      search: searchQuery.trim(),
      role: roleFilter,
      status: statusFilter,
      departmentId: departmentFilter,
      page: currentPage,
      pageSize,
    }),
    [searchQuery, roleFilter, statusFilter, departmentFilter, currentPage],
  );

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isRefetchError,
    refetch,
    dataUpdatedAt,
  } = useStaffAccounts(params);

  const { data: departmentsData } = useStaffDepartments();

  const accounts = data?.results ?? [];
  const departments = departmentsData?.departments ?? [];

  const totalPages = data?.total_pages ?? 0;
  const totalCount = data?.count ?? 0;

  const hasActiveFilters = Boolean(
    searchQuery.trim() || roleFilter || statusFilter || departmentFilter,
  );

  // Language
  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
  };

  // Search
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  // Filters
  const handleRoleChange = (value) => {
    setRoleFilter(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleDepartmentChange = (value) => {
    setDepartmentFilter(value);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setRoleFilter("");
    setStatusFilter("");
    setDepartmentFilter("");
    setCurrentPage(1);
  };

  // Account modal
  const handleCreateAccount = () => {
    setModalMode("create");
    setSelectedAccount(null);
    setIsModalOpen(true);
  };

  const handleEditAccount = (account) => {
    setModalMode("edit");
    setSelectedAccount(account);
    setIsModalOpen(true);
  };

  const handleAccountSubmit = (formData) => {
    console.log("Account form:", formData);
    setIsModalOpen(false);
  };

  const handleToggleStatus = (account) => {
    console.log("Toggle account status:", account);
  };

  // Pagination summary
  const firstRecord = totalCount ? (currentPage - 1) * pageSize + 1 : 0;

  const lastRecord = Math.min(currentPage * pageSize, totalCount);

  return (
    <AppTemplate
      pageTitle={t("staffAccounts.pageTitle")}
      path={PathConstants.STAFF_ACCOUNTS}
    >
      <TopBar
        title={t("staffAccounts.pageTitle")}
        subtitle={t("staffAccounts.breadcrumb")}
        language={language}
        direction={i18n.dir()}
        onToggleLanguage={toggleLanguage}
        showSearch={false}
        t={t}
      />

      <StaffAccountsStyles>
        <div className="container">
          <div className="header">
            <div className="heading">
              <h3>
                {t("staffAccounts.header.title", {
                  count: totalCount,
                })}
              </h3>
            </div>

            <Button
              variant="primary"
              size="medium"
              icon={PlusIcon}
              onClick={handleCreateAccount}
            >
              {t("staffAccounts.header.createAccount")}
            </Button>
          </div>

          <StaffAccountsTable
            accounts={accounts}
            departments={departments}
            searchQuery={searchQuery}
            roleFilter={roleFilter}
            statusFilter={statusFilter}
            departmentFilter={departmentFilter}
            onSearchChange={handleSearchChange}
            onRoleChange={handleRoleChange}
            onStatusChange={handleStatusChange}
            onDepartmentChange={handleDepartmentChange}
            onClearFilters={handleClearFilters}
            loading={isPending}
            error={isError && !data ? error : null}
            // refreshing={isFetching && !isPending}
            refreshError={isRefetchError ? error : null}
            onRetry={refetch}
            hasActiveFilters={hasActiveFilters}
            onEditAccount={handleEditAccount}
            onToggleStatus={handleToggleStatus}
            lastUpdatedAt={dataUpdatedAt}
            refreshing={isFetching && !isPending}
            onRefresh={() => refetch()}
          />

          {totalPages > 1 && (
            <TablePagination
              currentPage={data?.page ?? currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              summary={t("staffAccounts.pagination.summary", {
                from: firstRecord,
                to: lastRecord,
                total: totalCount,
              })}
              ariaLabel={t("staffAccounts.pagination.label")}
              previousLabel={t("home.previousPage")}
              nextLabel={t("home.nextPage")}
              getPageLabel={(page) => t("home.pageNumber", { page })}
            />
          )}
        </div>
      </StaffAccountsStyles>

      <StaffAccountModal
        isOpen={isModalOpen}
        mode={modalMode}
        account={selectedAccount}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAccountSubmit}
      />
    </AppTemplate>
  );
}

export default StaffAccounts;
