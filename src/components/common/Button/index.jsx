import MaskedIcon from "../masked-icon";
import { ButtonWrapper } from "./styles";

const iconsizes = {
  L: 20,
  M: 18,
  S: 16,
};

const iconcolors = {
  primary: "var(--ink-950)",
  dark: "var(--ink-0)",
  outline: "var(--ink-900)",
  ghost: "var(--ink-700)",
  success: "var(--ink-0)",
  danger: "var(--ink-0)",
};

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
      {children}
      {/* {icon && <span className="button-icon">{icon}</span>} */}
      {icon && (
        <MaskedIcon
          className="button-icon"
          src={icon}
          size={iconsizes[size]}
          color={iconcolors[variant]}
        />
      )}
    </ButtonWrapper>
  );
}

export default Button;
