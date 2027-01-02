import styled from "styled-components";

export const RefreshControlStyles = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;

  .last-updated {
    display: flex;
    align-items: center;
    gap: 6px;

    color: var(--ink-500);
    font-size: 11px;
    white-space: nowrap;

    svg {
      width: 13px;
      height: 13px;
      flex-shrink: 0;
      color: #16a34a;
    }
  }

  .refresh-icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;

    transform: rotate(0deg);
    transition: transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .refresh-button:hover:not(:disabled) .refresh-icon {
    transform: rotate(90deg);
  }
`;
