import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";
import Button from "../../components/common/Button";
import StatusBadge from "../../components/common/StatusBadge";
import { STATUS } from "../../constants/Statuses";
import FilterChip from "../../components/common/filter-chip";
import { useState } from "react";
import Toggle from "../../components/common/toggle";
import OtpBox from "../../components/common/OTPBox";
import OTPBox from "../../components/common/OTPBox";
import Avatar from "../../components/common/Avatar";

const HomePage = () => {
  const { t } = useTranslation();
  const [enabled, setEnabled] = useState(false);
  const [otp, setOtp] = useState("");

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
      <StatusBadge status={STATUS.PENDING} />
      <StatusBadge status={STATUS.APPROVED} />
      <StatusBadge status={STATUS.REJECTED} />
      <FilterChip label="الكل" count={12} />
      <FilterChip label="المنح" count={5} selected />
      <FilterChip label="الدورات" showCount={false} />

      <Toggle on={enabled} onChange={setEnabled} />

      <OTPBox value={otp} onChange={setOtp} length={4} />

      <Avatar initials="هـق" />
      <Avatar initials="أح" size="M" />
      <Avatar initials="م" size="S" />
    </AppTemplate>
  );
};

export default HomePage;
