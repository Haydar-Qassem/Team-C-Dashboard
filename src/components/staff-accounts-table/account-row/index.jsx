import { useTranslation } from "react-i18next";
import { FiShield } from "react-icons/fi";

import MaskedIcon from "../../common/masked-icon";
import EditIcon from "../../../assets/icons/edit.svg";
import MoreIcon from "../../../assets/icons/more.svg";

import { AccountRowStyles } from "./styles";

function AccountRow({
  account,
  index,
  language,
  isMenuOpen,
  onToggleMenu,
  onEdit,
  onToggleStatus,
}) {
  const { t } = useTranslation();

  const isAdmin = account.role === "admin";
  const isActive = account.is_active;

  const name = `${account.first_name} ${account.last_name}`;

  const departmentName =
    language === "ar"
      ? account.department?.name_ar
      : account.department?.name_en;

  const status = isActive ? "active" : "deactivated";

  return (
    <AccountRowStyles $striped={index % 2 !== 0}>
      <td>
        <div className="employee-column">
          <div className="avatar">
            {account.first_name?.charAt(0)}
            {account.last_name?.charAt(0)}
          </div>

          <div className="employee-info">
            <span className="employee-name">{name}</span>
            <span className="employee-email">{account.email}</span>
          </div>
        </div>
      </td>

      <td>
        <span className={`role-badge ${isAdmin ? "admin" : "employee"}`}>
          {isAdmin && <FiShield size={12} />}
          {t(`staffAccounts.roles.${account.role}`)}
        </span>
      </td>

      <td>{departmentName || "—"}</td>

      <td className="muted">{account.phone || "—"}</td>

      <td>
        <span className={`status ${isActive ? "active" : "disabled"}`}>
          <span className="status-dot" />
          {t(`staffAccounts.status.${status}`)}
        </span>
      </td>

      <td>
        <div className="actions-column">
          <button
            type="button"
            className="icon-button"
            onClick={onEdit}
            aria-label={t("staffAccounts.table.edit")}
          >
            <MaskedIcon src={EditIcon} size={16} />
          </button>

          <div className="more-wrapper">
            <button
              type="button"
              className="icon-button"
              onClick={onToggleMenu}
              aria-label={t("staffAccounts.table.moreActions")}
              aria-expanded={isMenuOpen}
            >
              <MaskedIcon src={MoreIcon} size={16} />
            </button>

            {isMenuOpen && (
              <div className="action-menu">
                <button type="button" onClick={onEdit}>
                  {t("staffAccounts.table.edit")}
                </button>

                <button type="button" onClick={onToggleStatus}>
                  {isActive
                    ? t("staffAccounts.table.disable")
                    : t("staffAccounts.table.activate")}
                </button>
              </div>
            )}
          </div>
        </div>
      </td>
    </AccountRowStyles>
  );
}

export default AccountRow;
