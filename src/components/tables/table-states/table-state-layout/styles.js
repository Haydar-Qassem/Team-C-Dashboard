import styled from "styled-components";

export const TableStateLayoutStyles = styled.div`
  min-height: 300px;
  width: 100%;
  padding: 36px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  text-align: center;

  .state-icon {
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    border-radius: 50%;

    background: ${({ $variant }) =>
      $variant === "error"
        ? "#fbefed"
        : $variant === "forbidden"
          ? "#fff4e5"
          : "var(--ink-50)"};

    color: ${({ $variant }) =>
      $variant === "error"
        ? "#b4534b"
        : $variant === "forbidden"
          ? "#b7791f"
          : "var(--gold-700)"};

    svg {
      width: 24px;
      height: 24px;
      stroke-width: 1.7;
    }
  }

  .state-copy {
    max-width: 420px;
  }

  h3 {
    margin: 0;
    color: var(--ink-900);
    font-family: "Cairo", sans-serif;
    font-size: 16px;
    font-weight: 700;
  }

  p {
    margin: 6px 0 0;
    color: var(--ink-500);
    font-size: 13px;
    line-height: 1.8;
  }

  button {
    min-height: 38px;
    padding: 0 18px;
    border: 1px solid var(--ink-200);
    border-radius: 999px;
    background: var(--ink-900);
    color: var(--ink-0);
    font: inherit;
    font-size: 13px;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  button:hover {
    background: var(--ink-800);
  }

  button:focus-visible {
    outline: 2px solid var(--gold-600);
    outline-offset: 3px;
  }

  @media (max-width: 480px) {
    min-height: 240px;
    padding: 28px 16px;
  }
`;
