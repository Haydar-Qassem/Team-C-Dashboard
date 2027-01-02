import Button from "../../../common/Button";
import LiquidArrowButton from "../../../common/liquid-arrow-button";
import MaskedIcon from "../../../common/masked-icon";

import { TableStateLayoutStyles } from "./styles";

function TableStateLayout({
  icon: Icon,
  variant = "empty",
  title,
  description,
  actionLabel,
  actionIcon,
  actionVariant = "outline",
  onAction,
}) {
  return (
    <TableStateLayoutStyles $variant={variant}>
      <div className="state-icon" aria-hidden="true">
        {typeof Icon === "string" ? (
          <MaskedIcon src={Icon} size={30} />
        ) : (
          Icon && <Icon />
        )}
      </div>

      <div className="state-copy">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>

      {onAction && actionLabel && (
        <LiquidArrowButton
          label={actionLabel}
          variant={actionVariant}
          size="medium"
          icon={actionIcon}
          onClick={onAction}
        />
      )}
    </TableStateLayoutStyles>
  );
}

export default TableStateLayout;
