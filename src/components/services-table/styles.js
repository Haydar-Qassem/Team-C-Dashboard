import styled from "styled-components";

export const ServicesTableWrapper = styled.div`
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--ink-200);
  border-radius: 16px;
  background: var(--ink-0);

  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: auto;
  }

  thead {
    background: var(--ink-900);
    color: var(--ink-0);
  }

  th {
    height: 38px;
    padding: 8px 14px;
    color: var(--gold-300);
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
  }

  th:first-child {
    text-align: start;
    padding-inline-start: 24px;
  }

  td:first-child {
    padding-inline-start: 24px;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .empty-state {
    padding: 36px 16px;
    text-align: center;
    color: var(--ink-500);
    font-size: var(--font-size-sm);
  }
`;
