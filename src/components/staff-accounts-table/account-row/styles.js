import styled from "styled-components";

export const AccountRowStyles = styled.tr`
  height: 68px;
  background: ${({ $striped }) =>
    $striped ? "var(--ink-50)" : "var(--ink-0)"};

  td {
    white-space: nowrap;
    color: var(--ink-700);
  }

  .employee-column {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .avatar {
    width: 40px;
    height: 40px;
    flex: 0 0 40px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--ink-900);
    color: var(--gold-400);
    font-family: "Cairo", sans-serif;
    font-size: 14px;
    font-weight: 600;
  }

  .employee-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .employee-name {
    max-width: 220px;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--ink-900);
    font-family: "Cairo", sans-serif;
    font-size: 14px;
    font-weight: 600;
  }
  .employee-email {
    max-width: 220px;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--ink-500);
    font-size: 12px;
  }
  .muted {
    color: var(--ink-500);
  }

  .role-badge,
  .status {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    white-space: nowrap;
    font-size: 12px;
  }
  .role-badge {
    padding: 3px 9px;
    border-radius: 6px;
    font-weight: 600;
  }
  .role-badge.admin {
    background: var(--ink-900);
    color: var(--gold-400);
  }
  .role-badge.employee {
    background: var(--ink-100);
    color: var(--ink-700);
  }
  .status {
    font-size: 13px;
  }
  .status-dot {
    width: 8px;
    height: 8px;
    flex: 0 0 8px;
    border-radius: 50%;
  }
  .status.active {
    color: var(--success-600);
  }
  .status.active .status-dot {
    background: var(--success-600);
  }
  .status.disabled {
    color: var(--ink-500);
  }
  .status.disabled .status-dot {
    background: var(--ink-400);
  }

  .actions-column {
    display: flex;
    justify-content: center;
    gap: 5px;
  }
  .icon-button {
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    border: 1px solid var(--ink-200);
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
  }
  .icon-button:hover {
    background: var(--ink-100);
    border-color: var(--ink-300);
  }
  .icon-button:focus-visible {
    outline: 2px solid var(--gold-600);
    outline-offset: 2px;
  }
  .more-wrapper {
    position: relative;
  }
  .action-menu {
    position: absolute;
    top: calc(100% + 8px);
    inset-inline-end: 0;
    z-index: 20;
    display: flex;
    flex-direction: column;
    min-width: 170px;
    padding: 6px;
    background: var(--ink-0);
    border: 1px solid var(--ink-200);
    border-radius: 10px;
    box-shadow: 0 8px 24px rgb(26 42 74 / 12%);
  }
  .action-menu button {
    width: 100%;
    padding: 10px 12px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--ink-700);
    font: inherit;
    font-size: 13px;
    text-align: start;
    cursor: pointer;
  }
  .action-menu button:hover {
    background: var(--ink-50);
  }

  .role-badge.staff {
    background: var(--ink-100);
    color: var(--ink-700);
  }

  .role-badge.admin {
    background: var(--ink-900);
    color: var(--gold-400);
  }

  .status.deactivated {
    color: var(--ink-500);
  }

  .status.deactivated .status-dot {
    background: var(--ink-400);
  }
`;
