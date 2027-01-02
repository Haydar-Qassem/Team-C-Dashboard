import { FiInbox } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import TableStateLayout from "../table-state-layout";

function EmptyState({
  title,
  description,
  actionLabel,
  actionIcon,
  onAction,
}) {
  const { t } = useTranslation();

  return (
    <TableStateLayout
      icon={FiInbox}
      variant="empty"
      title={title || t("tables.states.emptyTitle")}
      description={description || t("tables.states.emptyDescription")}
      actionLabel={actionLabel}
      actionIcon={actionIcon}
      onAction={onAction}
    />
  );
}

export default EmptyState;
