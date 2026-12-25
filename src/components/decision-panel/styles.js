import styled, { css } from "styled-components";

export const DecisionPanel = styled.section`
  padding: 22px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--surface);

  h3 {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 17px;
  }

  .decision-footer {
    margin: 14px 0 0;
    color: var(--ink-500);
    font-size: 12px;
    line-height: 1.6;
  }
`;

export const DecisionChoices = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 18px 0;
`;

export const DecisionChoice = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px;
  border: 1px solid
    ${({ $selected }) => ($selected ? "var(--gold-500)" : "var(--ink-200)")};
  border-radius: 10px;
  background: ${({ $selected }) =>
    $selected ? "var(--ink-900)" : "var(--surface)"};
  color: ${({ $selected }) => ($selected ? "var(--ink-0)" : "var(--ink-700)")};
  cursor: pointer;
  font: inherit;
  text-align: start;

  .radio {
    width: 16px;
    height: 16px;
    margin-inline-start: auto;
    border: 1px solid currentColor;
    border-radius: 50%;
  }
`;

export const DecisionDescription = styled.p`
  margin: 8px 0 0;
  color: var(--ink-500);
  font-size: 12px;
  line-height: 1.6;
`;

export const ReasonField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin: 14px 0;

  label,
  span {
    color: var(--ink-500);
    font-size: 12px;
  }

  textarea {
    width: 100%;
    min-height: 96px;
    resize: vertical;
    padding: 10px 12px;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    background: var(--ink-50);
    color: var(--ink-900);
    font: inherit;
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
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: ${({ $rejected }) =>
    $rejected ? "var(--ink-0)" : "var(--success-600)"};

  div {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  span {
    color: ${({ $rejected }) =>
      $rejected ? "rgba(255, 255, 255, 0.88)" : "var(--ink-500)"};
    font-size: 13px;
  }
`;

export const CompletedReason = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 16px;
  padding: 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.14);
  font-size: 13px;
  line-height: 1.6;
`;

export const CompletedActions = styled.div`
  margin-top: 16px;

  ${({ $rejected }) =>
    $rejected &&
    css`
      button {
        color: var(--ink-0);
        border-color: rgba(255, 255, 255, 0.7);
      }
    `}
`;
