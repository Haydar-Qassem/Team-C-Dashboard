import { useState } from "react";
import { useTranslation } from "react-i18next";

import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";

import { DashboardPage, DashboardContent } from "./styles";
import TopBar from "./components/topbar";
import StatsOverview from "./components/stats-overview";
import RequestsSection from "./components/requests-section";
import { requestsData as sourceRows } from "../../mock-data/requests-table";

const HomePage = () => {
  const { t, i18n } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const rows = sourceRows;

  const language = i18n.resolvedLanguage || i18n.language;

  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
  };

  const updateSearchQuery = (query) => {
    setSearchQuery(query);
    console.log(
      "TODO: call endpoint requests with method GET and search query:",
      query,
    );
  };

  const updateStatusFilter = (status) => {
    setStatusFilter(status);
    console.log(
      "TODO: call endpoint requests with method GET and status:",
      status,
    );
  };

  const selectStatistic = (status) => {
    setStatusFilter(status);
    console.log("TODO: call endpoint requests/statistics with method GET");
  };

  return (
    <AppTemplate pageTitle={t("home.pageTitle")} path={PathConstants.HOME}>
      <DashboardPage dir={i18n.dir()} className="container">
        <TopBar
          title={t("home.pageTitle")}
          subtitle={t("home.breadcrumb")}
          language={language}
          direction={i18n.dir()}
          onToggleLanguage={toggleLanguage}
          searchQuery={searchQuery}
          onSearchQueryChange={updateSearchQuery}
          onStatusFilterChange={updateStatusFilter}
          pendingCount={rows.filter((row) => row.status === "pending").length}
          t={t}
        />

        <DashboardContent>
          <StatsOverview
            rows={rows}
            locale={language}
            selectedStatus={statusFilter}
            onStatusSelect={selectStatistic}
            t={t}
          />

          <RequestsSection
            rows={sourceRows}
            statusFilter={statusFilter}
            onStatusFilterChange={updateStatusFilter}
            searchQuery={searchQuery}
            onSearchQueryChange={updateSearchQuery}
            t={t}
          />
        </DashboardContent>
      </DashboardPage>
    </AppTemplate>
  );
};

export default HomePage;
