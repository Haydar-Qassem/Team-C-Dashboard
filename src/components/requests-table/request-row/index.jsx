import { FiArrowLeft } from "react-icons/fi";

import Avatar from "../../common/Avatar";
import StatusBadge from "../../common/StatusBadge";
import { STATUS } from "../../../constants/Statuses";
import { RequestRowStyles } from "./styles";

const statusByKey = {
  pending: STATUS.PENDING,
  info: STATUS.MORE_INFO,
  approved: STATUS.APPROVED,
  rejected: STATUS.REJECTED,
};

function RequestRow({ request, onReview, t }) {
  return (
    <RequestRowStyles>
      <td>
        <div className="cell request-id">{request.id}</div>
      </td>

      <td>
        <div className="cell">
          <div className="applicant">
            <strong className="applicant-name">{request.name}</strong>
            <small className="applicant-email">{request.email}</small>
          </div>
        </div>
      </td>

      <td>
        <div className="cell">{request.service}</div>
      </td>

      <td>
        <div className="cell date">{request.date}</div>
      </td>

      <td>
        <div className="cell">
          {request.employeeInitials ? (
            <Avatar initials={request.employeeInitials} size="S" />
          ) : (
            <span className="unassigned">{t("home.unassigned")}</span>
          )}
        </div>
      </td>

      <td>
        <div className="cell">
          <StatusBadge status={statusByKey[request.status] ?? STATUS.PENDING} />
        </div>
      </td>

      <td>
        <div className="cell">
          <button
            type="button"
            className="review-action"
            onClick={() => onReview(request)}
          >
            {t("home.review")}
            <FiArrowLeft aria-hidden="true" />
          </button>
        </div>
      </td>
    </RequestRowStyles>
  );
}

export default RequestRow;
