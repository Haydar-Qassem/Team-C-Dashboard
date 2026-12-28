import { ToggleWrapper } from "./styles";

const Toggle = ({ on = false, onChange, disabled = false, ...props }) => (
  <ToggleWrapper
    type="button"
    role="switch"
    aria-checked={on}
    $on={on}
    disabled={disabled}
    onClick={() => onChange?.(!on)}
    {...props}
  />
);

export default Toggle;
