import styled from "styled-components";

export const DashboardPage = styled.div`
  width: 100%;
  min-height: 100vh;
  background: var(--ink-50);
  /* color: #1a2a4a; */
  overflow: hidden;
  font-family: "Inter", "Cairo", sans-serif;
`;

export const DashboardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  /* width: 100%; */
  padding: 8px 32px 32px;

  @media (max-width: 768px) {
    padding: 12px 16px 24px;
  }
`;
