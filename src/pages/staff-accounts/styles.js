import styled from "styled-components";

export const StaffAccountsStyles = styled.div`
  width: 100%;
  min-height: 100%;
  background: var(--ink-50);
  
  & > div {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 20px;
  }

  /* .container {

    width: 100%;
    padding-bottom: 32px;
  } */

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    width: 100%;

    .heading {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      min-width: 0;
    }

    h3 {
      color: var(--ink-900);
      font-size: var(--font-size-h3);
      line-height: 1.45;
    }

    span {
      color: var(--ink-500);
      font-size: var(--font-size-sm);
    }
  }

  @media (max-width: 600px) {
    .services-header {
      align-items: flex-start;

      h3 {
        font-size: 18px;
      }

      button {
        flex-shrink: 0;
      }
    }
  }

  @media (max-width: 380px) {
    .services-header {
      flex-direction: column;
      align-items: stretch;

      .heading {
        align-items: flex-start;
      }
    }
  }
`;
