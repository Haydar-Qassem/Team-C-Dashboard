import { FiLock } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import TableStateLayout from "../table-state-layout";

function ForbiddenState({
  title,
  description,
  actionLabel,
  actionIcon,
  onAction,
}) {
  const { t } = useTranslation();

  return (
    <TableStateLayout
      icon={FiLock}
      variant="forbidden"
      title={title || t("tables.states.forbiddenTitle")}
      description={description || t("tables.states.forbiddenDescription")}
      actionLabel={actionLabel}
      actionIcon={actionIcon}
      onAction={onAction}
    />
  );
}

export default ForbiddenState;
