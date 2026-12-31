import styled from "styled-components";

export const ToolbarWrapper = styled.div`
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
