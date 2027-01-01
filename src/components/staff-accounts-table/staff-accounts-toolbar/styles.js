import styled from "styled-components";

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  width: 100%;
  padding: 14px 20px;

  border-bottom: 1px solid var(--ink-200);
  background: var(--ink-0);

  @media (max-width: 768px) {
    align-items: stretch;
    flex-direction: column;

    .search-field {
      width: 100%;
    }

    .filters {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .filter-select {
      width: 100%;
      min-width: 0;
    }
  }

  @media (max-width: 420px) {
    .filters {
      grid-template-columns: 1fr;
    }
  }
`;

export const SearchField = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;

  width: 250px;
  min-width: 180px;
  height: 40px;
  padding-inline: 12px;

  border: 1px solid var(--ink-200);
  border-radius: var(--radius-pill);

  color: var(--ink-400);

  &:focus-within {
    border-color: var(--gold-500);
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  min-width: 0;

  border: 0;
  outline: 0;
  background: transparent;

  color: var(--ink-800);
  font-family: var(--font-body);
  font-size: 13px;

  &::placeholder {
    color: var(--ink-400);
  }
`;

export const Filters = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;

  min-width: 0;
`;

export const FilterSelect = styled.select`
  min-width: 130px;
  height: 40px;
  padding: 0 12px;

  border: 1px solid var(--ink-200);
  border-radius: var(--radius-pill);

  background: var(--ink-0);
  color: var(--ink-700);

  font-family: var(--font-body);
  font-size: 12px;

  cursor: pointer;
  outline: none;

  &:focus-visible {
    border-color: var(--gold-500);
    outline: 2px solid var(--gold-100);
  }
`;

export const ClearButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;

  height: 40px;
  padding: 0 12px;

  border: 0;
  border-radius: var(--radius-pill);

  background: var(--ink-50);
  color: var(--ink-600);

  font-family: var(--font-body);
  font-size: 12px;

  cursor: pointer;

  &:hover {
    background: var(--ink-100);
  }
`;
