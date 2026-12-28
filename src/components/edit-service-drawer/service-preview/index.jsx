import SERVICE_ICONS from "../../../constants/service-icons";

import {
  PreviewWrapper,
  PreviewInfo,
  LiveBadge,
  PreviewTitle,
  LanguageSwitch,
  LanguageButton,
} from "./styles";
import ServiceCard from "../../common/ServiceCard";

function ServicePreview({ serviceId, form, language, onLanguageChange, t }) {
  const isArabic = language === "ar";

  const title = isArabic ? form.name : form.englishName;

  const description = isArabic ? form.description : form.englishDescription;

  const icon = SERVICE_ICONS[form.icon];
  const responseTime = t(`services.table.responseUnits.${form.responseUnit}`, {
    count: Number(form.responseTime),
    lng: language,
  });

  return (
    <PreviewWrapper>
      <PreviewInfo>
        <div>
          <LiveBadge>
            <span />
            {t("services.drawer.livePreview")}
          </LiveBadge>

          <PreviewTitle>{t("services.drawer.previewTitle")}</PreviewTitle>
        </div>

        <LanguageSwitch>
          <LanguageButton
            type="button"
            $active={isArabic}
            onClick={() => onLanguageChange("ar")}
          >
            ع
          </LanguageButton>
          <LanguageButton
            type="button"
            $active={!isArabic}
            onClick={() => onLanguageChange("en")}
          >
            EN
          </LanguageButton>
        </LanguageSwitch>
      </PreviewInfo>

      <ServiceCard
        number={String(serviceId).padStart(2, "0")}
        icon={icon}
        title={title || t("services.drawer.emptyPreview", { lng: language })}
        description={
          description ||
          t("services.drawer.emptyDescription", { lng: language })
        }
        responseTime={responseTime}
        actionLabel={t("services.drawer.startRequest", { lng: language })}
      />
    </PreviewWrapper>
  );
}

export default ServicePreview;
