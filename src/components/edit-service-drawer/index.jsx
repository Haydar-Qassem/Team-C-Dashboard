import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiX } from "react-icons/fi";

import Button from "../common/Button";
import Toggle from "../common/toggle";
import MaskedIcon from "../common/masked-icon";

import SERVICE_ICONS from "../../constants/service-icons";
import Xcircle from "../../assets/icons/x.svg";

import DrawerField from "./drawer-field";
import ServicePreview from "./service-preview";

import {
  DrawerOverlay,
  DrawerPanel,
  DrawerHeader,
  DrawerHeading,
  CloseButton,
  DrawerForm,
  DrawerBody,
  ControlRow,
  ControlGroup,
  ControlLabel,
  IconList,
  IconButton,
  ResponseControl,
  ResponseInput,
  ResponseUnit,
  StatusControl,
  StatusValue,
  LanguageTabs,
  FieldsRow,
  DrawerFooter,
} from "./styles";

const createFormState = (service) => ({
  name: service.name || "",
  englishName: service.englishName || "",

  description: service.description || "",
  englishDescription: service.englishDescription || "",

  detailedDescription: service.detailedDescription || "",
  englishDetailedDescription: service.englishDetailedDescription || "",

  eligibilityText: (service.eligibilityRequirements || []).join("\n"),

  englishEligibilityText: (service.englishEligibilityRequirements || []).join(
    "\n",
  ),

  requiredInformationText: (service.requiredInformation || []).join("\n"),

  englishRequiredInformationText: (
    service.englishRequiredInformation || []
  ).join("\n"),

  responseTime: service.responseTime || "1",
  responseUnit: service.responseUnit || "days",

  icon: service.icon,
  isActive: service.isActive,
});

const toList = (value) =>
  value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

