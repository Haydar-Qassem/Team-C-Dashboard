import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <AppTemplate pageTitle={t("nav.home")} path={PathConstants.HOME}>
      <div>this is the home page</div>
    </AppTemplate>
  );
};

export default HomePage;
