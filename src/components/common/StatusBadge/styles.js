import styled, { css } from "styled-components";

const statusStyles = {
  ["Pending"]: css`
    background: var(--warning-100);
    color: var(--warning-600);
    border-color: var(--warning-600);
  `,

  ["Approved"]: css`
    background: var(--success-100);
    color: var(--success-600);
    border-color: var(--success-600);
  `,

  ["Rejected"]: css`
    background: var(--error-100);
    color: var(--error-600);
    border-color: var(--error-600);
  `,

  ["More info"]: css`
    background: var(--info-100);
    color: var(--info-600);
    border-color: var(--info-600);
  `,
};

export const BadgeWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  padding: 4px 10px;
  border: 1px solid;
  border-radius: 6px;

  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;

  ${({ $status }) => statusStyles[$status] ?? statusStyles.Pending}

  .badge-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    background-color: currentColor;
    -webkit-mask-image: var(--icon-url);
    mask-image: var(--icon-url);
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;
  }
`;
