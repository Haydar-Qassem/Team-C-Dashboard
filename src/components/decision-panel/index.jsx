import { useTranslation } from "react-i18next";

import checkCircleIcon from "../../assets/icons/check-circle.svg";
import helpIcon from "../../assets/icons/help.svg";
import xCircleIcon from "../../assets/icons/x-circle.svg";
import Button from "../common/Button";
import MaskedIcon from "../common/masked-icon";
import { STATUS } from "../../constants/Statuses";
import CheckCircle from "../../assets/icons/check-circle.svg";
import ShieldIcon from "../../assets/icons/shield.svg";
import EditIcon from "../../assets/icons/edit.svg";

import {
  DecisionPanel as DecisionPanelContainer,
  DecisionChoices,
  DecisionChoice,
  CompletedMessage,
  CompletedReason,
} from "./styles";

function DecisionPanel({
  status,
  decisionMaker,
  decisionAt,
  selectedDecision,
  onDecisionChange,
  reason,
  onReasonChange,
  onSubmit,
  onEdit,
}) {
  const { t, i18n } = useTranslation();
  const isRejected = status === STATUS.REJECTED;
  const isCompleted = status === STATUS.APPROVED || isRejected;
  const decisionDate = decisionAt
    ? new Intl.DateTimeFormat(i18n.resolvedLanguage || i18n.language, {
        day: "numeric",
        month: "long",
        year: "numeric",
        numberingSystem: "latn",
        timeZone: "UTC",
      }).format(new Date(`${decisionAt}T00:00:00Z`))
    : "";

  if (isCompleted) {
    // const Icon = isRejected ? <MaskedIcon /> : FiCheckCircle;

    return (
      <DecisionPanelContainer $rejected={isRejected}>
        <h3>{t("requestDetails.finalDecision")}</h3>
        <CompletedMessage $rejected={isRejected}>
          <div>
            <div>
              <strong>
                {t(
                  isRejected
                    ? "requestDetails.rejected"
                    : "requestDetails.accepted",
                )}
              </strong>
              <span>
                {[decisionMaker, decisionDate].filter(Boolean).join(" · ")}
              </span>
            </div>
            {isRejected ? (
              <MaskedIcon src={xCircleIcon} color="var(--ink-0)" size={24} />
            ) : (
              <MaskedIcon src={CheckCircle} color="var(--ink-0)" size={24} />
            )}
          </div>
          {isRejected && reason && (
            <CompletedReason>
              <strong>{t("requestDetails.rejectionReason")}</strong>
              <span>{reason}</span>
            </CompletedReason>
          )}
        </CompletedMessage>

        <Button variant="primary" size="M" fullWidth onClick={onEdit}>
          {t("requestDetails.editDecision")}
          <MaskedIcon src={EditIcon} color="var(--ink-950)" size={18} />
        </Button>
        <span className="note">
          {t("requestDetails.onlyAvailableToStaff")}{" "}
          <MaskedIcon src={ShieldIcon} color="var(--gold-500)" size={14} />
        </span>
      </DecisionPanelContainer>
    );
  }

  return (
    <DecisionPanelContainer>
      <h3>{t("requestDetails.decisionTitle")}</h3>

      <p>{t("requestDetails.decisionHint")}</p>

      <DecisionChoices>
        <DecisionChoice
          type="button"
          $selected={selectedDecision === "approved"}
          $variant="approved"
          onClick={() => onDecisionChange("approved")}
        >
          <div>
            <span className="radio" />
            <span>{t("requestDetails.approve")}</span>
          </div>
          <span className="choice-icon">
            <MaskedIcon
              src={checkCircleIcon}
              color="var(--success-600)"
              size={18}
            />
          </span>
        </DecisionChoice>

        <DecisionChoice
          type="button"
          $selected={selectedDecision === "rejected"}
          $variant="rejected"
          onClick={() => onDecisionChange("rejected")}
        >
          <div>
            <span className="radio" />
            <span>{t("requestDetails.reject")}</span>
          </div>
          <span className="choice-icon">
            <MaskedIcon src={xCircleIcon} color="var(--error-600)" size={18} />
          </span>
        </DecisionChoice>

        <DecisionChoice
          type="button"
          $selected={selectedDecision === "moreInfo"}
          $variant="moreInfo"
          onClick={() => onDecisionChange("moreInfo")}
        >
          <div>
            <span className="radio" />
            <span>{t("requestDetails.requestMoreInfo")}</span>
          </div>
          <span className="choice-icon">
            <MaskedIcon src={helpIcon} color="var(--info-600)" size={18} />
          </span>
        </DecisionChoice>
      </DecisionChoices>

      {/* {selectedDecision !== "approved" && ( */}
      <label>
        {t(
          selectedDecision === "rejected"
            ? "requestDetails.rejectionReason"
            : "requestDetails.informationNeeded",
        )}
        <span className="asterisk">*</span>
      </label>
      <div className="textarea-container">
        <textarea
          value={reason}
          onChange={(event) => onReasonChange(event.target.value)}
          placeholder={t("requestDetails.reasonPlaceholder")}
          maxLength={500}
          rows={4}
        />

        <span className="char-count">
          {t("requestDetails.characterCount", {
            count: reason.length,
            max: 500,
          })}
        </span>
      </div>
      {/* )} */}

      <Button
        variant={
          selectedDecision === "rejected"
            ? "danger"
            : selectedDecision === "approved"
              ? "success"
              : "primary"
        }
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
