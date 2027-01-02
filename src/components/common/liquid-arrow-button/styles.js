import styled, { keyframes } from "styled-components";

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
`;

export const Wrapper = styled.button`
  display: inline-block;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "fit-content")};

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

  ${({ $fullWidth }) =>
    $fullWidth &&
    `
      svg {
        width: 100%;
        height: auto;
      }
    `}

  .shape {
    stroke-width: 1.2px;
    vector-effect: non-scaling-stroke;
  }

  .arrow {
    fill: none;
    stroke-width: 1.8px;
    vector-effect: non-scaling-stroke;
  }

  .icon-slot {
    overflow: visible;
    pointer-events: none;
  }

  .icon-content {
    width: 64px;
    height: 64px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: inherit;
  }

  .icon-content > svg {
    width: var(--icon-size);
    height: var(--icon-size);
    flex-shrink: 0;
  }

  .icon-content > span {
    flex-shrink: 0;
  }

  .icon-content {
    width: 64px;
    height: 64px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: inherit;
  }

  .icon-motion {
    display: flex;
    align-items: center;
    justify-content: center;

    transform: rotate(0deg);
    transform-origin: center;

    transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  .icon-motion > svg {
    width: var(--icon-size);
    height: var(--icon-size);
    flex-shrink: 0;
  }

  .icon-motion.is-loading {
    animation: refresh-spin 0.8s linear infinite;
    transition: none;
  }

  @keyframes refresh-spin {
    from {
      transform: rotate(0deg);
    }

    to {
      transform: rotate(360deg);
    }
  }

  /* Hover rotation */
  ${({ $rotateIconOnHover }) =>
    $rotateIconOnHover &&
    `
      &:hover:not(:disabled) .icon-motion:not(.is-loading) {
        transform: rotate(45deg);
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    .icon-motion {
      transition: none;
    }

    .icon-motion.is-loading {
      animation: none;
    }
  }

  .label {
    font-family: "Cairo", sans-serif;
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

  [dir="rtl"] & .mirror {
    transform: translate(var(--width), 0) scale(-1, 1);
  }

  [dir="rtl"] & .label {
    transform: translateX(var(--offset));
  }

  @media (prefers-reduced-motion: reduce) {
    .refresh-button,
    .refresh-icon {
      transition: none;
    }

    .refresh-button.is-refreshing .refresh-icon {
      animation: none;
    }
  }
`;
