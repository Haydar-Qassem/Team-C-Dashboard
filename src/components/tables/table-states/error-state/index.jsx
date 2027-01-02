import { useTranslation } from "react-i18next";

import TableStateLayout from "../table-state-layout";
import WifiOffIcon from "../../../../assets/icons/wifi-off.svg";
import RefreshIcon from "../../../../assets/icons/refresh.svg";

function ErrorState({ title, description, actionLabel, onAction }) {
  const { t } = useTranslation();

  return (
    <TableStateLayout
      icon={WifiOffIcon}
      variant="error"
      title={title || t("tables.states.errorTitle")}
      description={description || t("tables.states.errorDescription")}
      actionLabel={actionLabel || t("tables.states.retry")}
      actionIcon={RefreshIcon}
      actionVariant="dark"
      onAction={onAction}
    />
  );
}

export default ErrorState;
