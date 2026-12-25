import styled, { css } from "styled-components";

export const TimelineWrapper = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 12px;
  width: 100%;
  min-width: 0;

  ${({ $variant }) =>
    $variant === "system" &&
    `
      align-items: center;
      padding: 6px 0;
    `}

  .timeline-avatar {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }

  .timeline-avatar.member {
    background: var(--gold-500);
    color: var(--ink-950);
  }

  ${({ $variant }) =>
    $variant === "member" &&
    css`
      flex-direction: row-reverse;
    `}
`;

export const TimelineContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;

  ${({ $variant }) =>
    $variant === "member" &&
    css`
      align-items: flex-end;
    `}
`;

export const TimelineHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TimelineName = styled.span`
  font-family: "Cairo", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-900);
`;

export const TimelineRole = styled.span`
  font-family: "Almarai", sans-serif;
  font-size: 12px;
  color: var(--ink-500);
`;

export const TimelineBubble = styled.div`
  width: 100%;
  padding: 14px 18px;
  border-radius: 18px;
  font-family: "Almarai", sans-serif;
  font-size: 16px;
  line-height: 1.75;

  ${({ $variant }) =>
    $variant === "staff"
      ? `
        background: var(--ink-900);
        color: var(--ink-0);
        border-top-right-radius: 4px;
      `
      : `
        background: var(--gold-100);
        border: 1px solid var(--gold-200);
        color: var(--ink-900);
        border-top-left-radius: 4px;
      `}
`;

export const TimelineTime = styled.span`
  font-family: "Almarai", sans-serif;
  font-size: 12px;
  color: var(--ink-400);
`;

export const TimelineLine = styled.div`
  flex: 1;
  height: 1px;
  background: var(--ink-200);
`;

export const SystemMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  padding: 5px 12px;
  border-radius: 999px;
  background: var(--ink-100);

  font-family: "Almarai", sans-serif;
  font-size: 12px;
  color: var(--ink-700);

  .system-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--info-600);
  }

  .system-time {
    color: var(--ink-400);
    white-space: nowrap;
  }
`;
