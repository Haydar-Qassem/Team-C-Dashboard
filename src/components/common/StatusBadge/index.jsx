import { useTranslation } from "react-i18next";
import { STATUS } from "../../../constants/Statuses";
import { BadgeWrapper } from "./styles";
import hourglassIcon from "../../../assets/icons/hourglass.svg";
import checkCircleIcon from "../../../assets/icons/check-circle.svg";
import xCircleIcon from "../../../assets/icons/x-circle.svg";
import infoIcon from "../../../assets/icons/info.svg";

const statusConfig = {
  [STATUS.PENDING]: {
    label: "status.pending",
    icon: hourglassIcon,
  },
  [STATUS.APPROVED]: {
    label: "status.approved",
    icon: checkCircleIcon,
  },
  [STATUS.REJECTED]: {
    label: "status.rejected",
    icon: xCircleIcon,
  },
  [STATUS.MORE_INFO]: {
    label: "status.moreInfo",
    icon: infoIcon,
  },
};

const StatusBadge = ({ status = STATUS.PENDING, ...props }) => {
  const { t } = useTranslation();

  const { label, icon } = statusConfig[status] ?? statusConfig[STATUS.PENDING];

  return (
    <BadgeWrapper $status={status} {...props}>
      <span
        className="badge-icon"
        aria-hidden="true"
        style={{ "--icon-url": `url("${icon}")` }}
      />

      <span>{t(label)}</span>
    </BadgeWrapper>
  );
};

export default StatusBadge;
