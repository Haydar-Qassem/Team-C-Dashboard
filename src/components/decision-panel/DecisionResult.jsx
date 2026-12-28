import { FiCheckCircle, FiXCircle, FiEdit2, FiShield } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import { STATUS } from "../../constants/Statuses";
import Button from "../common/Button";

import {
  ResultCard,
  ResultIcon,
  ResultContent,
  ResultTitle,
  ResultMeta,
  ResultReason,
  ResultActions,
  AdminNote,
} from "./styles";

function DecisionResult({ status, applicantName, decidedAt, reason, onEdit }) {
  const { t } = useTranslation();

  const isRejected = status === STATUS.REJECTED;
  const Icon = isRejected ? FiXCircle : FiCheckCircle;

  return (
    <>
      <ResultCard $rejected={isRejected}>
        <ResultIcon>
          <Icon />
        </ResultIcon>

        <ResultContent>
          <ResultTitle>
            {t(
              isRejected
                ? "requestDetails.rejected"
                : "requestDetails.accepted",
            )}
          </ResultTitle>

          <ResultMeta>
            {applicantName}
            {decidedAt && ` · ${decidedAt}`}
          </ResultMeta>

          <ResultReason $hidden={!isRejected}>{reason}</ResultReason>
        </ResultContent>
      </ResultCard>

      <ResultActions>
        <Button
          variant="primary"
          size="large"
          fullWidth
          icon={<FiEdit2 />}
          onClick={onEdit}
        >
          {t("requestDetails.editDecision")}
        </Button>

        <AdminNote>
          <FiShield />
          <span>{t("requestDetails.decision.adminOnly")}</span>
        </AdminNote>
      </ResultActions>
    </>
  );
}

export default DecisionResult;
