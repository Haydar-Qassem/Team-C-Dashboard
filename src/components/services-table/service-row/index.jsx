import ServiceStatus from "../service-status";
import { ServiceRowWrapper } from "./styles";

import SERVICE_ICONS from "../../../constants/service-icons";
import MaskedIcon from "../../../components/common/masked-icon";

import EditIcon from "../../../assets/icons/edit.svg";
import MoreIcon from "../../../assets/icons/more.svg";

function ServiceRow({ service, onToggleStatus, onEditService, t }) {
  const icon = SERVICE_ICONS[service.icon];

  const responseTime = t(
    `services.table.responseUnits.${service.responseUnit}`,
    { count: Number(service.responseTime) },
  );

  return (
    <ServiceRowWrapper>
      <td className="service-cell">
        <div className="service-icon">
          <MaskedIcon src={icon} size={20} color="var(--ink-800)" />
        </div>

        <div className="service-name">
          <strong lang="ar">{service.name}</strong>
          <span lang="en" dir="ltr">
            {service.englishName}
          </span>
        </div>
      </td>

      <td>
        <span className="category-badge">
          {t(`services.table.categories.${service.category}`)}
        </span>
      </td>

      <td className="response-cell">{responseTime}</td>

      <td className="requests-cell">{service.requests.toLocaleString()}</td>

      <td>
        <ServiceStatus
          isActive={service.isActive}
          onChange={() => onToggleStatus(service.id)}
          t={t}
        />
      </td>

      <td>
        <div className="actions">
          <button
            type="button"
            aria-label={t("services.table.moreActions")}
            onClick={() => console.log("TODO: more actions", service.id)}
          >
            <MaskedIcon src={MoreIcon} size={16} />
          </button>

          <button
            type="button"
            aria-label={t("services.table.edit")}
            onClick={() => onEditService(service)}
          >
            <MaskedIcon src={EditIcon} size={16} />
          </button>
        </div>
      </td>
    </ServiceRowWrapper>
  );
}

export default ServiceRow;
