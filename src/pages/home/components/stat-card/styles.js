import styled from "styled-components";

export const StatCardWrapper = styled.button`
  min-width: 0;
  min-height: 146px;

  padding: 20px 22px;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  background: ${({ $selected }) => ($selected ? "#1a2a4a" : "white")};

  color: ${({ $selected }) => ($selected ? "white" : "#1a2a4a")};

  border-inline-end: 1px solid #e6e0d6;
  border-top: 0;
  border-bottom: 0;
  border-inline-start: 0;
  text-align: start;
  font: inherit;
  cursor: pointer;
  /* box-shadow: ${({ $selected }) =>
    $selected ? "inset 0 0 0 2px var(--gold-500)" : "none"}; */

  &:focus-visible {
    outline: 2px solid var(--focus-border);
    outline-offset: -2px;
  }

  &:last-child {
    border-inline-end: none;
    border-start-end-radius: 16px;
    border-end-end-radius: 16px;
  }

  &:first-child {
    border-start-start-radius: 16px;
    border-end-start-radius: 16px;
  }

  > small {
    font-family: "Almarai", sans-serif;
    font-size: 12px;
    color: ${({ $selected }) => ($selected ? "#98a3bb" : "#7584a2")};
  }

  @media (max-width: 600px) {
    min-height: 130px;
    padding: 14px;
  }
`;

export const StatMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  font-family: "Cairo", sans-serif;
  font-size: 14px;
  color: inherit;

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }
`;

export const StatValueRow = styled.div`
  width: 100%;

  display: flex;
  align-items: baseline;
  /* padding-bottom: 12px; */
  /* text-align: end; */
  /* justify-content: space-between; */

  /* direction: ltr; */
  gap: 12px;
`;

export const StatNumber = styled.strong`
  font-family: "Cairo", sans-serif;
  font-size: 38px;
  font-weight: 700;
  line-height: 1;

  white-space: nowrap;

  @media (max-width: 600px) {
    font-size: 29px;
  }
`;

export const MiniBars = styled.div`
  display: flex;
  align-items: end;
  gap: 3px;

  span {
    width: 5px;
    opacity: 0.5;
    border-radius: 2px;
    display: block;
  }
`;
