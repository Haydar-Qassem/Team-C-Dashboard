import { useState } from "react";
import { useTranslation } from "react-i18next";

import PathConstants from "../../routes/pathConstants";
import AppTemplate from "../../components/app-template";
import Button from "../../components/common/Button";
import PlusIcon from "../../assets/icons/plus.svg";

import TopBar from "../home/components/topbar";
import { getServiceHeaderKey } from "../../helpers/getServiceHeaderKey";

import ServicesTable from "../../components/services-table";
import { SERVICE_ICONS_NAMES } from "../../constants/service-icons";

import { ServicesStyles } from "./styles";
import EditServiceDrawer from "../../components/edit-service-drawer";
import { useServices } from "../../hooks/services/use-services";

function Services() {
  const { t, i18n } = useTranslation();

  const [searchQuery, setSearchQuery] = useState("");
  const [editingService, setEditingService] = useState(null);
  const [isCreatingService, setIsCreatingService] = useState(false);

  const language = i18n.resolvedLanguage || i18n.language;

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isRefetchError,
    refetch,
    saveService,
    toggleServiceStatus,
  } = useServices({
    search: searchQuery,
  });

  const services = data?.results ?? [];

  const totalCount = data?.total_count ?? 0;
  const activeCount = data?.active_count ?? 0;
  const pausedCount = data?.paused_count ?? 0;

  const titleKey = getServiceHeaderKey("title", totalCount, language);

  const activeKey = getServiceHeaderKey("active", activeCount, language);

  const pausedKey = getServiceHeaderKey("paused", pausedCount, language);

  const openEditDrawer = (service) => {
    setIsCreatingService(false);
    setEditingService(service);
  };

  const openAddDrawer = () => {
    setIsCreatingService(true);

    setEditingService({
      id: null,
      name: "",
      englishName: "",
      icon: SERVICE_ICONS_NAMES.scholarship,
      category: "educational",
      responseTime: "1",
      responseUnit: "day",
      requests: 0,
      isActive: true,
      description: "",
      englishDescription: "",
      detailedDescription: "",
      englishDetailedDescription: "",
      eligibilityRequirements: [],
      englishEligibilityRequirements: [],
      requiredInformation: [],
      englishRequiredInformation: [],
    });
  };

  const saveServiceChanges = async (updatedService) => {
    try {
      await saveService({
        service: updatedService,
        isNew: isCreatingService,
      });

      setEditingService(null);
      setIsCreatingService(false);
    } catch (error) {
      // Keep the drawer open so the user can retry.
      console.error("Failed to save service:", error);
    }
  };

  const handleToggleServiceStatus = async (serviceId) => {
    try {
      await toggleServiceStatus(serviceId);
    } catch (error) {
      console.error("Failed to update service status:", error);
    }
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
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
        onSearchQueryChange={setSearchQuery}
        t={t}
      />

      <ServicesStyles>
        <div className="container">
          <div className="services-header">
            <div className="heading">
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
              size="large"
              icon={PlusIcon}
              onClick={openAddDrawer}
            >
              {t("services.header.addService")}
            </Button>
          </div>

          <ServicesTable
            services={services}
            loading={isPending}
            error={isError ? error : null}
            refreshing={isFetching && !isPending}
            refreshError={isRefetchError ? error : null}
            onRetry={refetch}
            hasActiveFilters={Boolean(searchQuery)}
            onToggleStatus={handleToggleServiceStatus}
            onEditService={openEditDrawer}
            t={t}
          />
        </div>
      </ServicesStyles>

      {editingService && (
        <EditServiceDrawer
          service={editingService}
          isNew={isCreatingService}
          onClose={() => {
            setEditingService(null);
            setIsCreatingService(false);
          }}
          onSave={saveServiceChanges}
        />
      )}
    </AppTemplate>
  );
}

export default Services;
