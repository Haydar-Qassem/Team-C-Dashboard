import { FiAlertCircle, FiInbox, FiSearch } from "react-icons/fi";

import { TableStateStyles } from "./styles";

const stateIcons = {
  error: FiAlertCircle,
  empty: FiInbox,
  "no-results": FiSearch,
};

function TableState({
  variant = "empty",
  title,
  description,
  actionLabel,
  onAction,
}) {
  const Icon = stateIcons[variant] || FiInbox;

  return (
    <TableStateStyles $variant={variant}>
      <div className="state-icon" aria-hidden="true">
        <Icon />
      </div>

      <div className="state-copy">
        <h3>{title}</h3>

        {description && <p>{description}</p>}
      </div>

      {onAction && (
        <button type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </TableStateStyles>
  );
}

export default TableState;
