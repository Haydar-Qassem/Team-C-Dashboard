import { useTranslation } from "react-i18next";
import { FiCheckCircle, FiInfo, FiXCircle } from "react-icons/fi";

import Button from "../common/Button";
import { STATUS } from "../../constants/Statuses";

import {
  DecisionPanel as DecisionPanelContainer,
  DecisionChoices,
  DecisionChoice,
  DecisionDescription,
  ReasonField,
  CompletedState,
  CompletedMessage,
  CompletedReason,
  CompletedActions,
} from "./styles";

function DecisionPanel({
  status,
  selectedDecision,
  onDecisionChange,
  reason,
  onReasonChange,
  onSubmit,
  onEdit,
}) {
  const { t } = useTranslation();
  const isRejected = status === STATUS.REJECTED;
  const isCompleted = status === STATUS.APPROVED || isRejected;

  if (isCompleted) {
    // const Icon = isRejected ? <MaskedIcon /> : FiCheckCircle;

    return (
      <CompletedState $rejected={isRejected}>
        <CompletedMessage $rejected={isRejected}>
          {/* {Icon} */}
          <div>
            <strong>
              {t(
                isRejected
                  ? "requestDetails.rejected"
                  : "requestDetails.accepted",
              )}
            </strong>
            <span>
              {t(
                isRejected
                  ? "requestDetails.rejectedDescription"
                  : "requestDetails.acceptedDescription",
              )}
            </span>
          </div>
        </CompletedMessage>

        {isRejected && reason && (
          <CompletedReason>
            <strong>{t("requestDetails.rejectionReason")}</strong>
            <span>{reason}</span>
          </CompletedReason>
        )}

        <CompletedActions $rejected={isRejected}>
          <Button
            variant="outline"
            size="medium"
            fullWidth
            onClick={onEdit}
          >
            {t("requestDetails.editDecision")}
          </Button>
        </CompletedActions>
      </CompletedState>
    );
  }

  return (
    <DecisionPanelContainer>
      <h3>{t("requestDetails.decisionTitle")}</h3>

      <DecisionDescription>
        {t("requestDetails.decisionHint")}
      </DecisionDescription>

      <DecisionChoices>
        <DecisionChoice
          type="button"
          $selected={selectedDecision === "approved"}
          $variant="approved"
          onClick={() => onDecisionChange("approved")}
        >
          <FiCheckCircle />
          <span>{t("requestDetails.approve")}</span>
          <span className="radio" />
        </DecisionChoice>

        <DecisionChoice
          type="button"
          $selected={selectedDecision === "rejected"}
          $variant="rejected"
          onClick={() => onDecisionChange("rejected")}
        >
          <FiXCircle />
          <span>{t("requestDetails.reject")}</span>
          <span className="radio" />
        </DecisionChoice>

        <DecisionChoice
          type="button"
          $selected={selectedDecision === "moreInfo"}
          $variant="moreInfo"
          onClick={() => onDecisionChange("moreInfo")}
        >
          <FiInfo />
          <span>{t("requestDetails.requestMoreInfo")}</span>
          <span className="radio" />
        </DecisionChoice>
      </DecisionChoices>

      {selectedDecision !== "approved" && (
        <ReasonField>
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
            maxLength={500}
            rows={4}
          />

          <span>
            {t("requestDetails.characterCount", {
              count: reason.length,
              max: 500,
            })}
          </span>
        </ReasonField>
      )}

      <Button
        variant={selectedDecision === "rejected" ? "danger" : "primary"}
        size="large"
        fullWidth
        disabled={selectedDecision === "rejected" && !reason.trim()}
        onClick={onSubmit}
      >
        {t(
          selectedDecision === "rejected"
            ? "requestDetails.confirmRejection"
            : selectedDecision === "approved"
              ? "requestDetails.confirmApproval"
              : "requestDetails.sendInformationRequest",
        )}
      </Button>

      <p className="decision-footer">{t("requestDetails.decisionNotice")}</p>
    </DecisionPanelContainer>
  );
}

export default DecisionPanel;
