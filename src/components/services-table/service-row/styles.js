import styled from "styled-components";

export const ServiceRowWrapper = styled.tr`
  height: 65px;
  background: var(--ink-0);
  transition: background 0.15s ease;

  &:nth-child(even) {
    background: #faf8f3;
  }

  &:hover {
    background: #f5f1e7;
  }

  td {
    padding: 10px 14px;
    text-align: center;
    color: var(--ink-800);
    font-size: var(--font-size-sm);
    white-space: nowrap;
  }

  .service-cell {
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: start;
    min-width: 250px;
  }

  .service-icon {
    width: 40px;
    height: 40px;
    flex: 0 0 40px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #f4f1e5;
    color: var(--ink-800);

    svg {
      width: 19px;
      height: 19px;
      stroke-width: 1.7;
    }
  }

  .service-name {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;

    strong {
      color: var(--ink-900);
      font-size: 15px;
      font-weight: 600;
    }

    span {
      color: var(--ink-500);
      font-size: 12px;
      /* direction: ltr; */
      /* text-align: start; */
      text-align: end;
    }
  }

  .category-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 58px;
    padding: 3px 10px;
    border: 1px solid var(--gold-300);
    border-radius: 7px;
    color: var(--gold-800);
    font-size: 12px;
  }

  .response-cell,
  .requests-cell {
    color: var(--ink-800);
    font-size: 14px;
  }

  .actions {
    display: inline-flex;
    align-items: center;
    gap: 5px;

    button {
      width: 32px;
      height: 32px;
      display: grid;
      place-items: center;
      border: 1px solid var(--ink-200);
      border-radius: 50%;
      background: transparent;
      color: var(--ink-600);
      cursor: pointer;
      transition: all 0.15s ease;

      svg {
        width: 15px;
        height: 15px;
      }

      &:hover {
        border-color: var(--gold-500);
        color: var(--ink-900);
        background: #f7f3e8;
      }

      &:focus-visible {
        outline: 2px solid var(--gold-600);
        outline-offset: 2px;
      }
    }
  }
`;
