import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import styled from "styled-components";

const InputWrapper = styled.div`
  position: relative;
  margin-bottom: 22px;
  width: 100%;
`;

const StyledLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: var(--ink-800);
  font-family: var(--font-heading);
  font-size: var(--font-size);
  font-weight: var(--font-weight-semibold);
  line-height: 1.5;
  text-align: start;
`;

const InputFieldContainer = styled.div`
  position: relative;
  width: 100%;
`;

const StyledInput = styled.input`
  width: 100%;
  min-height: 52px;
  padding: 0 1rem;
  padding-inline-end: ${(props) => (props.$isPassword ? "3rem" : "1rem")};
  border: 1px solid
    ${(props) => {
      if (props.$hasError) return "var(--danger)";
      return props.$isValid ? "var(--ink-200)" : "var(--gold-200)";
    }};
  border-radius: 1rem;
  background: ${(props) =>
    props.$isValid ? "var(--ink-50)" : "var(--surface)"};
  color: var(--ink-900);
  font-family: var(--font-body);
  font-size: var(--font-size);
  line-height: 1.5;
  outline: none;
  resize: ${(props) => (props.$isTextarea ? "vertical" : "none")};
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;

  &::placeholder {
    color: var(--ink-400);
  }

  &:focus {
    border-color: ${(props) =>
      props.$hasError
        ? "var(--danger)"
        : props.$isValid
          ? "var(--ink-200)"
          : "var(--gold-500)"};
    background: ${(props) =>
      props.$isValid ? "var(--ink-50)" : "var(--surface)"};
    box-shadow: ${(props) =>
      props.$hasError
        ? "0 0 0 3px var(--danger-bg)"
        : "0 0 0 3px rgba(173, 154, 100, 0.2)"};
  }

  ${(props) =>
    props.$isTextarea &&
    `
      min-height: 8rem;
      padding-block: 0.75rem;
    `}

  &[aria-invalid="true"] {
    border-color: var(--danger);
  }
`;

const PasswordToggle = styled.button`
  display: grid;
  width: 2rem;
  height: 2rem;
  place-items: center;
  position: absolute;
  inset-inline-end: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #7f8eae;
  cursor: pointer;
  font-size: 1rem;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    background: var(--gold-100);
    color: var(--gold-800);
  }

  &:focus-visible {
    outline: 2px solid var(--focus-border);
    outline-offset: 2px;
  }
`;

const ErrorText = styled.div`
  position: absolute;
  top: calc(100% + 0.25rem);
  inset-inline-start: 0;
  color: var(--danger);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  line-height: 1.2;
`;

const InputComponent = ({
  fieldLabel,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  type = "text",
  autoComplete,
  showPasswordLabel = "Show password",
  hidePasswordLabel = "Hide password",
  error,
  touched,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isTextarea = type === "textarea";
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <InputWrapper>
      <StyledLabel htmlFor={name}>{fieldLabel}</StyledLabel>
      <InputFieldContainer>
        <StyledInput
          as={isTextarea ? "textarea" : "input"}
          rows={isTextarea ? 4 : undefined}
          id={name}
          name={name}
          type={isTextarea ? undefined : inputType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={touched && Boolean(error)}
          aria-describedby={touched && error ? `${name}-error` : undefined}
          $isPassword={isPassword}
          $isTextarea={isTextarea}
          $isValid={Boolean(value) && !error}
          $hasError={touched && Boolean(error)}
        />
        {isPassword && (
          <PasswordToggle
            type="button"
            aria-label={showPassword ? hidePasswordLabel : showPasswordLabel}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((visible) => !visible)}
          >
            {showPassword ? (
              <FiEyeOff aria-hidden="true" />
            ) : (
              <FiEye aria-hidden="true" />
            )}
          </PasswordToggle>
        )}
      </InputFieldContainer>
      {touched && error ? (
        <ErrorText id={`${name}-error`}>{error}</ErrorText>
      ) : null}
    </InputWrapper>
  );
};

export default InputComponent;
