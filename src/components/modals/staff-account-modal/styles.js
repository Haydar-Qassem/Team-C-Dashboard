import styled from "styled-components";

export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1200;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;

  background: rgba(17, 29, 54, 0.48);
  backdrop-filter: blur(2px);
`;

export const Modal = styled.div`
  width: min(560px, 100%);
  max-height: min(90vh, 720px);
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;

  padding: 28px;

  border-radius: 20px;
  background: var(--ink-0);

  box-shadow:
    0 4px 10px #1f1a140d,
    0 24px 60px #1f1a1424;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 560px) {
    padding: 20px;
    border-radius: 16px;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  margin-bottom: 24px;
`;

export const Heading = styled.div`
  display: flex;
  flex-direction: column;
  /* align-items: flex-end; */
  gap: 2px;

  /* text-align: end; */

  span {
    color: var(--gold-700);
    font-family: "Cairo", sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.2px;
  }

  h2 {
    color: var(--ink-950);
    font-family: "Cairo", sans-serif;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.4;
  }

  @media (max-width: 560px) {
    h2 {
      font-size: 22px;
    }
  }
`;

export const CloseButton = styled.button`
  display: grid;
  place-items: center;

  flex: 0 0 36px;
  width: 36px;
  height: 36px;

  border: 0;
  border-radius: 50%;

  background: var(--ink-50);
  color: var(--ink-700);

  font-size: 18px;

  &:hover {
    background: var(--ink-100);
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const FieldsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  .full-row {
    grid-column: 1 / -1;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;

  min-width: 0;
`;

export const Label = styled.label`
  color: var(--ink-800);
  font-family: "Cairo", sans-serif;
  font-size: 14px;
  font-weight: 500;
  /* text-align: end; */
`;

export const TextInput = styled.input`
  width: 100%;
  min-width: 0;
  height: 52px;

  padding: 0 16px;

  border: 1px solid
    ${({ $invalid }) => ($invalid ? "var(--error-600)" : "var(--ink-200)")};

  border-radius: 12px;

  outline: none;

  background: var(--ink-50);
  color: var(--ink-900);

  font-family: "Almarai", sans-serif;
  font-size: 15px;
  text-align: start;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus {
    border: 1.5px solid var(--gold-500);
    background: var(--ink-0);
    box-shadow: 0 0 0 4px #ad996359;
  }

  &::placeholder {
    color: var(--ink-400);
    text-align: start;
  }
`;

export const Helper = styled.span`
  display: ${({ $reserve }) => ($reserve ? "block" : "inline")};
  min-height: ${({ $reserve }) => ($reserve ? "1.6em" : "0")};
  color: ${({ $error }) => ($error ? "var(--error-600)" : "var(--ink-500)")};

  font-family: "Almarai", sans-serif;
  font-size: 12px;
  line-height: 1.6;
  /* text-align: end; */
`;

export const RolesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 440px) {
    grid-template-columns: 1fr;
  }
`;

export const RoleOption = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;

  min-width: 0;
  min-height: 73px;

  padding: 14px;

  border: 1px solid
    ${({ $selected }) => ($selected ? "var(--gold-500)" : "var(--ink-200)")};

  border-radius: 14px;

  background: ${({ $selected }) =>
    $selected ? "var(--ink-900)" : "var(--ink-0)"};

  color: ${({ $selected }) =>
    $selected ? "var(--gold-200)" : "var(--ink-900)"};

  text-align: start;

  transition:
    border-color 0.2s ease,
    background 0.2s ease;

  &:focus-visible {
    outline: 2px solid var(--gold-500);
    outline-offset: 2px;
  }
`;

export const RoleIcon = styled.span`
  display: grid;
  place-items: center;

  flex: 0 0 36px;
  width: 36px;
  height: 36px;

  border-radius: 50%;

  background: ${({ $selected }) =>
    $selected ? "var(--gold-500)" : "var(--ink-50)"};

  color: ${({ $selected }) =>
    $selected ? "var(--ink-950)" : "var(--ink-700)"};

  font-size: 18px;
`;

export const RoleCopy = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;

  min-width: 0;

  strong {
    font-family: "Cairo", sans-serif;
    font-size: 15px;
    font-weight: 600;
  }

  span {
    color: var(--ink-500);
    font-family: "Almarai", sans-serif;
    font-size: 11px;
    line-height: 1.5;
  }
`;

export const PasswordTools = styled.div`
  display: flex;
  flex-direction: column;
  /* flex-wrap: wrap; */
  /* align-items: center; */
  /* justify-content: space-between; */
  gap: 8px;

  button {
    display: inline-flex;
    align-items: center;
    gap: 6px;

    padding: 0;
    border: 0;

    background: transparent;
    color: var(--gold-700);

    font-family: "Cairo", sans-serif;
    font-size: 13px;
    font-weight: 600;
  }
`;

export const Footer = styled.div`
  display: flex;
  gap: 10px;

  margin-top: 4px;

  > button {
    flex: 1;
  }

  @media (max-width: 420px) {
    flex-direction: column-reverse;

    > button {
      width: 100%;
    }
  }
`;
