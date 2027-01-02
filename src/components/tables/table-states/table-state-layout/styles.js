import styled, { css } from "styled-components";

import FanPattern from "../../../../assets/icons/background/Fan.svg";

const iconTones = {
  default: css`
    background: var(--ink-900);
    color: var(--gold-400);
  `,
  error: css`
    background: var(--error-100);
    color: var(--error-600);
  `,
  forbidden: css`
    background: #fff4e5;
    color: #b7791f;
  `,
};

export const TableStateLayoutStyles = styled.div`
  width: 100%;
  min-height: 372px;
  padding: 64px 20px 72px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;

  background: url("${FanPattern}") no-repeat 50% -130px / 480px auto;

  .state-icon {
    width: 72px;
    height: 72px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border-radius: 50%;

    ${({ $variant }) => iconTones[$variant] || iconTones.default}

    svg {
      width: 30px;
      height: 30px;
      stroke-width: 1.7;
    }
  }

  .state-copy {
    max-width: 400px;
  }

  h3 {
    margin: 0;
    color: var(--ink-900);
    font-family: "Cairo", sans-serif;
    font-size: 20px;
    font-weight: 600;
    line-height: 30px;
  }

  p {
    margin: 14px 0 0;
    color: var(--ink-600);
    font-size: 14px;
    line-height: 24px;
  }

  @media (max-width: 480px) {
    min-height: 300px;
    padding-bottom: 40px;
  }
`;
