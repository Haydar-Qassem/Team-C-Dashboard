import styled, { css } from "styled-components";

export const ServicesStyles = styled.div`
  background-color: var(--ink-50);
  height: 100%;
  & > div {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 20px;

    > div {
      display: flex;
      align-items: center;
      justify-content: space-between;
      h3 {
        font-size: var(--font-size-h3);
        color: var(--ink-900);
        /* font-weight: 500; */
        line-height: 1.45;
      }

      span {
        color: var(--ink-500);
        font-size: var(--font-size-sm);
      }
    }
  }
`;
