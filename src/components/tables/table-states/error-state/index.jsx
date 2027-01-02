import { FiAlertCircle } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import TableStateLayout from "../table-state-layout";

function ErrorState({ title, description, actionLabel, onAction }) {
  const { t } = useTranslation();

  return (
    <TableStateLayout
      icon={FiAlertCircle}
      variant="error"
      title={title || t("tables.states.errorTitle")}
      description={description || t("tables.states.errorDescription")}
      actionLabel={actionLabel || t("tables.states.retry")}
      onAction={onAction}
    />
  );
}

export default ErrorState;
