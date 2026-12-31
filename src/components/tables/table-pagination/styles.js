import styled from "styled-components";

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

export const Summary = styled.p`
  color: var(--ink-500);
  font-family: var(--font-body);
  font-size: 14px;
  white-space: nowrap;
`;

export const PaginationNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  color: var(--ink-500);

  svg {
    font-size: var(--font-size);
  }
`;

export const PageButton = styled.button`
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
