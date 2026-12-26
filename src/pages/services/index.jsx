import { useTranslation } from "react-i18next";
import PathConstants from "../../routes/pathConstants";
import TopBar from "../home/components/topbar";
import { ServicesStyles } from "./styles";
import { useState } from "react";
import AppTemplate from "../../components/app-template";
import Button from "../../components/common/Button";
import { getServiceHeaderKey } from "../../helpers/getServiceHeaderKey";
import PlusIcon from "../../assets/icons/plus.svg";

function Services() {
  const { t, i18n } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");

  const language = i18n.resolvedLanguage || i18n.language;

  const activeCount = 5;
  const pausedCount = 2;
  const totalCount = activeCount + pausedCount;

  const titleKey = getServiceHeaderKey("title", totalCount, language);
  const activeKey = getServiceHeaderKey("active", activeCount, language);
  const pausedKey = getServiceHeaderKey("paused", pausedCount, language);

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

  return (
    <AppTemplate
      pageTitle={t("services.pageTitle")}
      path={PathConstants.SERVICES}
    >
      <TopBar
        title={t("services.pageTitle")}
        subtitle={t("services.breadcrumb")}
        language={language}
        direction={i18n.dir()}
        onToggleLanguage={toggleLanguage}
        searchQuery={searchQuery}
        onSearchQueryChange={updateSearchQuery}
        // onStatusFilterChange={updateStatusFilter}
        // pendingCount={rows.filter((row) => row.status === "pending").length}
        t={t}
      />
      <ServicesStyles>
        <div className="container">
          <div>
            <div>
              <h3>{t(titleKey, { count: totalCount })}</h3>
              {totalCount > 0 && (
                <span>
                  {t(activeKey, { count: activeCount })}
                  {" · "}
                  {t(pausedKey, { count: pausedCount })}
                </span>
              )}
            </div>
            <Button
              variant="primary"
              size="M"
              icon={PlusIcon}
              onClick={() => console.log("TODO: open add service modal")}
            >
              {t("services.header.addService")}
            </Button>
          </div>
        </div>
      </ServicesStyles>
    </AppTemplate>
  );
}

export default Services;
