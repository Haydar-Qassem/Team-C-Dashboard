import Toggle from "../../common/toggle";
import { ServiceStatusWrapper } from "./styles";

function ServiceStatus({ isActive, onChange, t }) {
  return (
    <ServiceStatusWrapper>
      {/* <button
        type="button"
        className={`toggle ${isActive ? "active" : ""}`}
        role="switch"
        aria-checked={isActive}
        aria-label={t("services.table.toggleStatus")}
        onClick={onChange}
      >
        <span />
      </button> */}

      <span className={isActive ? "active-label" : "paused-label"}>
        {isActive ? t("services.table.active") : t("services.table.paused")}
      </span>
      <Toggle />
    </ServiceStatusWrapper>
  );
}

export default ServiceStatus;
