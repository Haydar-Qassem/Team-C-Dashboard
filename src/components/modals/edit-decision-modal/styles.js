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
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;

  padding: 28px;

  background: white;
  border-radius: 18px;
  box-shadow: 0 20px 60px rgba(31, 26, 20, 0.2);

  .modal-description {
    margin: 8px 0 20px;

    font-family: "Almarai", sans-serif;
    font-size: 14px;
    color: var(--ink-500);
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  h2 {
    margin: 0;
    font-family: "Cairo", sans-serif;
    font-size: 21px;
    color: var(--ink-900);
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 36px;
    height: 36px;

    border: none;
    border-radius: 50%;
    background: var(--ink-100);
    color: var(--ink-700);
    cursor: pointer;
  }
`;

export const ModalOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const DecisionOption = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;
  padding: 14px;

  border-radius: 12px;
  border: 1px solid
    ${({ $selected }) => ($selected ? "var(--gold-500)" : "var(--ink-200)")};

  background: ${({ $selected }) => ($selected ? "var(--ink-800)" : "white")};

  color: ${({ $selected }) => ($selected ? "white" : "var(--ink-700)")};

  cursor: pointer;
  font-family: "Cairo", sans-serif;
  font-size: 15px;
  font-weight: 600;
  text-align: inherit;

  transition: 0.2s ease;

  svg {
    font-size: 19px;
  }

  .radio {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 18px;
    height: 18px;
    margin-inline-start: auto;

    border: 1.5px solid
      ${({ $selected }) => ($selected ? "var(--gold-500)" : "var(--ink-400)")};

    border-radius: 50%;

    span {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--gold-500);
    }
  }
`;

export const ModalTextarea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  margin-top: 20px;

  label {
    font-family: "Cairo", sans-serif;
    font-size: 14px;
    font-weight: 600;
    color: var(--ink-800);
  }

  textarea {
    width: 100%;
    resize: vertical;
    min-height: 100px;

    padding: 12px 14px;

    border: 1px solid var(--ink-200);
    border-radius: 12px;

    background: var(--ink-50);

    font-family: "Almarai", sans-serif;
    font-size: 14px;
    line-height: 1.7;

    &:focus {
      outline: 2px solid var(--gold-500);
      outline-offset: 1px;
    }
  }
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;

  margin-top: 24px;

  @media (max-width: 480px) {
    button {
      flex: 1;
    }
  }
`;
