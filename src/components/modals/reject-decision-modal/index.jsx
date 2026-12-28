import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FiXCircle } from "react-icons/fi";

import Button from "../../common/Button";

import {
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalContent,
  ReasonSummary,
  ModalActions,
} from "./styles";

function RejectDecisionModal({ applicantName, reason, onConfirm, onClose }) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer
        dir={i18n.dir()}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reject-confirmation-title"
      >
        <ModalHeader>
          <span className="icon">
            <FiXCircle />
          </span>
          <h2 id="reject-confirmation-title">
            {t("requestDetails.rejectConfirmTitle")}
          </h2>
        </ModalHeader>

        <ModalContent>
          <p>
            {t("requestDetails.rejectConfirmDescription", {
              name: applicantName,
            })}
          </p>

          <ReasonSummary>
            <strong>{t("requestDetails.rejectionReason")}</strong>
            <span>{reason}</span>
          </ReasonSummary>

          <ModalActions>
            <Button variant="danger" size="medium" onClick={onConfirm}>
              {t("requestDetails.confirmRejectFinal")}
            </Button>
            <Button variant="outline" size="medium" onClick={onClose}>
              {t("requestDetails.cancel")}
            </Button>
          </ModalActions>
        </ModalContent>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default RejectDecisionModal;
