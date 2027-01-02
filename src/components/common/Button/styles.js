import styled from "styled-components";

export const variants = {
  primary: {
    background: "var(--gold-500)",
    color: "var(--ink-950)",
    border: "none",
  },
  dark: {
    background: "var(--ink-900)",
    color: "var(--ink-0)",
    border: "none",
  },
  outline: {
    background: "transparent",
    color: "var(--ink-900)",
    border: "1.2px solid var(--ink-300)",
  },
  ghost: {
    background: "transparent",
    color: "var(--ink-700)",
    border: "none",
  },
  success: {
    background: "var(--success-600)",
    color: "var(--ink-0)",
    border: "none",
  },
  danger: {
    background: "var(--error-600)",
    color: "var(--ink-0)",
    border: "none",
  },
};

export const sizes = {
  large: {
    height: "52px",
    padding: "0 28px",
    fontSize: "16px",
    fontWeight: 600,
    iconSize: "20px",
  },
  medium: {
    height: "44px",
    padding: "0 22px",
    fontSize: "16px",
    fontWeight: 600,
    iconSize: "18px",
  },
  small: {
    height: "34px",
    padding: "0 14px",
    fontSize: "14px",
    fontWeight: 500,
    iconSize: "16px",
  },
};

export const ButtonWrapper = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  border-radius: 999px;
  cursor: pointer;
  font-family: "Cairo", sans-serif;
  line-height: 1.5;
  white-space: nowrap;
  transition:
    background 0.2s ease,
    opacity 0.2s ease;

  background: ${({ $variant }) =>
    (variants[$variant] || variants.primary).background};

  color: ${({ $variant }) => (variants[$variant] || variants.primary).color};

  border: ${({ $variant }) => (variants[$variant] || variants.primary).border};

  height: ${({ $size }) => (sizes[$size] || sizes.large).height};

  padding: ${({ $size }) => (sizes[$size] || sizes.large).padding};

  font-size: ${({ $size }) => (sizes[$size] || sizes.large).fontSize};

  font-weight: ${({ $size }) => (sizes[$size] || sizes.large).fontWeight};

  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "fit-content")};

  .button-icon {
    /* display: inline-flex; */
    /* align-items: center; */
    /* justify-content: center; */
    /* font-size: ${({ $size }) => (sizes[$size] || sizes.large).iconSize}; */
  }

  &:hover:not(:disabled) {
    opacity: 0.88;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid #ad9a64;
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
