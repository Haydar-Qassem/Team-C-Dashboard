import ServiceRow from "./service-row";
import { ServicesTableWrapper } from "./styles";

function ServicesTable({
  services,
  onToggleStatus,
  onEditService,
  language,
  t,
}) {
  return (
    <ServicesTableWrapper>
      <table>
        <thead>
          <tr>
            <th>{t("services.table.service")}</th>
            <th>{t("services.table.category")}</th>
            <th>{t("services.table.responseTime")}</th>
            <th>{t("services.table.requests")}</th>
            <th>{t("services.table.status")}</th>
            <th aria-label={t("services.table.actions")}>
              {t("services.table.actions")}
            </th>
          </tr>
        </thead>

        <tbody>
          {services.map((service) => (
            <ServiceRow
              key={service.id}
              service={service}
              onToggleStatus={onToggleStatus}
              onEditService={onEditService}
              language={language}
              t={t}
            />
          ))}
        </tbody>
      </table>

      {services.length === 0 && (
        <div className="empty-state">{t("services.table.noResults")}</div>
      )}
    </ServicesTableWrapper>
  );
}

export default ServicesTable;
