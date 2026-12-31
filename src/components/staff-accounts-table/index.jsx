import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import staffAccountsData from "../../mock-data/staff-accounts-page";
import DataTable from "../tables/data-table";
import AccountRow from "./account-row";

function StaffAccountsTable({
  searchQuery = "",
  onEditAccount,
  loading = false,
  error = null,
  onRetry,
}) {
  const { t } = useTranslation();
  const [accounts, setAccounts] = useState(staffAccountsData);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filteredAccounts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return accounts;

    return accounts.filter((account) => {
      const name = t(`staffAccounts.accounts.${account.nameKey}`);
      const department = t(`staffAccounts.departments.${account.department}`);
      return [name, account.email, department].some((value) =>
        value.toLowerCase().includes(query),
      );
    });
  }, [accounts, searchQuery, t]);

  const toggleAccountStatus = (accountId) => {
    setAccounts((current) =>
      current.map((account) =>
        account.id === accountId
          ? {
              ...account,
              status: account.status === "active" ? "disabled" : "active",
            }
          : account,
      ),
    );
    setOpenMenuId(null);
  };

  const columns = [
    { key: "employee", label: t("staffAccounts.table.employee"), minWidth: "300px" },
    { key: "role", label: t("staffAccounts.table.role"), minWidth: "110px" },
    { key: "department", label: t("staffAccounts.table.department"), minWidth: "150px" },
    { key: "lastLogin", label: t("staffAccounts.table.lastLogin"), minWidth: "130px" },
    { key: "status", label: t("staffAccounts.table.status"), minWidth: "110px" },
    { key: "actions", label: t("staffAccounts.table.actions"), align: "center", minWidth: "100px" },
  ];

  return (
    <DataTable
      ariaLabel={t("staffAccounts.pageTitle")}
      columns={columns}
      data={filteredAccounts}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyTitle={t("staffAccounts.table.noResults")}
      renderRow={(account, index) => (
        <AccountRow
          account={account}
          index={index}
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
          onToggleStatus={() => toggleAccountStatus(account.id)}
        />
      )}
    />
  );
}

export default StaffAccountsTable;
