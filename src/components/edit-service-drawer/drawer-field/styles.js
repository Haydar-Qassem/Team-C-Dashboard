import styled from "styled-components";

export const DrawerFieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  min-width: 0;

  label {
    color: var(--ink-800);
    font-family: var(--font-heading);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.5;
  }

  input,
  textarea {
    width: 100%;
    /* box-sizing: border-box; */
    min-width: 0;
    max-width: 100%;
    /* box-sizing: border-box; */

    padding: 12px 16px;

    border: 1px solid var(--ink-200);
    border-radius: 12px;

    background: var(--ink-50);
    color: var(--ink-900);

    font-family: var(--font-body);
    font-size: 14px;
    line-height: 1.7;

    outline: none;
    transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease;

    &::placeholder {
      color: var(--ink-400);
    }

    &:focus {
      border-color: var(--gold-500);
      box-shadow: 0 0 0 3px rgba(173, 154, 100, 0.12);
    }
  }

  input {
    height: 52px;
  }

  textarea {
    min-height: 80px;
    resize: none;
  }
`;
