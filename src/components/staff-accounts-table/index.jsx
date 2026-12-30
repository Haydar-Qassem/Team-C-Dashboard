import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import staffAccountsData from "../../mock-data/staff-accounts-page";
import AccountRow from "./account-row";
import { StaffAccountsTableStyles } from "./styles";

function StaffAccountsTable({ searchQuery = "", onEditAccount }) {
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
    setAccounts((currentAccounts) =>
      currentAccounts.map((account) =>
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

  const handleEdit = (account) => {
    setOpenMenuId(null);
    onEditAccount?.(account);
  };

  return (
    <StaffAccountsTableStyles>
      <div className="table-card">
        <div className="table-scroll">
          <div className="table-header" role="row">
            <div className="employee-column">
              {t("staffAccounts.table.employee")}
            </div>

            <div>{t("staffAccounts.table.role")}</div>

            <div>{t("staffAccounts.table.department")}</div>

            <div>{t("staffAccounts.table.lastLogin")}</div>

            <div>{t("staffAccounts.table.status")}</div>

            <div className="actions-column">
              {t("staffAccounts.table.actions")}
            </div>
          </div>

          <div className="table-body">
            {filteredAccounts.length > 0 ? (
              filteredAccounts.map((account, index) => (
                <AccountRow
                  key={account.id}
                  account={account}
                  index={index}
                  isMenuOpen={openMenuId === account.id}
                  onToggleMenu={() =>
                    setOpenMenuId((current) =>
                      current === account.id ? null : account.id,
                    )
                  }
                  onEdit={() => handleEdit(account)}
                  onToggleStatus={() => toggleAccountStatus(account.id)}
                />
              ))
            ) : (
              <div className="empty-state">
                {t("staffAccounts.table.noResults")}
              </div>
            )}
          </div>
        </div>
      </div>
    </StaffAccountsTableStyles>
  );
}

export default StaffAccountsTable;
