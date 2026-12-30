
import { useState } from "react";
import { useTranslation } from "react-i18next";

import AppTemplate from "../../components/app-template";
import Button from "../../components/common/Button";
import StaffAccountsTable from "../../components/staff-accounts-table";
import StaffAccountModal from "../../components/modals/staff-account-modal";

import staffAccountsData from "../../mock-data/staff-accounts-page";

import TopBar from "../home/components/topbar";

import PathConstants from "../../routes/pathConstants";

import PlusIcon from "../../assets/icons/plus.svg";

import { StaffAccountsStyles } from "./styles";

function StaffAccounts() {
  const { t, i18n } = useTranslation();

  const [searchQuery, setSearchQuery] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedAccount, setSelectedAccount] = useState(null);

  const language = i18n.resolvedLanguage || i18n.language;

  const adminCount = staffAccountsData.filter(
    (account) => account.role === "admin"
  ).length;

  const employeeCount = staffAccountsData.filter(
    (account) => account.role === "employee"
  ).length;

  const totalCount = staffAccountsData.length;

  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
  };

  // Open modal for creating an account
  const handleCreateAccount = () => {
    setModalMode("create");
    setSelectedAccount(null);
    setIsModalOpen(true);
  };

  // Open modal for editing an account
  const handleEditAccount = (account) => {
    setModalMode("edit");
    setSelectedAccount(account);
    setIsModalOpen(true);
  };

  // Handle modal submission
  const handleAccountSubmit = (formData) => {
    if (modalMode === "create") {
      console.log("Create account:", formData);
    } else {
      console.log("Update account:", {
        ...selectedAccount,
        ...formData,
      });
    }

    setIsModalOpen(false);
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
        onSearchQueryChange={setSearchQuery}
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

              <span>
                {t("staffAccounts.header.admins", {
                  count: adminCount,
                })}

                {" · "}

                {t("staffAccounts.header.employees", {
                  count: employeeCount,
                })}
              </span>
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
            searchQuery={searchQuery}
            onEditAccount={handleEditAccount}
          />
        </div>
      </StaffAccountsStyles>

      {/* Create / Edit Account Modal */}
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
