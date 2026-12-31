import { useState } from "react";
import { useTranslation } from "react-i18next";

import PathConstants from "../../routes/pathConstants";
import AppTemplate from "../../components/app-template";
import Button from "../../components/common/Button";
import PlusIcon from "../../assets/icons/plus.svg";

import TopBar from "../home/components/topbar";
import { getServiceHeaderKey } from "../../helpers/getServiceHeaderKey";

import initialServices from "../../mock-data/services-page";
import ServicesTable from "../../components/services-table/index";
import { SERVICE_ICONS_NAMES } from "../../constants/service-icons";

import { ServicesStyles } from "./styles";
import EditServiceDrawer from "../../components/edit-service-drawer";

function Services() {
  const { t, i18n } = useTranslation();

  const [searchQuery, setSearchQuery] = useState("");
  const [services, setServices] = useState(initialServices);

  const language = i18n.resolvedLanguage || i18n.language;

  const activeCount = services.filter((service) => service.isActive).length;
  const pausedCount = services.length - activeCount;
  const totalCount = services.length;

  const titleKey = getServiceHeaderKey("title", totalCount, language);
  const activeKey = getServiceHeaderKey("active", activeCount, language);
  const pausedKey = getServiceHeaderKey("paused", pausedCount, language);

  const [editingService, setEditingService] = useState(null);
  const [isCreatingService, setIsCreatingService] = useState(false);

  const openEditDrawer = (service) => {
    setIsCreatingService(false);
    setEditingService(service);
  };

  const openAddDrawer = () => {
    const nextId =
      Math.max(0, ...services.map((service) => Number(service.id))) + 1;

    setIsCreatingService(true);
    setEditingService({
      id: nextId,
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

  const saveServiceChanges = (updatedService) => {
    if (isCreatingService) {
      setServices((currentServices) => [...currentServices, updatedService]);
    } else {
      setServices((currentServices) =>
        currentServices.map((service) =>
          service.id === updatedService.id ? updatedService : service,
        ),
      );
    }

    setEditingService(null);
    setIsCreatingService(false);
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
  };

  const updateSearchQuery = (query) => {
    setSearchQuery(query);
  };

  const toggleServiceStatus = (serviceId) => {
    setServices((currentServices) =>
      currentServices.map((service) =>
        service.id === serviceId
          ? { ...service, isActive: !service.isActive }
          : service,
      ),
    );
  };

  const filteredServices = services.filter((service) => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return true;

    return (
      service.name.toLowerCase().includes(query) ||
      service.englishName.toLowerCase().includes(query)
    );
  });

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
              size="M"
              icon={PlusIcon}
              onClick={openAddDrawer}
            >
              {t("services.header.addService")}
            </Button>
          </div>

          <ServicesTable
            services={filteredServices}
            onToggleStatus={toggleServiceStatus}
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
