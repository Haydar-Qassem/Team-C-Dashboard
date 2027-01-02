import { FiRefreshCw, FiCheckCircle } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import LiquidArrowButton from "../../common/liquid-arrow-button";
import { RefreshCw } from "lucide-react";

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

      {/* <button
        type="button"
        className={`refresh-button ${refreshing ? "is-refreshing" : ""}`}
        onClick={onRefresh}
        disabled={refreshing || !onRefresh}
        aria-label={t("tables.refresh.action")}
        aria-busy={refreshing}
      >
        <FiRefreshCw className="refresh-icon" />
        <span>{t("tables.refresh.action")}</span>
      </button> */}

      {/* <LiquidArrowButton
        label="تحديث"
        icon={<RefreshCw />}
        loading={refreshing}
        onClick={onRefresh}
        // disabled={refreshing || !onRefresh}
        // aria-label={t("tables.refresh.action")}
        // aria-busy={refreshing}
      /> */}

      {/* <LiquidArrowButton
        label={t("tables.refresh.action")}
        icon={<FiRefreshCw />}
        size="small"
        variant="primary"
        loading={refreshing}
        disabled={!onRefresh}
        onClick={onRefresh}
      /> */}

      <LiquidArrowButton label="إضافة خدمة" variant="ghost" size="small" />
    </RefreshControlStyles>
  );
}

export default TableRefreshControl;
