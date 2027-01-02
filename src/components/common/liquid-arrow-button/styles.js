import styled from "styled-components";

export const Button = styled.button`
  display: inline-block;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  font-family: inherit;
  cursor: pointer;

  svg {
    display: block;
    height: var(--liquid-height, 64px);
    width: auto;
    overflow: visible;
  }

  .shape {
    fill: var(--liquid-bg, #fff);
  }

  .label {
    fill: var(--liquid-color, #000);
    font-size: 54px;
  }

  .arrow {
    fill: none;
    stroke: var(--liquid-color, #000);
    stroke-width: 4.5;
  }

  &:focus-visible {
    outline: 2px solid var(--liquid-bg, #fff);
    outline-offset: 4px;
  }

  /* في العربية تنتقل الدائرة إلى اليسار وينعكس السهم */
  [dir="rtl"] & .mirror {
    transform: translate(var(--width), 0) scale(-1, 1);
  }

  [dir="rtl"] & .label {
    transform: translateX(var(--offset));
  }
`;
