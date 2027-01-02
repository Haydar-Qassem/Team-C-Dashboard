import styled from "styled-components";

export const RefreshControlStyles = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;

  .last-updated {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--ink-500);
    font-size: 11px;
    white-space: nowrap;

    svg {
      width: 13px;
      height: 13px;
      color: #16a34a;
    }
  }

  .refresh-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;

    height: 36px;
    min-width: 92px;
    padding: 0 13px;

    border: 1px solid var(--ink-200);
    border-radius: 999px;
    background: var(--ink-0);
    color: var(--ink-700);

    font: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;

    transition:
      background 0.25s ease,
      border-color 0.25s ease,
      transform 0.25s ease;
  }

  .refresh-icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    transition: transform 0.3s ease;
  }

  .refresh-button:hover:not(:disabled) {
    background: var(--ink-50);
    border-color: var(--gold-600);
  }

  .refresh-button:hover:not(:disabled) .refresh-icon {
    transform: rotate(45deg);
  }

  .refresh-button:active:not(:disabled) {
    transform: scale(0.96);
  }

  .refresh-button.is-refreshing .refresh-icon {
    animation: liquid-refresh 0.8s linear infinite;
  }

  .refresh-button:disabled {
    cursor: wait;
    opacity: 0.75;
  }

  @keyframes liquid-refresh {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .refresh-button,
    .refresh-icon {
      transition: none;
    }

    .refresh-button.is-refreshing .refresh-icon {
      animation: none;
    }
  }
`;