function EditServiceDrawer({ service, isNew = false, onClose, onSave }) {
  const { t, i18n } = useTranslation();

  const [form, setForm] = useState(() => createFormState(service));

  const [previewLanguage, setPreviewLanguage] = useState("ar");

  useEffect(() => {
    setForm(createFormState(service));
  }, [service]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const updatedService = {
      ...service,
      ...form,

      eligibilityRequirements: toList(form.eligibilityText),

      englishEligibilityRequirements: toList(form.englishEligibilityText),

      requiredInformation: toList(form.requiredInformationText),

      englishRequiredInformation: toList(form.englishRequiredInformationText),
    };

    onSave(updatedService);
  };

  const serviceName = t(`services.items.${service.id}.name`, {
    defaultValue:
      (i18n.resolvedLanguage || i18n.language) === "ar"
        ? service.name
        : service.englishName,
  });

  return (
    <DrawerOverlay onClick={onClose}>
      <DrawerPanel
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-service-title"
        onClick={(event) => event.stopPropagation()}
      >
        <DrawerHeader>
          <DrawerHeading>
            <span>
              {t(
                isNew ? "services.drawer.addLabel" : "services.drawer.editLabel",
              )}
            </span>

            <h2 id="edit-service-title">
              {serviceName || t("services.drawer.newService")}
            </h2>
          </DrawerHeading>

          <CloseButton
            type="button"
            onClick={onClose}
            aria-label={t("services.drawer.close")}
          >
            {/* <FiX size={19} /> */}
            <MaskedIcon src={Xcircle} size={18} color="var(--gold-400)" />
          </CloseButton>
        </DrawerHeader>

        <DrawerForm onSubmit={handleSubmit}>
          <DrawerBody>
            <ServicePreview
              serviceId={service.id}
              form={form}
              language={previewLanguage}
              onLanguageChange={setPreviewLanguage}
              t={t}
            />

            {/* Service controls */}

            <ControlRow>
              <ControlGroup>
                <ControlLabel>{t("services.drawer.icon")}</ControlLabel>

                <IconList>
                  {Object.entries(SERVICE_ICONS).map(([iconName, iconSrc]) => {
                    const selected = form.icon === iconName;

                    return (
                      <IconButton
                        key={iconName}
                        type="button"
                        $selected={selected}
                        aria-label={t(`services.drawer.icons.${iconName}`)}
                        aria-pressed={selected}
                        onClick={() => updateField("icon", iconName)}
                      >
                        <MaskedIcon
                          src={iconSrc}
                          size={21}
                          color={
                            selected ? "var(--gold-300)" : "var(--ink-800)"
                          }
                        />
                      </IconButton>
                    );
                  })}
                </IconList>
              </ControlGroup>

              <ResponseControl>
                <ControlLabel>{t("services.drawer.responseTime")}</ControlLabel>

                <div>
                  <ResponseInput
                    type="number"
                    min="1"
                    value={form.responseTime}
                    onChange={(event) =>
                      updateField("responseTime", event.target.value)
                    }
                  />

                  <ResponseUnit
                    value={form.responseUnit}
                    onChange={(event) =>
                      updateField("responseUnit", event.target.value)
                    }
                  >
                    {["workingDays", "days", "day", "hours"].map((unit) => (
                      <option key={unit} value={unit}>
                        {t(`services.drawer.units.${unit}`)}
                      </option>
                    ))}
                  </ResponseUnit>
                </div>
              </ResponseControl>

              <StatusControl>
                <ControlLabel>{t("services.drawer.status")}</ControlLabel>

                <StatusValue>
                  <span>
                    {form.isActive
                      ? t("services.table.active")
                      : t("services.table.paused")}
                  </span>
                  <Toggle
                    on={form.isActive}
                    onChange={(value) => updateField("isActive", value)}
                  />
                </StatusValue>
              </StatusControl>
            </ControlRow>

            {/* Language selection */}

            <LanguageTabs>
              <span>{t("services.drawer.languages")}</span>
            </LanguageTabs>

            {/* Names */}

            <FieldsRow>
              <DrawerField
                id="service-name-ar"
                label={t("services.drawer.nameAr")}
                value={form.name}
                onChange={(value) => updateField("name", value)}
                required={isNew}
              />

              <DrawerField
                id="service-name-en"
                label={t("services.drawer.nameEn")}
                dir="ltr"
                value={form.englishName}
                onChange={(value) => updateField("englishName", value)}
                required={isNew}
              />
            </FieldsRow>

            {/* Short descriptions */}

            <FieldsRow>
              <DrawerField
                id="service-description-ar"
                label={t("services.drawer.descriptionAr")}
                value={form.description}
                onChange={(value) => updateField("description", value)}
              />

              <DrawerField
                id="service-description-en"
                label={t("services.drawer.descriptionEn")}
                dir="ltr"
                value={form.englishDescription}
                onChange={(value) => updateField("englishDescription", value)}
              />
            </FieldsRow>

            {/* Detailed descriptions */}

            <FieldsRow>
              <DrawerField
                id="service-detailed-ar"
                label={t("services.drawer.detailedAr")}
                value={form.detailedDescription}
                onChange={(value) => updateField("detailedDescription", value)}
                multiline
                rows={3}
              />

              <DrawerField
                id="service-detailed-en"
                label={t("services.drawer.detailedEn")}
                dir="ltr"
                value={form.englishDetailedDescription}
                onChange={(value) =>
                  updateField("englishDetailedDescription", value)
                }
                multiline
                rows={3}
              />
            </FieldsRow>

            {/* Eligibility requirements */}

            <FieldsRow>
              <DrawerField
                id="service-eligibility-ar"
                label={t("services.drawer.eligibilityAr")}
                value={form.eligibilityText}
                onChange={(value) => updateField("eligibilityText", value)}
                multiline
                rows={3}
              />

              <DrawerField
                id="service-eligibility-en"
                label={t("services.drawer.eligibilityEn")}
                dir="ltr"
                value={form.englishEligibilityText}
                onChange={(value) =>
                  updateField("englishEligibilityText", value)
                }
                multiline
                rows={3}
              />
            </FieldsRow>

            {/* Required information */}

            <FieldsRow>
              <DrawerField
                id="service-information-ar"
                label={t("services.drawer.requiredAr")}
                value={form.requiredInformationText}
                onChange={(value) =>
                  updateField("requiredInformationText", value)
                }
                multiline
                rows={3}
              />

              <DrawerField
                id="service-information-en"
                label={t("services.drawer.requiredEn")}
                dir="ltr"
                value={form.englishRequiredInformationText}
                onChange={(value) =>
                  updateField("englishRequiredInformationText", value)
                }
                multiline
                rows={3}
              />
            </FieldsRow>
          </DrawerBody>

          <DrawerFooter>
            <Button type="submit" variant="primary" size="large">
              {t(isNew ? "services.drawer.create" : "services.drawer.save")}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="large"
              onClick={onClose}
            >
              {t("services.drawer.cancel")}
            </Button>
          </DrawerFooter>
        </DrawerForm>
      </DrawerPanel>
    </DrawerOverlay>
  );
}

export default EditServiceDrawer;
