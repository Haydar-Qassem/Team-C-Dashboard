import styled from "styled-components";

export const PreviewWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  width: 100%;
  /* height: 272px; */
  min-width: 0;
  box-sizing: border-box;

  padding: 12px;

  border: 1px dashed var(--gold-300);
  border-radius: 14px;

  background: var(--gold-50);

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;

    > article {
      width: 100%;
      min-height: 0;
    }
  }
`;

export const PreviewInfo = styled.div`
  display: flex;
  flex: 1;
  min-width: 0;

  flex-direction: column;
  /* align-items: flex-end; */
  gap: 8px;

  @media (max-width: 600px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const LiveBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  padding: 2px 8px;
  border-radius: 999px;

  background: var(--success-600);
  color: white;

  font-size: 12px;
  font-family: var(--font-heading);

  span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: white;
  }
`;

export const PreviewTitle = styled.h3`
  margin: 0;

  color: var(--ink-900);
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 600;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

export const LanguageSwitch = styled.div`
  display: flex;
  align-items: center;
  width: fit-content;
  gap: 2px;

  padding: 3px;

  border: 1px solid var(--ink-200);
  border-radius: 999px;
  background: white;
`;

export const LanguageButton = styled.button`
  min-width: 36px;
  padding: 3px 10px;

  border: none;
  border-radius: 999px;

  background: ${({ $active }) => ($active ? "var(--ink-900)" : "transparent")};

  color: ${({ $active }) => ($active ? "var(--gold-400)" : "var(--ink-500)")};

  font-family: var(--font-heading);
  font-size: 13px;

  cursor: pointer;
  transition: 0.2s ease;
`;

