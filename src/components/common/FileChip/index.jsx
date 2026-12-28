import { useTranslation } from "react-i18next";
import {
  Chip,
  FileInfo,
  FileName,
  FileSize,
  FileType,
  ActionButton,
  UploadTrack,
  UploadIndicator,
} from "./styles";

const DownloadIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
    <path d="M12 15V3" />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <path d="m18 6-12 12M6 6l12 12" />
  </svg>
);

function FileChip({
  fileName,
  fileSize,
  fileType = "PDF",
  status = "download",
  progress = 0,
  errorMessage,
  onDownload,
  onRemove,
}) {
  const { t } = useTranslation();
  const isError = status === "error";
  const isUploading = status === "uploading";
  const isDownload = status === "download";
  const displayedErrorMessage =
    errorMessage || t("requestDetails.fileTooLarge");

  const formatSize = (size) => {
    if (typeof size === "string") return size;
    if (size == null) return "";

    return size >= 1024
      ? t("requestDetails.fileSizeMegabytes", {
          size: (size / 1024).toFixed(1),
        })
      : t("requestDetails.fileSizeKilobytes", { size });
  };

  return (
    <Chip $status={status}>
      <FileType>{fileType}</FileType>

      <FileInfo>
        <FileName title={fileName} dir="auto">
          {fileName}
        </FileName>

        <FileSize $error={isError} dir="auto">
          {isError
            ? displayedErrorMessage
            : isUploading
              ? t("requestDetails.fileUploading", { progress })
              : formatSize(fileSize)}
        </FileSize>

        {isUploading && (
          <UploadTrack>
            <UploadIndicator />
          </UploadTrack>
        )}
      </FileInfo>

      <ActionButton
        type="button"
        $download={isDownload}
        onClick={isDownload ? onDownload : onRemove}
        aria-label={
          isDownload
            ? t("requestDetails.fileDownload")
            : t("requestDetails.fileRemove")
        }
      >
        {isDownload ? <DownloadIcon /> : <CloseIcon />}
      </ActionButton>
    </Chip>
  );
}

export default FileChip;
