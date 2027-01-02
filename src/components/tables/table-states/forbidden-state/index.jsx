import { FiLock } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import TableStateLayout from "../table-state-layout";

function ForbiddenState({ title, description }) {
  const { t } = useTranslation();

  return (
    <TableStateLayout
      icon={FiLock}
      variant="forbidden"
      title={title || t("tables.states.forbiddenTitle")}
      description={description || t("tables.states.forbiddenDescription")}
    />
  );
}

export default ForbiddenState;
