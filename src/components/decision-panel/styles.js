import styled, { css } from "styled-components";

export const DecisionPanel = styled.section`
  padding: 22px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--ink-900);

  display: flex;
  flex-direction: column;
  gap: 14px;

  h3 {
    font-family: var(--font-heading);
    font-size: var(--font-size-h3);
    color: var(--gold-200);
    font-weight: 600;
  }

  > p:first-of-type {
    color: var(--ink-400);
    font-size: var(--font-size-sm);
  }

  label {
    color: var(--ink-200);
    font-size: calc(var(--font-size-sm) + 2px);

    display: flex;
    gap: 4px;
    align-items: center;

    .asterisk {
      color: var(--gold-500);
    }
  }

  .textarea-container {
    position: relative;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    border: 1px solid var(--ink-700);
    border-radius: 10px;
    background: var(--ink-950);
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      box-shadow 0.2s ease;

    &:hover {
      border-color: var(--gold-400);
      background: var(--ink-800);
    }

    &:focus-within {
      border-color: var(--gold-500);
      background: var(--ink-800);
      box-shadow: var(--focus-ring);
    }

    textarea {
      display: block;
      width: 100%;
      min-height: 96px;
      resize: none;
      overflow-y: auto;

      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }

      /* resize: vertical; */
      background: transparent;
      padding: 12px 14px;

      color: var(--ink-0);
      font: inherit;
      outline: none;
      border: none;

      &::placeholder {
        color: var(--ink-400);
      }
    }

    .char-count {
      align-self: flex-end;
      padding: 0 14px 4px;
      color: var(--ink-500);
      font-size: var(--font-size-sm);
      line-height: 1.6;
      text-align: end;
    }
  }

  .decision-footer {
    /* margin: 14px 0 0; */
    color: var(--ink-400);
    font-size: var(--font-size-sm);
    line-height: 1.6;
  }

  .note {
    color: var(--gold-400);
    font-size: var(--font-size-sm);
    line-height: 1.6;

    display: flex;
    gap: 6px;
    align-items: center;
  }
`;

export const DecisionChoices = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  /* margin: 18px 0; */
`;

export const DecisionChoice = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 12px 14px;

  border: 1px solid
    ${({ $selected }) => ($selected ? "var(--gold-500)" : "var(--ink-700)")};
  border-radius: 10px;
  background: ${({ $selected }) =>
    $selected ? "var(--ink-800)" : "transparent"};
  color: ${({ $selected }) => ($selected ? "var(--ink-0)" : "var(--ink-400)")};
  cursor: pointer;
  font: inherit;
  text-align: start;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: ${({ $selected }) =>
      $selected ? "var(--gold-500)" : "var(--gold-400)"};
    background: var(--ink-800);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
    transform: translateY(-1px);
  }

  &:focus-visible {
    border-color: var(--gold-500);
    outline: none;
    box-shadow: var(--focus-ring);
  }

  > div {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .choice-icon {
    display: grid;
    width: 32px;
    height: 32px;
    flex: 0 0 32px;
    place-items: center;
    border-radius: 50%;
    background: ${({ $variant }) =>
      $variant === "approved"
        ? "var(--success-100)"
        : $variant === "rejected"
          ? "var(--error-100)"
          : "var(--info-100)"};
  }

  .radio {
    position: relative;
    width: 18px;
    height: 18px;
    flex: 0 0 18px;
    border: 2px solid
      ${({ $selected }) => ($selected ? "var(--gold-400)" : "var(--ink-600)")};
    border-radius: 50%;
    background: ${({ $selected }) =>
      $selected ? "var(--gold-400)" : "transparent"};
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease;

    &::after {
      position: absolute;
      inset: 4px;
      border-radius: 50%;
      background: var(--ink-900);
      content: "";
      opacity: ${({ $selected }) => ($selected ? 1 : 0)};
      transition: opacity 0.2s ease;
    }
  }
`;

export const CompletedState = styled.section`
  padding: 20px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--ink-900);
  color: inherit;
`;

export const CompletedMessage = styled.div`
  /* color: ${({ $rejected }) =>
    $rejected ? "var(--ink-0)" : "var(--success-600)"}; */
  color: var(--ink-0);
  background: ${({ $rejected }) =>
    $rejected ? "var(--error-600)" : "var(--success-600)"};
  padding: 14px;
  border-radius: 12px;

  display: flex;
  flex-direction: column;
  gap: 16px;

  & > div:first-child {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  & > div:first-child > div {
    display: flex;
    flex-direction: column;
    /* gap: 5px; */

    strong {
      font-size: var(--font-size);
      font-weight: 400;
    }

    span {
      /* color: ${({ $rejected }) =>
        $rejected ? "rgba(255, 255, 255, 0.88)" : "var(--ink-500)"}; */
      font-size: var(--font-size-sm);
    }
  }
`;

export const CompletedReason = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: start;
  gap: 5px;
  line-height: 1.6;
  text-align: start;

  strong {
    font-size: calc(var(--font-size-sm) + 2px);
    text-align: start;
  }
  span {
    font-size: var(--font-size-sm);
    text-align: start;
  }
`;
