import styled from "styled-components";

export const DrawerOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;

  background: rgba(17, 29, 54, 0.55);
`;

export const DrawerPanel = styled.aside`
  position: fixed;
  inset-block: 0;
  inset-inline-end: 0;

  display: flex;
  flex-direction: column;

  width: min(780px, 100%);
  height: 100dvh;

  background: var(--ink-0);

  box-shadow:
    0 24px 60px rgba(31, 26, 20, 0.14),
    0 4px 10px rgba(31, 26, 20, 0.05);

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const DrawerHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;

  flex-shrink: 0;

  padding: 16px 28px;
  background: var(--ink-900);

  @media (max-width: 480px) {
    padding: 14px 18px;
  }
`;

export const DrawerHeading = styled.div`
  display: flex;
  flex-direction: column;
  /* align-items: flex-end; */

  min-width: 0;

  span {
    color: var(--gold-500);
    font-family: var(--font-heading);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.2px;
  }

  h2 {
    margin: 0;

    color: var(--ink-0);
    font-family: var(--font-heading);
    font-size: clamp(18px, 3vw, 26px);
    font-weight: 700;
    line-height: 1.4;

    overflow-wrap: anywhere;
  }
`;

export const CloseButton = styled.button`
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  flex-shrink: 0;

  border: 1px solid var(--ink-700);
  border-radius: 50%;

  background: transparent;
  color: var(--ink-0);

  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: var(--ink-800);
  }
`;

export const DrawerForm = styled.form`
  display: flex;
  flex: 1;
  flex-direction: column;

  min-height: 0;
`;

export const DrawerBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: stretch;
  gap: 20px;

  min-height: 0;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }

  padding: 24px 28px;

  @media (max-width: 768px) {
    padding: 20px;
    gap: 18px;
  }

  @media (max-width: 480px) {
    padding: 16px;
    gap: 16px;
  }
`;

export const ControlRow = styled.div`
  display: flex;
  /* align-items: flex-end; */
  gap: 16px;
  width: 100%;

  @media (max-width: 600px) {
    flex-wrap: wrap;
    align-items: flex-end;
  }
`;

export const ControlGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const ControlLabel = styled.label`
  color: var(--ink-800);
  font-family: var(--font-heading);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
`;

export const IconList = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
`;

export const IconButton = styled.button`
  display: grid;
  place-items: center;

  width: 40px;
  height: 40px;
  padding: 0;
  flex-shrink: 0;

  border: 1px solid
    ${({ $selected }) => ($selected ? "var(--ink-900)" : "var(--ink-200)")};

  border-radius: 10px;

  background: ${({ $selected }) =>
    $selected ? "var(--ink-900)" : "var(--ink-50)"};

  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    border-color: var(--gold-500);
  }

  &:focus-visible {
    outline: 2px solid var(--gold-500);
    outline-offset: 2px;
  }
`;

export const ResponseControl = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  min-width: 120px;

  > div {
    display: flex;
    align-items: center;
    gap: 6px;

    height: 40px;
    padding: 0 12px;

    border: 1px solid var(--ink-200);
    border-radius: 10px;

    background: var(--ink-50);
  }

  @media (max-width: 600px) {
    flex: 1;
  }
`;

export const ResponseInput = styled.input`
  width: 45px;
  min-width: 0;

  border: none;
  outline: none;

  background: transparent;
  color: var(--ink-900);

  font-family: var(--font-body);
  font-size: 14px;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    appearance: none;
    margin: 0;
  }
`;

export const ResponseUnit = styled.select`
  flex: 1;
  min-width: 0;

  border: none;
  outline: none;

  background: transparent;
  color: var(--ink-800);

  font-family: var(--font-body);
  font-size: 12px;

  cursor: pointer;
`;

export const StatusControl = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
`;

export const StatusValue = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  min-height: 40px;

  color: var(--ink-700);
  font-family: var(--font-heading);
  font-size: 14px;
`;

export const LanguageTabs = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
`;

export const FieldsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  width: 100%;

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
`;

export const DrawerFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;

  flex-shrink: 0;

  padding: 16px 28px;

  /* border-top: 1px solid var(--ink-200); */
  background: var(--ink-0);

  @media (max-width: 480px) {
    padding: 12px 16px;

    > * {
      flex: 1;
      min-width: 0;
    }
  }
`;
