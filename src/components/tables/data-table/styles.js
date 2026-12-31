import styled from "styled-components";

export const DataTableStyles = styled.div`
  width: 100%;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--ink-200);
  border-radius: 16px;
  background: var(--ink-0);

  .table-scroll {
    width: 100%;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    -webkit-overflow-scrolling: touch;
  }

  table {
    width: 100%;
    min-width: 760px;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: auto;
  }

  thead {
    background: var(--ink-900);
  }

  th {
    height: 42px;
    padding: 10px 16px;
    color: var(--gold-300);
    font-family: "Cairo", sans-serif;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    text-align: start;
  }

  td {
    min-height: 64px;
    padding: 12px 16px;
    color: var(--ink-800);
    font-size: 14px;
    border-bottom: 1px solid var(--ink-100);
    vertical-align: middle;
  }

  tbody tr:nth-of-type(even) {
    background: var(--ink-50);
  }

  tbody tr {
    transition: background 0.15s ease;
  }

  tbody tr:hover {
    background: var(--gold-50);
  }

  tbody tr:last-child td {
    border-bottom: 0;
  }

  .align-center { text-align: center; }
  .align-end { text-align: end; }
  .align-start { text-align: start; }

  .state-cell {
    padding: 0;
    border-bottom: 0;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 768px) {
    border-radius: 12px;

    table {
      min-width: 680px;
    }

    th,
    td {
      padding-inline: 12px;
    }
  }
`;
