import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";
import Button from "../../components/common/Button";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <AppTemplate pageTitle={t("nav.home")} path={PathConstants.HOME}>
      <div>this is the home page</div>
      <Button variant="primary">تقديم طلب</Button>

      <Button variant="dark">تسجيل الدخول</Button>

      <Button variant="outline">إلغاء</Button>

      <Button variant="danger" size="small">
        حذف
      </Button>
      <Button variant="danger" size="medium">
        حذف
      </Button>
      <Button variant="danger" size="large">
        حذف
      </Button>

      <Button variant="success" fullWidth>
        تأكيد
      </Button>
    </AppTemplate>
  );
};

export default HomePage;
