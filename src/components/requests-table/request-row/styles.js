import styled from "styled-components";

export const RequestRowStyles = styled.tr`
  && {
    height: 66px;
    transition: background 0.2s;
  }

  &&:hover {
    background: var(--gold-100);
  }

  && td {
    padding-block: 10px;
    border-bottom: 0;
    color: var(--ink-700);
    font-family: var(--font-body);
    font-size: 14px;
  }

  .cell {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  .request-id {
    color: var(--ink-900);
    font-family: var(--font-heading);
    font-weight: 500;
    white-space: nowrap;
  }

  .date {
    color: var(--ink-500);
    white-space: nowrap;
  }

  .applicant {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .applicant-name {
    color: var(--ink-900);
    font-family: var(--font-heading);
    font-size: 14px;
    font-weight: 500;
  }

  .applicant-email {
    color: var(--ink-500);
    font-size: var(--font-size-sm);
    direction: ltr;
  }

  .unassigned {
    padding: 2px 8px;
    border: 1px dashed var(--border-strong);
    border-radius: 6px;
    color: var(--ink-500);
    font-size: var(--font-size-sm);
    white-space: nowrap;
  }

  .review-action {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px;
    border: 0;
    background: transparent;
    color: var(--gold-700);
    font-family: var(--font-heading);
    font-size: 14px;
    white-space: nowrap;
    cursor: pointer;
  }
`;
