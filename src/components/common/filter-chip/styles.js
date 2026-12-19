import styled from "styled-components";

export const ChipWrapper = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid
    ${({ $selected }) => ($selected ? "transparent" : "var(--ink-200)")};

  background: ${({ $selected }) =>
    $selected ? "var(--ink-900)" : "var(--ink-0)"};

  cursor: pointer;
  white-space: nowrap;

  .count {
    padding: 0 7px;
    border-radius: 999px;

    background: ${({ $selected }) =>
      $selected ? "var(--gold-500)" : "var(--ink-100)"};

    color: ${({ $selected }) =>
      $selected ? "var(--ink-950)" : "var(--ink-600)"};

    font:
      600 12px/1.5 "Cairo",
      sans-serif;
  }

  .label {
    color: ${({ $selected }) =>
      $selected ? "var(--gold-200)" : "var(--ink-700)"};

    font:
      500 14px/1.5 "Cairo",
      sans-serif;
  }
`;
