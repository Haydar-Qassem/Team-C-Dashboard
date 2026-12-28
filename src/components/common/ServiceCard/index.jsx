import {
  Card,
  Header,
  Number,
  IconWrapper,
  Title,
  Description,
  Divider,
  Footer,
  ResponseTime,
  Action,
  CompactContent,
  CompactAction,
} from "./styles";

import ArrowLeft from "../../../assets/icons/arrow-left.svg";
import GraduationCap from "../../../assets/icons/ServiceIcon/Scholarship.svg";
import Clock from "../../../assets/icons/clock.svg";

import MaskedIcon from "../masked-icon/index";
import { useTranslation } from "react-i18next";

function ServiceCard({
  // shouldn't we inspect the number of total service
  // cards before determining how many digits to
  // display in the number
  number = "01",
  icon,
  title,
  description,
  responseTime = "الرد خلال 10 أيام عمل",
  actionLabel = "ابدأ الطلب",
  onAction,
  variant = "default",
}) {
  // translation is not correctly set up for this component
  // review needed for the translation and the local files.
  const { t } = useTranslation();

  if (variant === "compact") {
    return (
      <Card $variant="compact">
        <IconWrapper $variant="compact">
          <img src={GraduationCap} alt="" />
        </IconWrapper>

        <CompactContent>
          <Title $variant="compact">{title}</Title>

          <Description $variant="compact">{description}</Description>

          <ResponseTime>
            <MaskedIcon src={Clock} color="var(--gold-500)" size={16} />

            {responseTime}
          </ResponseTime>
        </CompactContent>

        <CompactAction>
          <MaskedIcon src={ArrowLeft} color="var(--gold-700)" size={16} />
        </CompactAction>
      </Card>
    );
  }

  return (
    <Card
      $variant={variant}
      // dir="rtl"
    >
      <Header>
        <IconWrapper>
          {icon ? (
            <MaskedIcon src={icon} size={30} color="var(--ink-900)" />
          ) : (
            <img src={GraduationCap} alt="" />
          )}
        </IconWrapper>

        <Number>{t(number)}</Number>
      </Header>

      <Title>{t(title)}</Title>

      <Description>{t(description)}</Description>

      <Divider />

      <Footer>
        <ResponseTime>
          {/* the colors need to be reviewed */}
          {/* <img src={Clock} alt="" /> */}
          {t(responseTime)}
          <MaskedIcon src={Clock} color="var(--gold-500)" size={16} />
        </ResponseTime>

        <Action onClick={onAction}>
          {t(actionLabel)}
          {/* <img src={ArrowLeft} alt="" /> */}
          <MaskedIcon src={ArrowLeft} color="var(--gold-700)" size={16} />
        </Action>
      </Footer>
    </Card>
  );
}

export default ServiceCard;
