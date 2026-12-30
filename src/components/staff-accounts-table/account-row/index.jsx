import { useTranslation } from "react-i18next";
import { FiShield } from "react-icons/fi";

import MaskedIcon from "../../common/masked-icon";

import EditIcon from "../../../assets/icons/edit.svg";
import MoreIcon from "../../../assets/icons/more.svg";

import { AccountRowStyles } from "./styles";

function AccountRow({
  account,
  index,
  isMenuOpen,
  onToggleMenu,
  onEdit,
  onToggleStatus,
}) {
  const { t } = useTranslation();

  const isAdmin = account.role === "admin";
  const isActive = account.status === "active";

  const name = t(`staffAccounts.accounts.${account.nameKey}`);

  return (
    <AccountRowStyles $striped={index % 2 !== 0}>
      {/* Employee */}
      <div className="employee-column">
        <div className="avatar">{account.initials}</div>

        <div className="employee-info">
          <span className="employee-name">{name}</span>
          <span className="employee-email">{account.email}</span>
        </div>
      </div>

      {/* Role */}
      <div className="account-field role-column">
        <span className="mobile-label">{t("staffAccounts.table.role")}</span>

        <span className={`role-badge ${isAdmin ? "admin" : "employee"}`}>
          {isAdmin && <FiShield size={12} />}

          {t(`staffAccounts.roles.${account.role}`)}
        </span>
      </div>

      {/* Department */}
      <div className="account-field department-column">
        <span className="mobile-label">
          {t("staffAccounts.table.department")}
        </span>

        <span className="field-value">
          {t(`staffAccounts.departments.${account.department}`)}
        </span>
      </div>

      {/* Last Login */}
      <div className="account-field last-login-column">
        <span className="mobile-label">
          {t("staffAccounts.table.lastLogin")}
        </span>

        <span className="field-value muted">
          {t(`staffAccounts.lastLogin.${account.lastLogin}`)}
        </span>
      </div>

      {/* Status */}
      <div className="account-field status-column">
        <span className="mobile-label">{t("staffAccounts.table.status")}</span>

        <span className={`status ${isActive ? "active" : "disabled"}`}>
          <span className="status-dot" />

          {t(`staffAccounts.status.${account.status}`)}
        </span>
      </div>

      {/* Actions */}
      <div className="actions-column">
        <button
          type="button"
          className="icon-button"
          onClick={onEdit}
          aria-label={t("staffAccounts.table.edit")}
          title={t("staffAccounts.table.edit")}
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
            title={t("staffAccounts.table.moreActions")}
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
    </AccountRowStyles>
  );
}

export default AccountRow;
