import styled, { css } from "styled-components";

// export const Card = styled.article`
//   display: flex;
//   flex-direction: column;
//   align-self: flex-start;

//   width: ${({ $variant }) => ($variant === "default" ? "340px" : "420px")};
//   /* min-height: 262px; */
//   padding: 24px;
//   gap: 14px;

//   box-sizing: border-box;
//   border: 1px solid var(--ink-200);
//   border-radius: 17px;

//   background: var(--ink-0);
//   color: var(--ink-950);
// `;

export const Card = styled.article`
  /* flex-direction: ${({ $variant }) =>
    $variant === "compact" ? "row" : "column"}; */

  /* align-items: ${({ $variant }) =>
    $variant === "compact" ? "center" : "flex-start"}; */

  /* width: ${({ $variant }) =>
    $variant === "compact" ? "328px" : "340px"}; */

  /* min-height: ${({ $variant }) =>
    $variant === "compact" ? "105px" : "262px"}; */

  /* height: ${({ $variant }) =>
    $variant === "compact" ? "auto" : "262px"}; */

  /* padding: ${({ $variant }) =>
    $variant === "compact" ? "14px" : "24px"}; */

  display: flex;
  gap: 14px;
  box-sizing: border-box;

  border: 1px solid var(--ink-200);
  border-radius: 17px;

  background: var(--ink-0);
  color: var(--ink-950);

  ${({ $variant }) => {
    switch ($variant) {
      case "compact":
        return css`
          flex-direction: row;
          align-self: center;
          justify-content: center;
          min-width: 324px;
          /* min-height: 105px; */
          padding: 14px;
        `;
      case "featured":
        return css`
          flex-direction: column;
          align-self: flex-start;
          width: 420px;
          /* min-height: 236px; */
          padding: 24px;
        `;
      default:
      case "default":
        return css`
          flex-direction: column;
          align-self: flex-start;
          width: 340px;
          /* min-height: 262px; */
          padding: 24px;
        `;
    }
  }}
`;

export const CompactContent = styled.div`
  flex: 1;
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const CompactAction = styled.button`
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  align-self: center;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0;
  border: none;
  border-radius: 50%;

  background: var(--gold-50);
  cursor: pointer;

  img {
    width: 20px;
    height: 20px;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

export const Number = styled.span`
  color: var(--gold-600);
  font-size: var(--font-size-sm);
  /* font-weight: 600; */
  letter-spacing: 1.2px;
`;

export const IconWrapper = styled.div`
  width: 56px;
  height: 56px;
  /* flex-shrink: 0; */

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  background: var(--gold-50);

  img {
    width: 30px;
    height: 30px;
  }

  ${({ $variant }) =>
    $variant === "compact" &&
    css`
      width: 48px;
      height: 48px;
      align-self: center;
    `}
`;

export const Title = styled.h3`
  margin: 0;

  font-size: var(--font-size-h3);
  font-weight: 500;
  line-height: 1.45;
  /* text-align: right; */

  ${({ $variant }) =>
    $variant === "compact" &&
    css`
      font-size: var(--font-size-lg);
      margin: 0;
      width: 100%;
    `}
`;

export const Description = styled.p`
  margin: 0;

  color: var(--ink-600);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.7;
  /* text-align: start; */

  ${({ $variant }) =>
    $variant === "compact" &&
    css`
      font-size: var(--font-size-sm);
      margin: 0;
      width: 100%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `}
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  flex-shrink: 0;

  background: var(--ink-200);
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const ResponseTime = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;

  color: var(--ink-600);
  /* font-size: 13px; */
  white-space: nowrap;
  font-size: var(--font-size-sm);

  img {
    width: 16px;
    height: 16px;
    path {
      fill: var(--gold-600);
    }
    color: var(--gold-600);
  }
`;

export const Action = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;

  padding: 0;
  border: none;
  background: transparent;

  color: var(--gold-700);
  font: inherit;
  font-size: 13px;
  cursor: pointer;

  img {
    width: 16px;
    height: 16px;
  }
`;
