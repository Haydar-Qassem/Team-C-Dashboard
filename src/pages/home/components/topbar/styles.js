import styled from "styled-components";
import { Link } from "react-router-dom";

export const HeaderBar = styled.header`
  width: 100%;
  min-height: 72px;
  padding: 0 32px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 20px;
  background: var(--ink-50);

  @media (max-width: 768px) {
    padding: 16px;
    flex-direction: column-reverse;
    align-items: stretch;
  }
`;

export const HeaderTools = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  /* direction: ltr; */
  /* flex-wrap: wrap; */

  @media (max-width: 768px) {
    justify-content: space-between;
  }
`;

export const HeaderTitle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  text-align: start;
  white-space: nowrap;

  span {
    font-size: var(--font-size-sm);
    color: var(--ink-500);
    line-height: 1.6;
    font-family: "Almarai", sans-serif;
  }

  h1 {
    font-family: "Cairo", sans-serif;
    font-size: var(--font-size-h2);
    font-weight: 700;
    line-height: 1.4;
    color: var(--ink-950);
  }
`;

export const QuickSearch = styled.div`
  width: 260px;
  height: 40px;
  padding: 0 14px;

  display: flex;
  align-items: center;
  gap: 8px;

  background: var(--ink-0);
  border: 1px solid var(--ink-200);
  border-radius: 999px;
  color: var(--ink-600);

  font-size: 14px;

  .shortcut {
    background: var(--ink-100);
    border-radius: 6px;
    padding: 2px 6px;
    font-size: 12px;
  }

  input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    font-family: "Almarai", sans-serif;
    color: var(--ink-400);

    &::placeholder {
      color: var(--ink-400);
      opacity: 1;
    }

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 3px;
      border-radius: 4px;
    }
  }

  @media (max-width: 768px) {
    width: auto;
    flex: 1;
  }
`;

export const LanguageButton = styled.button`
  height: 40px;
  padding: 0 12px;

  display: flex;
  align-items: center;
  gap: 6px;

  border: 1px solid #e6e0d6;
  border-radius: 999px;
  background: white;
  color: #3a4d72;

  font-family: inherit;
  font-size: 14px;
  cursor: pointer;

  transition: background 0.2s;

  &:hover {
    background: #f2eee7;
  }
`;

export const IconButton = styled.button`
  position: relative;

  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid #e6e0d6;
  border-radius: 50%;
  background: white;
  color: #3a4d72;

  font-size: 18px;

  .notification-dot {
    position: absolute;
    top: 6px;
    right: 7px;

    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #8d2850;
  }
`;

export const UserChip = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;

  padding: 5px 5px 5px 10px;

  border-radius: 999px;
  background: #1a2a4a;
  color: white;

  font-size: 14px;
  white-space: nowrap;
  border: 0;
  font: inherit;
  cursor: pointer;

  svg {
    color: #c4b387;
    font-size: 14px;
  }
`;

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: end;

  strong {
    font-family: "Cairo", sans-serif;
    font-weight: 500;
  }

  small {
    color: #c4b387;
    font-size: 12px;
  }
`;

export const PopoverAnchor = styled.div`
  position: relative;
`;

export const HeaderPopover = styled.div`
  position: absolute;
  z-index: 20;
  top: calc(100% + 8px);
  inset-inline-end: 0;
  width: min(280px, calc(100vw - 32px));
  padding: 16px;
  display: grid;
  gap: 8px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--ink-900);
  box-shadow: 0 8px 24px rgb(17 29 54 / 16%);
  white-space: normal;

  p {
    color: var(--ink-600);
    font-size: var(--font-size-sm);
  }
`;

export const PopoverButton = styled.button`
  justify-self: start;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--ink-900);
  color: var(--ink-0);
  font: inherit;
`;

export const PopoverLink = styled(Link)`
  justify-self: start;
  color: var(--ink-900);
  text-decoration: underline;
`;
