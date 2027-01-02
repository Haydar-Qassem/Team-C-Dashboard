import { TableStateLayoutStyles } from "./styles";

function TableStateLayout({
  icon: Icon,
  variant = "empty",
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <TableStateLayoutStyles $variant={variant}>
      <div className="state-icon" aria-hidden="true">
        {Icon && <Icon />}
      </div>

      <div className="state-copy">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>

      {onAction && actionLabel && (
        <button type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </TableStateLayoutStyles>
  );
}

export default TableStateLayout;
