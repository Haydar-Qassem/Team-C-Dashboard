import TopBarSection from "../home/components/topbar";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

// we should use svgs in assets instead of those
import { FiCalendar } from "react-icons/fi";

import MailIcon from "../../assets/icons/mail.svg";
import PhoneIcon from "../../assets/icons/phone.svg";

import AppTemplate from "../../components/app-template";
import Avatar from "../../components/common/Avatar";
import StatusBadge from "../../components/common/StatusBadge";

import TimelineItem from "../../components/TimelineItem";
import FileChip from "../../components/common/FileChip";
import DecisionModal from "../../components/modals/edit-decision-modal";
import RejectDecisionModal from "../../components/modals/reject-decision-modal";
import DecisionPanel from "../../components/decision-panel";

import { STATUS } from "../../constants/Statuses";
import {
  requestDetails,
  getRequestDetails,
} from "../../mock-data/request-details";
import { downloadMockAttachment } from "../../helpers/mock-attachment-download";

import {
  RequestDetailsPage,
  PageContent,
  RequestHeading,
  RequestLayout,
  MainColumn,
  SideColumn,
  Card,
  CardTitle,
  MemberCard,
  MemberInfo,
  MemberContact,
  RequestText,
  Attachments,
  TimelineList,
  InfoList,
  InfoRow,
} from "./styles";
import MaskedIcon from "../../components/common/masked-icon";

const decisionStatusMap = {
  approved: STATUS.APPROVED,
  rejected: STATUS.REJECTED,
  moreInfo: STATUS.MORE_INFO,
};

const statusDecisionMap = {
  [STATUS.APPROVED]: "approved",
  [STATUS.REJECTED]: "rejected",
  [STATUS.MORE_INFO]: "moreInfo",
  [STATUS.PENDING]: "approved",
};

const getLocalDate = () => {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
};

const getDecisionMaker = (request) => {
  if (request.decisionMaker) return request.decisionMaker;
  if (request.details.assignedTo !== "لم يتم التعيين") {
    return request.details.assignedTo;
  }

  for (let index = request.timeline.length - 1; index >= 0; index -= 1) {
    const item = request.timeline[index];
    if (item.variant === "staff" && item.name) return item.name;
  }

  return "";
};

