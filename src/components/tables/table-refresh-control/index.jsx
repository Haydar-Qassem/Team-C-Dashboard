import { FiCheckCircle, FiRefreshCw } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import LiquidArrowButton from "../../common/liquid-arrow-button";

import { RefreshControlStyles } from "./styles";

function TableRefreshControl({ lastUpdatedAt, refreshing = false, onRefresh }) {
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage || i18n.language;

  const formattedTime = lastUpdatedAt
    ? new Intl.DateTimeFormat(language, {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(lastUpdatedAt))
    : null;

  return (
    <RefreshControlStyles>
      <div className="last-updated">
        <FiCheckCircle aria-hidden="true" />

        <span>
          {formattedTime
            ? t("tables.refresh.lastUpdated", {
                time: formattedTime,
              })
            : t("tables.refresh.notUpdated")}
        </span>
      </div>

      <LiquidArrowButton
        label={t("tables.refresh.action")}
        icon={<FiRefreshCw />}
        size="small"
        variant="ghost"
        loading={refreshing}
        disabled={!onRefresh}
        onClick={onRefresh}
        rotateIconOnHover
      />
    </RefreshControlStyles>
  );
}

export default TableRefreshControl;
