import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";
import { RequestDetailsStyles } from "./styles";

function RequestDetails() {
  const { t } = useTranslation();
  
  return (
    <AppTemplate
      pageTitle={t("requestDetails.pageTitle")}
      path={PathConstants.REQUEST_DETAILS}
    >
      <RequestDetailsStyles>this is request details page</RequestDetailsStyles>
    </AppTemplate>
  );
}

export default RequestDetails;
