import ScholarshipIcon from "../assets/icons/ServiceIcon/Scholarship.svg";
import CourseIcon from "../assets/icons/ServiceIcon/Course.svg";
import CertificateIcon from "../assets/icons/ServiceIcon/Certificate.svg";
import FinancialIcon from "../assets/icons/ServiceIcon/Financial.svg";
import LibraryIcon from "../assets/icons/ServiceIcon/Library.svg";
import ConsultationIcon from "../assets/icons/ServiceIcon/Consultation.svg";
import LetterIcon from "../assets/icons/ServiceIcon/Letter.svg";
import BookingIcon from "../assets/icons/ServiceIcon/Booking.svg";

export const SERVICE_ICONS_NAMES = Object.freeze({
  scholarship: "scholarship",
  training: "training",
  certificate: "certificate",
  financialAid: "financialAid",
  library: "library",
  consultation: "consultation",
  recommendation: "recommendation",
  booking: "booking",
});

const SERVICE_ICONS = {
  scholarship: ScholarshipIcon,
  training: CourseIcon,
  certificate: CertificateIcon,
  financialAid: FinancialIcon,
  library: LibraryIcon,
  consultation: ConsultationIcon,
  recommendation: LetterIcon,
  booking: BookingIcon,
};

export default SERVICE_ICONS;
