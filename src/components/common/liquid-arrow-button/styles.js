import styled from "styled-components";

export const Wrapper = styled.button`
  display: inline-block;
  width: fit-content;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  font-family: "Cairo", sans-serif;
  cursor: pointer;

  svg {
    display: block;
    height: ${({ $height }) => $height};
    width: auto;
    overflow: visible;
  }

  .shape {
    stroke-width: 1.2px;
    vector-effect: non-scaling-stroke;
  }

  .arrow {
    fill: none;
    stroke-width: 1.8px;
    vector-effect: non-scaling-stroke;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid var(--gold-500);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* في العربية تنتقل الدائرة إلى اليسار وينعكس السهم */
  [dir="rtl"] & .mirror {
    transform: translate(var(--width), 0) scale(-1, 1);
  }

  [dir="rtl"] & .label {
    transform: translateX(var(--offset));
  }
`;
