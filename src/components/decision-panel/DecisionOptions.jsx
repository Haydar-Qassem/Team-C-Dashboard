import { FiCheckCircle, FiXCircle, FiInfo } from "react-icons/fi";

import { DecisionChoices, DecisionChoice } from "./styles";

const OPTIONS = [
  {
    value: "approved",
    icon: FiCheckCircle,
    label: "requestDetails.approve",
    variant: "approved",
  },
  {
    value: "rejected",
    icon: FiXCircle,
    label: "requestDetails.reject",
    variant: "rejected",
  },
  {
    value: "moreInfo",
    icon: FiInfo,
    label: "requestDetails.requestMoreInfo",
    variant: "moreInfo",
  },
];

function DecisionOptions({ selectedDecision, onDecisionChange, t }) {
  return (
    <DecisionChoices>
      {OPTIONS.map(({ value, icon: Icon, label, variant }) => {
        const selected = selectedDecision === value;

        return (
          <DecisionChoice
            key={value}
            type="button"
            $selected={selected}
            $variant={variant}
            aria-pressed={selected}
            onClick={() => onDecisionChange(value)}
          >
            <Icon className="option-icon" />

            <span className="option-label">{t(label)}</span>

            <span className="radio" aria-hidden="true" />
          </DecisionChoice>
        );
      })}
    </DecisionChoices>
  );
}

export default DecisionOptions;
