import styled from "styled-components";

export const ToggleWrapper = styled.button`
  position: relative;

  width: 44px;
  height: 24px;
  padding: 3px;

  border: none;
  border-radius: 999px;

  background: ${({ $on }) => ($on ? "var(--gold-500)" : "var(--ink-300)")};

  cursor: pointer;

  transition: background-color 220ms ease;

  &::after {
    content: "";
    position: absolute;

    top: 3px;
    left: 3px;

    width: 18px;
    height: 18px;

    border-radius: 50%;
    background: white;

    transform: translateX(${({ $on }) => ($on ? "20px" : "0")});

    transition: transform 220ms cubic-bezier(0.2, 0, 0, 1);
  }

  &:active:not(:disabled)::after {
    scale: 0.92;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--gold-500);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::after {
      transition: none;
    }
  }
`;
