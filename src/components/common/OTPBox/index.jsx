import { OtpWrapper } from "./styles";

const OTPBox = ({
  value = "",
  onChange,
  length = 4,
  error = false,
  disabled = false,
  ...props
}) => (
  <OtpWrapper $error={error} $length={length}>
    {Array.from({ length }, (_, index) => (
      <input
        key={index}
        className={value[index] ? "filled" : ""}
        type="text"
        inputMode="numeric"
        maxLength={1}
        value={value[index] || ""}
        disabled={disabled}
        aria-label={`Digit ${index + 1}`}
        onChange={(e) => {
          const digit = e.target.value.replace(/\D/g, "").slice(-1);

          const nextValue = value.split("");
          nextValue[index] = digit;

          onChange?.(nextValue.join(""));
        }}
        {...(index === 0 ? props : {})}
      />
    ))}
  </OtpWrapper>
);

export default OTPBox;
