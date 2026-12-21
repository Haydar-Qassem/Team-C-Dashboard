import styled from "styled-components";

export const Chip = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;
  min-height: 69px;
  padding: 10px 12px;

  background: ${({ $status }) =>
    $status === "error" ? "var(--error-100)" : "var(--ink-50)"};

  border: 1px solid
    ${({ $status }) =>
      $status === "error" ? "var(--error-600)" : "var(--ink-200)"};

  border-radius: 14px;
  box-sizing: border-box;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
`;

export const ActionButton = styled.button`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;

  border: none;
  border-radius: 50%;

  background: ${({ $download }) =>
    $download ? "var(--gold-500)" : "var(--ink-0)"};

  color: ${({ $download }) =>
    $download ? "var(--ink-950)" : "var(--ink-600)"};

  cursor: pointer;

  transition:
    background-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  &:focus-visible {
    outline: 2px solid var(--ink-600);
    outline-offset: 3px;
  }
`;

export const FileInfo = styled.div`
  flex: 1;
  min-width: 0;

  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
`;

export const FileName = styled.span`
  width: 100%;

  color: var(--ink-900);
  /* font-size: var(--font-size); */
  font-size: 14px;
  line-height: 1.5;
  font-weight: 500;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: right;
`;

export const FileSize = styled.span`
  width: 100%;

  color: ${({ $error }) => ($error ? "var(--error-600)" : "var(--ink-500)")};

  /* font-size: var(--font-size-sm); */
  font-size: 11px;
  line-height: 1.6;
  font-weight: 400;

  text-align: right;
`;

export const FileType = styled.div`
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;

  border-radius: 13px;
  background: var(--ink-900);

  color: var(--gold-400);
  font-size: 14px;
  font-weight: 500;
`;

export const UploadTrack = styled.div`
  position: absolute;
  bottom: 10px;
  left: 60px;
  right: 68px;

  height: 3px;
  overflow: hidden;
  flex-shrink: 0;

  background: var(--ink-200);
  border-radius: 10px;
`;

export const UploadIndicator = styled.div`
  position: absolute;
  height: 100%;
  width: 40%;

  background: var(--gold-500);
  border-radius: inherit;
  flex-shrink: 0;

  animation: indeterminate 1.2s linear infinite;

  @keyframes indeterminate {
    0% {
      left: -40%;
      width: 40%;
    }

    50% {
      left: 35%;
      width: 55%;
    }

    100% {
      left: 100%;
      width: 40%;
    }
  }
`;
