import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FiCheckCircle, FiXCircle, FiInfo, FiX } from "react-icons/fi";

import Button from "../../common/Button";

import {
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalOptions,
  DecisionOption,
  ModalTextarea,
  ModalActions,
} from "./styles";

const decisions = [
  {
    value: "approved",
    label: "requestDetails.approve",
    icon: FiCheckCircle,
  },
  {
    value: "rejected",
    label: "requestDetails.reject",
    icon: FiXCircle,
  },
  {
    value: "moreInfo",
    label: "requestDetails.requestMoreInfo",
    icon: FiInfo,
  },
];

function DecisionModal({
  selectedDecision,
  onDecisionChange,
  reason,
  onReasonChange,
  onConfirm,
  onClose,
}) {
  const { t } = useTranslation();

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <ModalHeader>
          <h2>{t("requestDetails.modalTitle")}</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("requestDetails.close")}
          >
            <FiX />
          </button>
        </ModalHeader>

        <p className="modal-description">
          {t("requestDetails.modalDescription")}
        </p>

        <ModalOptions>
          {decisions.map((decision) => {
            const Icon = decision.icon;
            const selected = selectedDecision === decision.value;

            return (
              <DecisionOption
                key={decision.value}
                type="button"
                $selected={selected}
                $value={decision.value}
                onClick={() => onDecisionChange(decision.value)}
              >
                <Icon />
                <span>{t(decision.label)}</span>

                <span className="radio">{selected && <span />}</span>
              </DecisionOption>
            );
          })}
        </ModalOptions>

        {selectedDecision !== "approved" && (
          <ModalTextarea>
            <label>
              {t(
                selectedDecision === "rejected"
                  ? "requestDetails.rejectionReason"
                  : "requestDetails.informationNeeded",
              )}
            </label>

            <textarea
              value={reason}
              onChange={(event) => onReasonChange(event.target.value)}
              placeholder={t("requestDetails.reasonPlaceholder")}
              rows={4}
            />
          </ModalTextarea>
        )}

        <ModalActions>
          <Button variant="outline" size="medium" onClick={onClose}>
            {t("requestDetails.cancel")}
          </Button>

          <Button
            variant={selectedDecision === "rejected" ? "danger" : "primary"}
            size="medium"
            disabled={selectedDecision === "rejected" && !reason.trim()}
            onClick={onConfirm}
          >
            {t("requestDetails.confirmDecision")}
          </Button>
        </ModalActions>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default DecisionModal;
