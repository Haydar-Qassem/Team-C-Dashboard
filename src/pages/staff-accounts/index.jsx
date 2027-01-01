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

import { useStaffAccounts } from "../../hooks/staff/use-staff-accounts";

function StaffAccounts() {
  const { t, i18n } = useTranslation();

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedAccount, setSelectedAccount] = useState(null);

  const language = i18n.resolvedLanguage || i18n.language;

  const params = useMemo(
    () => ({
      search: searchQuery.trim(),
      page: currentPage,
      pageSize: 20,
    }),
    [searchQuery, currentPage],
  );

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isRefetchError,
    refetch,
  } = useStaffAccounts(params);

  const accounts = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;
  const totalCount = data?.count ?? 0;

  const hasActiveFilters = Boolean(searchQuery.trim());

  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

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
    // سيتم ربط الإنشاء والتعديل بـ useMutation عند تنفيذ
    // endpoints الخاصة بهما.
    console.log("Account form:", formData);
    setIsModalOpen(false);
  };

  const handleToggleStatus = (account) => {
    // لا تستخدم التبديل المحلي هنا.
    // يجب تنفيذ deactivate/reactivate عبر useMutation
    // وفق حالة الحساب الحالية.
    console.log("Toggle account status:", account);
  };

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
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchChange}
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
            loading={isPending}
            error={isError && !data ? error : null}
            refreshing={isFetching && !isPending}
            refreshError={isRefetchError ? error : null}
            onRetry={refetch}
            hasActiveFilters={hasActiveFilters}
            onEditAccount={handleEditAccount}
            onToggleStatus={handleToggleStatus}
          />

          {totalPages > 1 && (
            <TablePagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              summary={t("staffAccounts.pagination.summary", {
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
