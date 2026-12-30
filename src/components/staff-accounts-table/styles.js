import styled from "styled-components";

export const StaffAccountsTableStyles = styled.div`
  width: 100%;
  min-width: 0;

  .table-card {
    width: 100%;
    background: var(--ink-0);
    border: 1px solid var(--ink-200);
    border-radius: 16px;
    overflow: visible;
  }

  .table-scroll {
    width: 100%;
    overflow-x: auto;
    border-radius: 16px;
  }

  .table-header,
  .account-row {
    display: grid;
    grid-template-columns:
      minmax(230px, 1fr)
      140px
      180px
      140px
      110px
      90px;
    align-items: center;
    gap: 0;
    padding-inline: 20px;
  }

  .table-header {
    min-width: 960px;
    min-height: 42px;
    background: var(--ink-900);
    color: var(--gold-300);
    font-family: "Cairo", sans-serif;
    font-size: 12px;
    font-weight: 600;
  }

  .table-header > div:not(.employee-column),
  .actions-column {
    display: flex;
    align-items: center;
    /* justify-content: flex-end; */
  }

  .table-body {
    width: 100%;
  }

  .empty-state {
    padding: 40px 20px;
    text-align: center;
    color: var(--ink-500);
    font-size: 14px;
  }

  @media (max-width: 1024px) {
    .table-scroll {
      overflow: visible;
    }

    .table-header {
      display: none;
    }

    .table-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 12px;
    }

    .table-card {
      border: none;
      background: transparent;
      overflow: visible;
    }
  }

  @media (max-width: 480px) {
    .table-body {
      padding: 8px;
      gap: 10px;
    }
  }
`;
