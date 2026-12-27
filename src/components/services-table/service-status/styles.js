import styled from "styled-components";

export const ServiceStatusWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;

  .active-label {
    color: var(--ink-700);
    font-size: var(--font-size-sm);
  }

  .paused-label {
    color: var(--ink-400);
    font-size: var(--font-size-sm);
  }
`;
