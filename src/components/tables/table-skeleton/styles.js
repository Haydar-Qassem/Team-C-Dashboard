import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`;

export const TableSkeletonStyles = styled.span`
  display: block;
  width: ${({ $short }) => ($short ? "48%" : "72%")};
  max-width: 180px;
  height: 12px;
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    var(--ink-100) 25%,
    var(--ink-50) 50%,
    var(--ink-100) 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.35s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
