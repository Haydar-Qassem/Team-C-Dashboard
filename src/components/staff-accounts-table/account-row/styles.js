import styled from "styled-components";

export const AccountRowStyles = styled.div`
  display: grid;

  grid-template-columns:
    minmax(230px, 1fr)
    140px
    180px
    140px
    110px
    90px;

  align-items: center;
  padding: 12px 20px;
  min-width: 960px;
  min-height: 64px;

  background: ${({ $striped }) =>
    $striped ? "var(--ink-50)" : "var(--ink-0)"};

  transition: background 0.2s ease;

  &:hover {
    background: var(--gold-50);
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
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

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
    /* align-items: flex-end; */
    min-width: 0;
  }

  .employee-name {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    color: var(--ink-900);
    font-family: "Cairo", sans-serif;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.5;
  }

  .employee-email {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    color: var(--ink-500);
    font-size: 12px;
    line-height: 1.6;
  }

  .account-field {
    display: flex;
    align-items: center;
    /* justify-content: flex-end; */
    min-width: 0;
  }

  .field-value {
    color: var(--ink-700);
    font-size: 14px;
    white-space: nowrap;
  }

  .field-value.muted {
    color: var(--ink-500);
  }

  .mobile-label {
    display: none;
  }

  .role-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;

    padding: 2px 10px;
    border-radius: 6px;

    font-family: "Cairo", sans-serif;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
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
    display: inline-flex;
    align-items: center;
    gap: 6px;

    font-family: "Cairo", sans-serif;
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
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
    gap: 4px;
  }

  .icon-button {
    width: 32px;
    height: 32px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: transparent;
    border: 1px solid var(--ink-200);
    border-radius: 50%;

    cursor: pointer;
    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }

  .icon-button:hover {
    background: var(--ink-100);
    border-color: var(--ink-300);
  }

  .more-wrapper {
    position: relative;
  }

  .action-menu {
    position: absolute;
    top: calc(100% + 8px);
    inset-inline-end: 0;
    z-index: 10;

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

    border: none;
    border-radius: 6px;
    background: transparent;

    color: var(--ink-700);
    font-family: inherit;
    font-size: 13px;
    text-align: start;

    cursor: pointer;
    transition: background 0.2s ease;
  }

  .action-menu button:hover {
    background: var(--ink-50);
  }

  @media (max-width: 1024px) {
    min-width: 0;
    width: 100%;
    padding: 16px;

    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      "employee employee"
      "role department"
      "lastLogin status"
      "actions actions";

    gap: 16px;

    border: 1px solid var(--ink-200);
    border-radius: 14px;
    background: var(--ink-0);

    &:hover {
      background: var(--ink-0);
    }

    .employee-column {
      grid-area: employee;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--ink-100);
    }

    .role-column {
      grid-area: role;
    }

    .department-column {
      grid-area: department;
    }

    .last-login-column {
      grid-area: lastLogin;
    }

    .status-column {
      grid-area: status;
    }

    .account-field {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 5px;
    }

    .mobile-label {
      display: block;
      color: var(--ink-400);
      font-family: "Cairo", sans-serif;
      font-size: 11px;
      font-weight: 600;
    }

    .actions-column {
      grid-area: actions;
      justify-content: flex-start;
      padding-top: 12px;
      border-top: 1px solid var(--ink-100);
    }
  }

  @media (max-width: 480px) {
    padding: 12px;

    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 14px 10px;

    .employee-name {
      font-size: 14px;
    }

    .employee-email {
      font-size: 11px;
    }

    .field-value,
    .status {
      font-size: 12px;
    }

    .role-badge {
      font-size: 11px;
    }
  }
`;
