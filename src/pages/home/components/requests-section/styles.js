import styled from "styled-components";

export const RequestsPanel = styled.section`
  width: 100%;
  min-width: 0;

  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  overflow: hidden;
`;

export const RequestsToolbar = styled.div`
  min-height: 72px;
  padding: 14px 20px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  @media (max-width: 1100px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const ToolbarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  direction: ltr;

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`;

export const DownloadButton = styled.button`
  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid var(--border-color);
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink-500);
  font-size: 17px;
`;

export const DateFilter = styled.label`
  height: 40px;
  padding: 0 12px;

  display: flex;
  align-items: center;
  gap: 6px;

  white-space: nowrap;

  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--ink-700);
`;

export const DateSelect = styled.select`
  max-width: 180px;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
`;

export const SearchField = styled.div`
  width: 200px;
  height: 40px;
  padding: 0 12px;

  display: flex;
  align-items: center;
  gap: 8px;

  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--ink-400);

  font-family: var(--font-body);
  font-size: 13px;

  @media (max-width: 600px) {
    flex: 1;
    min-width: 160px;
  }
`;

export const SearchInput = styled.input`
  min-width: 0;
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ink-700);
  font: inherit;

  &::placeholder {
    color: var(--ink-400);
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid var(--focus-border);
    outline-offset: 3px;
    border-radius: 4px;
  }
`;

export const StatusFilters = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  padding: 4px;
  border-radius: var(--radius-pill);
  background: var(--ink-50);

  overflow-x: auto;
  max-width: 100%;
`;

export const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;

  padding: 8px 12px;
  border-radius: var(--radius-pill);

  white-space: nowrap;

  background: ${({ $active }) =>
    $active ? "var(--ink-900)" : "transparent"};

  color: ${({ $active }) => ($active ? "var(--ink-0)" : "var(--ink-500)")};

  font-family: var(--font-heading);
  font-size: 13px;
  border: 0;
  cursor: pointer;

  small {
    font-family: var(--font-body);
    font-size: 11px;
    color: ${({ $active }) =>
      $active ? "var(--gold-400)" : "var(--ink-400)"};
  }
`;

export const TableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const RequestsTable = styled.div`
  width: 100%;
  min-width: 1000px;
`;

// const tableColumns = "120px minmax(180px, 1fr) 220px 140px 120px 160px 100px";
const tableColumns = "1fr 1fr 1fr 1fr 1fr 1fr 0.7fr";

export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: ${tableColumns};

  align-items: center;
  padding: 12px 20px;

  background: var(--ink-900);
  color: var(--gold-400);

  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
`;

export const RequestRow = styled.div`
  display: grid;
  grid-template-columns: ${tableColumns};

  align-items: center;
  min-height: 66px;

  padding: 10px 20px;

  background: ${({ $alternate }) =>
    $alternate ? "var(--ink-50)" : "var(--ink-0)"};

  color: var(--ink-700);

  font-family: var(--font-body);
  font-size: 14px;

  transition: background 0.2s;

  &:hover {
    background: var(--gold-100);
  }
`;

export const TableCell = styled.div`
  min-width: 0;

  display: flex;
  align-items: center;
  /* justify-content: end; */

  /* text-align: end; */

  &.request-id {
    font-family: var(--font-heading);
    font-weight: 500;
    color: var(--ink-900);
    white-space: nowrap;
  }

  &.date-cell {
    color: var(--ink-500);
    white-space: nowrap;
  }
`;

export const ApplicantInfo = styled.div`
  display: flex;
  flex-direction: column;
  /* align-items: end; */
  min-width: 0;
`;

export const ApplicantName = styled.strong`
  color: var(--ink-900);
  font-family: var(--font-heading);
  font-size: 14px;
  font-weight: 500;
`;

export const ApplicantEmail = styled.small`
  color: var(--ink-500);
  font-size: var(--font-size-sm);
  direction: ltr;
`;

export const UnassignedBadge = styled.span`
  padding: 2px 8px;

  border: 1px dashed var(--border-strong);
  border-radius: 6px;

  color: var(--ink-500);
  font-size: var(--font-size-sm);
  white-space: nowrap;
`;

export const ReviewAction = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;

  color: var(--gold-700);
  font-family: var(--font-heading);
  font-size: 14px;
  white-space: nowrap;
  padding: 4px;
  border: 0;
  background: transparent;
  cursor: pointer;
`;

export const TableFooter = styled.div`
  min-height: 56px;
  padding: 10px 20px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  border-top: 1px solid var(--border-color);
  gap: 12px;

  @media (max-width: 600px) {
    flex-direction: column-reverse;
  }
`;

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  /* direction: ltr; */
  color: var(--ink-500);

  svg {
    font-size: var(--font-size);
  }
`;

export const PageNumber = styled.button`
  width: 32px;
  height: 32px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  background: ${({ $active }) =>
    $active ? "var(--ink-900)" : "transparent"};

  color: ${({ $active }) =>
    $active ? "var(--gold-400)" : "var(--ink-700)"};

  font-family: var(--font-heading);
  font-size: 14px;
  border: 0;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const RecordCount = styled.p`
  color: var(--ink-500);
  font-family: var(--font-body);
  font-size: 14px;
  white-space: nowrap;
`;

export const EmptyState = styled.p`
  grid-column: 1 / -1;
  padding: 32px 20px;
  color: var(--ink-500);
  text-align: center;
`;

export const DetailsOverlay = styled.div`
  position: fixed;
  z-index: 100;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgb(17 29 54 / 48%);
`;

export const DetailsDialog = styled.div`
  position: relative;
  width: min(480px, 100%);
  display: grid;
  gap: 12px;
  padding: 28px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--ink-900);
  box-shadow: 0 16px 48px rgb(17 29 54 / 24%);

  h2 {
    padding-inline-end: 32px;
    font-family: var(--font-heading);
    font-size: var(--font-size-h3);
  }
`;

export const DialogClose = styled.button`
  position: absolute;
  inset-block-start: 16px;
  inset-inline-end: 16px;
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--ink-100);
  color: var(--ink-700);
`;

export const StatusField = styled.label`
  display: grid;
  gap: 6px;
  margin-top: 8px;
`;

export const StatusSelect = styled.select`
  width: 100%;
  min-height: 40px;
  padding: 0 10px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--ink-900);
  font: inherit;
`;
