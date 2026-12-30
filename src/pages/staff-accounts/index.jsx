import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import TopBar from "../home/components/topbar";
import { StaffAccountsStyles } from "./styles";
import { useState } from "react";
import PathConstants from "../../routes/pathConstants";
import Button from "../../components/common/Button";
import PlusIcon from "../../assets/icons/plus.svg";

function StaffAccounts() {
  const { t, i18n } = useTranslation();

  const [searchQuery, setSearchQuery] = useState("");

  const language = i18n.resolvedLanguage || i18n.language;
  const adminCount = 2;
  const employeeCount = 4;
  const totalCount = adminCount + employeeCount;

  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
  };

  const updateSearchQuery = (query) => {
    setSearchQuery(query);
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
        onSearchQueryChange={updateSearchQuery}
        t={t}
      />

      <StaffAccountsStyles>
        <div className="container">
          <div className="services-header">
            <div className="heading">
              <h3>{t("staffAccounts.header.title", { count: totalCount })}</h3>
              <span>
                {t("staffAccounts.header.admins", { count: adminCount })}
                {" · "}
                {t("staffAccounts.header.employees", { count: employeeCount })}
              </span>
            </div>

            <Button
              variant="primary"
              size="M"
              icon={PlusIcon}
              onClick={() => console.log("TODO: open create account modal")}
            >
              {t("staffAccounts.header.createAccount")}
            </Button>
          </div>
        </div>
      </StaffAccountsStyles>
    </AppTemplate>
  );
}

export default StaffAccounts;