const RequestDetails = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();

  const initialRequest = getRequestDetails(id);

  const [request, setRequest] = useState(initialRequest);

  const [selectedDecision, setSelectedDecision] = useState(
    statusDecisionMap[initialRequest.status],
  );

  const [decisionReason, setDecisionReason] = useState(
    initialRequest.decisionReason || "",
  );

  const [modalMode, setModalMode] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [downloadError, setDownloadError] = useState("");

  useEffect(() => {
    const nextRequest = getRequestDetails(id);

    setRequest(nextRequest);
    setSelectedDecision(statusDecisionMap[nextRequest.status]);
    setDecisionReason(nextRequest.decisionReason || "");
    setModalMode(null);
  }, [id]);

  const language = i18n.resolvedLanguage || i18n.language;

  const toggleLanguage = () => {
    i18n.changeLanguage(language === "ar" ? "en" : "ar");
  };

  const handleAttachmentDownload = (file) => {
    setDownloadError("");

    try {
      downloadMockAttachment(file);
    } catch (error) {
      console.error("Unable to download mock attachment", error);
      setDownloadError(t("requestDetails.fileDownloadError"));
    }
  };

  const updateRequestStatus = (nextStatus, reason = decisionReason) => {
    setRequest((current) => {
      const decision = {
        status: nextStatus,
        decisionReason: reason,
        decisionMaker: getDecisionMaker(current),
        decisionAt: getLocalDate(),
      };

      return { ...current, ...decision };
    });

    setDecisionReason(reason);
    console.log(`status changed to ${nextStatus}`);

    setModalMode(null);
  };

  const openEditModal = () => {
    setSelectedDecision(statusDecisionMap[request.status] || "approved");

    setDecisionReason(request.decisionReason || "");

    setModalMode("edit");
  };

  const handleDecisionConfirm = () => {
    if (selectedDecision === "rejected") {
      setModalMode("reject-confirm");
      return;
    }

    updateRequestStatus(decisionStatusMap[selectedDecision], decisionReason);
  };

  const handleDecisionSubmit = () => {
    handleDecisionConfirm();
  };

  const pendingCount = requestDetails.filter(
    (item) => item.status === STATUS.PENDING,
  ).length;

  return (
    <AppTemplate pageTitle={t("requestDetails.pageTitle")}>
      <TopBarSection
        title={t("requestDetails.heading", { id: request.id })}
        subtitle={t("requestDetails.breadcrumb", { id: request.id })}
        language={language}
        // direction={i18n.dir()}
        onToggleLanguage={toggleLanguage}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        pendingCount={pendingCount}
        onStatusFilterChange={() => {}}
        t={t}
      />
      <RequestDetailsPage dir={i18n.dir()}>
        <div className="container">
          <PageContent>
            <RequestHeading>
              <div className="request-title">
                <h2>{request.serviceName}</h2>
                <StatusBadge status={request.status} />
              </div>

              <div className="submitted-date">
                <span>
                  {t("requestDetails.submittedAt", {
                    date: request.submittedAt,
                  })}
                </span>
                <FiCalendar />
              </div>
            </RequestHeading>

            <RequestLayout>
              {/* Main content */}

              <MainColumn>
                {/* Member information */}

                <MemberCard>
                  <MemberContact>
                    <div>
                      <MaskedIcon
                        src={MailIcon}
                        size={16}
                        color="var(--gold-600)"
                      />
                      <span>{request.member.email}</span>
                    </div>

                    <div>
                      <MaskedIcon
                        src={PhoneIcon}
                        size={16}
                        color="var(--gold-600)"
                      />
                      <span>{request.member.phone}</span>
                    </div>
                  </MemberContact>
                  <MemberInfo>
                    <span className="eyebrow">
                      {t("requestDetails.beneficiary")}
                    </span>

                    <h3>{request.member.name}</h3>

                    <p>
                      {t("requestDetails.memberSince", {
                        date: request.member.since,
                        count: request.member.previousRequests,
                      })}
                    </p>
                  </MemberInfo>

                  <Avatar initials={request.member.initials} size="L" />
                </MemberCard>

                {/* Request content */}

                <Card className="request-text-card">
                  <CardTitle>{t("requestDetails.requestText")}</CardTitle>

                  <RequestText>{request.requestText}</RequestText>

                  {request.attachments.length > 0 && (
                    <Attachments>
                      {request.attachments.map((file) => (
                        <FileChip
                          key={file.id}
                          fileName={file.name}
                          fileSize={file.size}
                          fileType={file.type}
                          status="download"
                          onDownload={() => handleAttachmentDownload(file)}
                        />
                      ))}
                    </Attachments>
                  )}
                  {downloadError && <p role="alert">{downloadError}</p>}
                </Card>

                {/* Timeline */}

                <Card className="timeline-card">
                  <CardTitle>{t("requestDetails.timeline")}</CardTitle>

                  <TimelineList>
                    {request.timeline.map((item) => (
                      <TimelineItem
                        key={item.id}
                        variant={item.variant}
                        name={item.name}
                        role={item.role}
                        initials={item.initials}
                        message={item.message}
                        time={item.time}
                      />
                    ))}
                  </TimelineList>
                </Card>
              </MainColumn>

              {/* Side content */}

              <SideColumn>
                {/* Decision panel */}

                <DecisionPanel
                  status={request.status}
                  decisionMaker={getDecisionMaker(request)}
                  decisionAt={request.decisionAt}
                  selectedDecision={selectedDecision}
                  onDecisionChange={setSelectedDecision}
                  reason={decisionReason}
                  onReasonChange={setDecisionReason}
                  onSubmit={handleDecisionSubmit}
                  onEdit={openEditModal}
                />

                {/* Request information */}

                <Card>
                  <CardTitle>
                    {t("requestDetails.requestInformation")}
                  </CardTitle>

                  <InfoList>
                    <InfoRow>
                      <span>{t("requestDetails.service")}</span>
                      <strong>{request.serviceName}</strong>
                    </InfoRow>

                    <InfoRow>
                      <span>{t("requestDetails.department")}</span>
                      <strong>{request.details.department}</strong>
                    </InfoRow>

                    <InfoRow>
                      <span>{t("requestDetails.assignedTo")}</span>
                      <strong>{request.details.assignedTo}</strong>
                    </InfoRow>

                    <InfoRow>
                      <span>{t("requestDetails.responseTime")}</span>
                      <strong>{request.details.responseTime}</strong>
                    </InfoRow>

                    <InfoRow>
                      <span>{t("requestDetails.remainingTime")}</span>

                      <strong className="remaining-time">
                        {request.details.remainingTime}
                      </strong>
                    </InfoRow>
                  </InfoList>
                </Card>
              </SideColumn>
            </RequestLayout>
          </PageContent>

          {modalMode === "edit" && (
            <DecisionModal
              selectedDecision={selectedDecision}
              onDecisionChange={setSelectedDecision}
              reason={decisionReason}
              onReasonChange={setDecisionReason}
              onConfirm={handleDecisionConfirm}
              onClose={() => setModalMode(null)}
            />
          )}
          {modalMode === "reject-confirm" && (
            <RejectDecisionModal
              applicantName={request.member.name}
              reason={decisionReason}
              onConfirm={() =>
                updateRequestStatus(
                  decisionStatusMap.rejected,
                  decisionReason,
                )
              }
              onClose={() => setModalMode(null)}
            />
          )}
        </div>
      </RequestDetailsPage>
    </AppTemplate>
  );
};

export default RequestDetails;
