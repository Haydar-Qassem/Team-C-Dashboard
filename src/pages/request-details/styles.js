import styled from "styled-components";

export const RequestDetailsPage = styled.div`
  min-height: 100%;
  background: var(--ink-50);
  color: var(--ink-900);
`;

export const PageContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const RequestHeading = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  /* padding: 20px 24px; */
  /* border: 1px solid var(--border-color); */
  /* border-radius: 16px; */
  /* background: var(--surface); */

  .request-title {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .submitted-date {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  h2 {
    margin: 0;
    font-family: var(--font-heading);
    font-size: var(--font-size-h1);
    color: var(--ink-950);
  }

  .submitted-date {
    color: var(--ink-500);
    font-size: var(--font-size-sm);
  }
`;

export const RequestLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(280px, 1fr);
  align-items: start;
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const MainColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
`;

export const SideColumn = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`;

export const Card = styled.section`
  padding: 24px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--surface);

  &.timeline-card {
    overflow: hidden;
    background: transparent;
  }

  &.request-text-card {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
`;

export const CardTitle = styled.h3`
  /* margin: 0 0 16px; */
  color: var(--gold-700);
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
`;

export const MemberCard = styled.section`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--surface);

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-wrap: wrap;
  }
`;

export const MemberInfo = styled.div`
  flex: 1;
  min-width: 160px;

  .eyebrow {
    color: var(--gold-700);
    font-size: 12px;
  }

  h3 {
    margin: 4px 0;
    color: var(--ink-900);
    font-family: var(--font-heading);
    font-size: 17px;
  }

  p {
    margin: 0;
    color: var(--ink-500);
    font-size: 12px;
  }
`;

export const MemberContact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--ink-600);
  font-size: 12px;

  div {
    display: flex;
    align-items: center;
    gap: 7px;
    direction: ltr;
  }

  @media (max-width: 600px) {
    width: 100%;
    padding-inline-start: 56px;
  }
`;

export const RequestText = styled.p`
  /* margin: 0; */
  color: var(--ink-700);
  font-size: var(--font-size);
  line-height: 1.75;
  white-space: pre-wrap;
`;

export const Attachments = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  /* margin-top: 18px; */
`;

export const TimelineList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-block-start: 14px;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  /* padding: 12px 0; */
  /* border-bottom: 1px solid var(--ink-100); */
  font-size: calc(var(--font-size-sm) + 2px);
  /* font-size: var(--font-size-sm); */

  /* &:last-child {
    border-bottom: 0;
  } */

  > span {
    flex-shrink: 0;
    color: var(--ink-500);
  }

  strong {
    color: var(--ink-900);
    text-align: end;
  }

  .remaining-time {
    /* display: inline-flex; */
    /* align-items: center; */
    /* gap: 6px; */
    color: var(--warning-600);
  }
`;

