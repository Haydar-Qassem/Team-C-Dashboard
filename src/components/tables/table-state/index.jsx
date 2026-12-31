import { FiAlertCircle, FiInbox } from "react-icons/fi";

import { TableStateStyles } from "./styles";

function TableState({
  variant = "empty",
  title,
  description,
  actionLabel,
  onAction,
}) {
  const isError = variant === "error";
  const Icon = isError ? FiAlertCircle : FiInbox;

  return (
    <TableStateStyles $variant={variant}>
      <div className="state-icon" aria-hidden="true">
        <Icon />
      </div>
      <div className="state-copy">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      {isError && onAction && (
        <button type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </TableStateStyles>
  );
}

export default TableState;
