import { ButtonWrapper } from "./styles";

function Button({
  children,
  variant = "primary",
  size = "large",
  icon,
  disabled = false,
  fullWidth = false,
  type = "button",
  onClick,
  ...props
}) {
  return (
    <ButtonWrapper
      type={type}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {icon && <span className="button-icon">{icon}</span>}
      {children}
    </ButtonWrapper>
  );
}

export default Button;
