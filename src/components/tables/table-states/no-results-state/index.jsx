import { FiSearch } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import TableStateLayout from "../table-state-layout";

function NoResultsState({ title, description, actionLabel, onAction }) {
  const { t } = useTranslation();

  return (
    <TableStateLayout
      icon={FiSearch}
      variant="no-results"
      title={title || t("tables.states.noResultsTitle")}
      description={description || t("tables.states.noResultsDescription")}
      actionLabel={actionLabel || t("tables.states.clearFilters")}
      onAction={onAction}
    />
  );
}

export default NoResultsState;
