import styled from "styled-components";

export const OtpWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  input {
    width: 52px;
    height: 60px;
    padding: 0;

    /* border: 1px solid var(--ink-200); */
    border: 0;
    outline: none;
    border-radius: 12px;

    background: var(--ink-50);
    color: var(--ink-900);

    text-align: center;
    /* font:
      700 26px "Cairo",
      sans-serif; */

    /* outline: none; */

    box-shadow: inset 0 0 0 1px var(--ink-200);

    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      box-shadow 0.2s ease;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &.filled {
      box-shadow: inset 0 -3px 0 0 var(--gold-400);
      /* inset 0 0 0 1px var(--ink-200); */
      background: var(--gold-50);
      /* border-color: transparent; */
      /* border-color: var(--gold-400); */
    }

    &:focus {
      /* border: 1px solid var(--gold-500); */
      background: var(--gold-50);
      box-shadow: inset 0 0 0 1.5px var(--gold-400);
    }
  }

  ${({ $error }) =>
    $error &&
    `
    input {
      border-color: var(--error-600);
      background: var(--error-100);
    }

    input:focus {
      box-shadow: 0 0 0 3px rgba(184, 58, 50, 0.15);
    }
  `}
`;
