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
import ServiceCard from "../../components/common/ServiceCard";
import FileChip from "../../components/common/FileChip";

const HomePage = () => {
  const { t } = useTranslation();
  const [enabled, setEnabled] = useState(false);
  const [otp, setOtp] = useState("");

  const handleDownload = () => {
    console.log("Download file");
  };

  const handleRemove = () => {
    console.log("Remove file");
  };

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

      <div style={{ display: "flex", gap: "20px" }}>
        <ServiceCard
          title="منحة التفوق الدراسي"
          description="دعم رسوم الدراسة للطلاب المتفوقين للعام الدراسي الحالي."
          responseTime="الرد خلال 10 أيام عمل"
          actionLabel="ابدأ الطلب"
          onAction={() => console.log("Start application")}
        />

        <ServiceCard
          title="منحة التفوق الدراسي"
          description="دعم رسوم الدراسة للطلاب المتفوقين للعام الدراسي الحالي."
          responseTime="الرد خلال 10 أيام عمل"
          actionLabel="ابدأ الطلب"
          onAction={() => console.log("Start application")}
          variant="featured"
        />
        <ServiceCard
          title="منحة التفوق الدراسي"
          description="دعم رسوم الدراسة للطلاب المتفوقين للعام الدراسي الحالي."
          responseTime="الرد خلال 10 أيام عمل"
          actionLabel="ابدأ الطلب"
          onAction={() => console.log("Start application")}
          variant="compact"
        />
        {/* <ServiceCard
          title="منحة التفوق الدراسي"
          description="دعم رسوم الدراسة للطلاب المتفوقين للعام الدراسي الحالي."
          variant="default"
        />

        <ServiceCard
          title="منحة التفوق الدراسي"
          description="دعم رسوم الدراسة للطلاب المتفوقين للعام الدراسي الحالي."
          variant="featured"
        />

        <ServiceCard
          title="منحة التفوق الدراسي"
          description="دعم رسوم الدراسة للطلاب المتفوقين للعام الدراسي الحالي."
          variant="compact"
        /> */}
      </div>

      <div style={{ width: "360px", display: "grid", gap: "16px" }}>
        <FileChip
          fileName="كشف_العلامات_2026.pdf"
          fileSize={1200}
          status="download"
          onDownload={handleDownload}
        />

        <FileChip
          fileName="كشف_العلامات_2026.pdf"
          fileSize={1200}
          status="remove"
          onRemove={handleRemove}
        />

        <FileChip
          fileName="كشف_العلامات_2026.pdf"
          status="uploading"
          progress={64}
          onRemove={handleRemove}
        />

        <FileChip
          fileName="كشف_العلامات_2026.pdf"
          status="error"
          onRemove={handleRemove}
        />
      </div>
    </AppTemplate>
  );
};

export default HomePage;
