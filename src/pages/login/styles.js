import styled from "styled-components";

export const LoginStyles = styled.div`
  display: grid;
  grid-template-columns: 5fr 4fr;
  grid-template-rows: 1fr;
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;
  background: var(--surface);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
  }
`;

export const MainSection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* min-width: 0;
  padding: clamp(1.5rem, 4vw, 3.75rem); */
  background: var(--surface);
  color: var(--ink-900);

  form {
    width: min(100%, 29rem);
    margin: auto;
    /* padding-block: 3rem; */

    display: flex;
    flex-direction: column;
    gap: 18px;
    /* gap: var(--gutter-lg); */

    /* hgroup {
      display: flex;
      flex-direction: column;
      gap: var(--gutter-sm);
      margin-block-end: 2rem; */

    > span:first-child {
      /* margin-block-end: 0.5rem; */
      color: var(--gold-700);
      font-family: var(--font-heading);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-bold);
      background: var(--gold-100);
      border-radius: 6px;
      padding: 4px 10px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: fit-content;
    }

    h1 {
      /* margin-block-end: 0.5rem; */
      color: var(--ink-900);
      font-family: var(--font-heading);
      font-size: clamp(1.75rem, 3vw, 2.4rem);
      font-weight: var(--font-weight-bold);
      line-height: 1.35;
    }

    .description {
      color: var(--muted-color);
      line-height: 1.8;
    }
    /* } */

    form {
      display: flex;
      flex-direction: column;
      gap: 18px;

      /* > div:first-child {
        display: grid;
        gap: 0;
      }

      > div:nth-child(2) {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        color: var(--muted-color);
        font-size: 0.875rem;

        > div {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;

          > button[role="switch"] {
            flex: 0 0 auto;
          }

          > span {
            white-space: nowrap;
          }
        }

        > p {
          text-align: end;
        }
      } */

      /* > button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
        min-height: 3.5rem;
        margin-block-start: 0.35rem;
        padding-inline: 1.5rem;
        border: 0;
        border-radius: var(--radius-pill);
        background: var(--ink-900);
        color: var(--ink-0);
        font-family: var(--font-heading);
        font-weight: var(--font-weight-bold);
        transition:
          background 0.2s ease,
          transform 0.2s ease;

        &:hover {
          transform: translateY(-1px);
          background: var(--ink-800);
        }

        &:focus-visible {
          outline: 3px solid var(--gold-400);
          outline-offset: 3px;
        }
      } */
    }

    > p[role="note"] {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0.75rem;
      /* min-height: 4.5rem; */
      /* margin-block-start: 1.5rem; */
      padding: 12px 14px;
      border: 1px solid var(--gold-200);
      border-radius: var(--radius);
      background: var(--gold-50);
      color: var(--ink-600);
      font-size: var(--font-size-sm);
      line-height: 1.6;
    }

    > a {
      display: inline-block;
      margin-block-start: 1.5rem;
      color: var(--ink-600);
      font-size: 0.9rem;
      text-decoration: none;

      &:hover {
        color: var(--accent-color);
        text-decoration: underline;
        text-underline-offset: 0.2em;
      }
    }
  }

  /* @media (max-width: 760px) {
    min-height: 100vh;
    min-height: 100svh;
    padding: 1.5rem;
  } */
`;

export const Aside = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  padding: 64px;
  overflow: hidden;
  /* isolation: isolate; */
  background: linear-gradient(145deg, var(--ink-900));
  color: var(--ink-0);

  /* &::before,
  &::after {
    position: absolute;
    z-index: -1;
    border: 1px solid rgba(216, 203, 168, 0.18);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  } */

  /* &::before {
    width: 32rem;
    aspect-ratio: 1;
    inset-inline-start: -13rem;
    top: 8%;
    box-shadow:
      0 0 0 2.5rem rgba(216, 203, 168, 0.025),
      0 0 0 5rem rgba(216, 203, 168, 0.025);
  } */

  /* &::after {
    width: 14rem;
    aspect-ratio: 1;
    inset-inline-end: -4rem;
    bottom: -5rem;
    background: rgba(173, 154, 100, 0.12);
  } */

  > div {
    max-width: 31rem;
    margin-block: auto;
    /* display: flex;
    flex-direction: column;
    gap: 14px; */

    > p:first-child {
      display: inline-block;
      margin-block-end: 1rem;
      color: var(--gold-500);
      font-family: var(--font-heading);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-bold);
    }

    h2 {
      max-width: 15ch;
      margin-block-end: 1rem;
      color: var(--ink-0);
      font-family: var(--font-heading);
      font-size: var(--font-size-display-l);
      font-weight: var(--font-weight-bold);
      line-height: 1.35;
      /* white-space: pre-line; */
    }

    > p:nth-of-type(2) {
      /* max-width: 34rem; */
      color: var(--ink-300);
      font-size: var(--font-size-lg);
      line-height: 1.9;
    }

    blockquote {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin-block-start: 2rem;
      padding: 1rem 1.1rem;
      border: 1px solid rgba(216, 203, 168, 0.2);
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.045);
      color: var(--ink-100);
      line-height: 1.7;

      > span {
        display: grid;
        flex: 0 0 2rem;
        width: 2rem;
        aspect-ratio: 1;
        place-items: center;
        border-radius: 50%;
        background: rgba(173, 154, 100, 0.2);
        color: var(--gold-300);
      }
    }
  }

  > div:last-child {
    display: flex;

    gap: 40px;
    width: fit-content;
    /* max-width: none; */
    margin: 0;
    /* padding-block-start: 2rem; */

    > div {
      display: flex;
      /* min-width: 0; */
      flex-direction: column;
      /* gap: 0.25rem; */
      /* margin: 0; */
      text-align: start;

      /* & + div {
        padding-inline-start: 1.25rem;
        border-inline-start: 1px solid rgba(216, 203, 168, 0.22);
      } */

      > strong {
        color: var(--gold-300);
        font-family: var(--font-heading);
        font-size: var(--font-size-h1);
        font-weight: var(--font-weight-bold);
        line-height: 1.35;
        white-space: nowrap;
      }

      > span {
        color: var(--ink-400);
        font-size: var(--font-size-sm);
        line-height: 1.6;
      }
    }
  }

  /* > footer {
    color: var(--ink-400);
    font-size: var(--font-size-sm);
  } */
`;
