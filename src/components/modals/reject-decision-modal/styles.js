import styled from "styled-components";

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(17, 29, 54, 0.55);
`;

export const ModalContainer = styled.div`
  width: 100%;
  max-width: 432px;
  overflow: hidden;
  border-radius: 16px;
  background: var(--surface);
  box-shadow: 0 20px 60px rgba(31, 26, 20, 0.2);
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 22px;
  background: var(--ink-900);
  color: var(--ink-0);

  h2 {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 19px;
  }

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 36px;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--error-600);
    color: var(--ink-0);
    font-size: 20px;
  }
`;

export const ModalContent = styled.div`
  padding: 20px 22px;

  > p {
    margin: 0 0 16px;
    color: var(--ink-600);
    font-size: 14px;
    line-height: 1.8;
  }
`;

export const ReasonSummary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  border: 1px solid var(--ink-200);
  border-radius: 11px;
  background: var(--ink-50);
  color: var(--ink-700);
  font-size: 13px;
  line-height: 1.7;

  strong {
    color: var(--gold-700);
  }
`;

export const ModalActions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 16px;

  button {
    flex: 1;
  }
`;
