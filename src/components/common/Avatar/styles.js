import styled, { css } from "styled-components";

const sizes = {
  L: css`
    width: 48px;
    height: 48px;
    font-size: var(--font-size);
  `,

  M: css`
    width: 40px;
    height: 40px;
    font-size: var(--font-size);
  `,

  S: css`
    width: 32px;
    height: 32px;
    font-size: var(--font-size-sm);
  `,
};

export const AvatarWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  border-radius: 50%;
  background: var(--ink-900);
  color: var(--gold-400);

  font-family: "Cairo", sans-serif;
  font-weight: 600;
  line-height: 1.5;

  ${({ $size }) => sizes[$size] ?? sizes.L}
`;
