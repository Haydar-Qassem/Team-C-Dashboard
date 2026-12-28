import { useTranslation } from "react-i18next";
import Avatar from "../common/Avatar";

import {
  TimelineWrapper,
  TimelineBubble,
  TimelineContent,
  TimelineHeader,
  TimelineRole,
  TimelineName,
  TimelineTime,
  SystemMessage,
  TimelineLine,
} from "./styles";

function TimelineItem({
  variant = "system",
  name,
  role,
  initials,
  message,
  time,
}) {
  const { t } = useTranslation();

  if (variant === "system") {
    return (
      <TimelineWrapper $variant="system">
        <TimelineLine />

        <SystemMessage>
          {/* <span className="system-dot" /> */}
          <span>{message}</span>
          <span className="system-time">{time}</span>
        </SystemMessage>

        <TimelineLine />
      </TimelineWrapper>
    );
  }

  return (
    <TimelineWrapper $variant={variant}>
      <Avatar
        initials={initials}
        size="M"
        className={`timeline-avatar ${variant}`}
      />

      <TimelineContent $variant={variant}>
        <TimelineHeader>
          <TimelineName>{name}</TimelineName>
          {role && (
            <TimelineRole>
              {t(`requestDetails.timelineRoles.${role}`)}
            </TimelineRole>
          )}
        </TimelineHeader>

        <TimelineBubble $variant={variant}>{message}</TimelineBubble>

        <TimelineTime>{time}</TimelineTime>
      </TimelineContent>
    </TimelineWrapper>
  );
}

export default TimelineItem;
