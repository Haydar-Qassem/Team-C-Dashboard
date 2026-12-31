import styled from "styled-components";

import DataTable from "../tables/data-table";

// "&&" raises specificity so these rules win over the shared DataTable styles
export const RequestsDataTable = styled(DataTable)`
  && {
    border: 0;
    border-radius: 0;
    background: transparent;
  }

  && .table-scroll {
    container-type: inline-size;
  }

  && table {
    /* 6 equal columns + the action column (0.7), minus the row edge padding */
    --column: calc((max(100cqw, 1000px) - 40px) / 6.7);
    min-width: 1000px;
    table-layout: fixed;
  }

  && th,
  && td {
    padding-inline: 0;
  }

  && th:first-child,
  && td:first-child {
    padding-inline-start: 20px;
  }

  && th:last-child,
  && td:last-child {
    padding-inline-end: 20px;
  }

  && th {
    padding-block: 12px;
    color: var(--gold-400);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: 400;
  }
`;
