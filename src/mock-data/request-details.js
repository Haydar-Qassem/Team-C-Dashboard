import { STATUS } from "../constants/Statuses";

export const requestDetails = [
  {
    id: "REQ-2041",
    status: STATUS.MORE_INFO,
    submittedAt: "12 ديسمبر 2026 · 10:30 ص",

    serviceName: "منحة التفوق الدراسي",

    member: {
      name: "أحمد محمد الخطيب",
      initials: "أخ",
      since: "مارس 2025",
      previousRequests: 5,
      email: "ahmad.k@mail.com",
      phone: "+963 944 123 456",
    },

    requestText:
      "أنا طالب في السنة الثانية بكلية الهندسة المعلوماتية بجامعة حمص، ومعدلي التراكمي 91%. أتقدم بطلب المنحة لتغطية رسوم الفصل الثاني، وأرفقت كشف العلامات وإثبات القيد.",

    attachments: [
      {
        id: 1,
        name: "كشف_العلامات_ف2.pdf",
        size: 1229,
        type: "PDF",
      },
      {
        id: 2,
        name: "إثبات_القيد.jpg",
        size: 850,
        type: "JPG",
      },
      {
        id: 3,
        name: "كشف_العلامات_ف1.pdf",
        size: 1126,
        type: "PDF",
      },
    ],

    details: {
      department: "قسم المنح والدعم",
      assignedTo: "سارة المحمد",
      responseTime: "10 أيام عمل",
      remainingTime: "6 أيام",
    },

    decisionReason:
      "نعتذر، المعدل التراكمي في كشف الفصل الثاني (82%) أقل من الحد الأدنى المطلوب (85%).",

    timeline: [
      {
        id: 1,
        variant: "system",
        message: "تم تقديم الطلب وإحالته إلى قسم المنح",
        time: "10 ديسمبر · 09:15 ص",
      },
      {
        id: 2,
        variant: "staff",
        name: "سارة المحمد",
        role: "staff",
        initials: "سم",
        message:
          "نرجو إرفاق كشف العلامات للفصل الأخير مختوماً من الكلية حتى نتمكن من استكمال دراسة الطلب.",
        time: "12 ديسمبر · 10:42 ص",
      },
      {
        id: 3,
        variant: "member",
        name: "أحمد الخطيب",
        role: "applicant",
        initials: "أخ",
        message:
          "تم إرفاق كشف العلامات للفصل الأخير مختوماً من الكلية. شكراً لكم.",
        time: "13 ديسمبر · 08:20 ص",
      },
    ],
  },

  {
    id: "REQ-2040",
    status: STATUS.APPROVED,
    submittedAt: "08 ديسمبر 2026 · 11:20 ص",
    decisionMaker: "سارة المحمد",
    decisionAt: "2026-12-10",

    serviceName: "منحة التفوق الدراسي",

    member: {
      name: "محمد خالد العلي",
      initials: "مع",
      since: "يناير 2025",
      previousRequests: 2,
      email: "mohammad@example.com",
      phone: "+963 933 123 456",
    },

    requestText:
      "أتقدم بطلب الحصول على منحة التفوق الدراسي بعد استيفاء شروط التقديم.",

    attachments: [],

    details: {
      department: "قسم المنح والدعم",
      assignedTo: "سارة المحمد",
      responseTime: "10 أيام عمل",
      remainingTime: "0 أيام",
    },

    decisionReason: "",

    timeline: [
      {
        id: 1,
        variant: "system",
        message: "تم تقديم الطلب",
        time: "08 ديسمبر · 11:20 ص",
      },
      {
        id: 2,
        variant: "staff",
        name: "سارة المحمد",
        role: "staff",
        initials: "سم",
        message: "تمت مراجعة الطلب والموافقة عليه.",
        time: "10 ديسمبر · 09:00 ص",
      },
    ],
  },

  {
    id: "REQ-2039",
    status: STATUS.PENDING,
    submittedAt: "15 ديسمبر 2026 · 09:00 ص",

    serviceName: "طلب إثبات قيد جامعي",

    member: {
      name: "علي أحمد حسن",
      initials: "عح",
      since: "أغسطس 2025",
      previousRequests: 1,
      email: "ali@example.com",
      phone: "+963 944 222 333",
    },

    requestText: "أرغب بالحصول على إثبات قيد جامعي للفصل الحالي.",

    attachments: [
      {
        id: 1,
        name: "الهوية الشخصية.pdf",
        size: 700,
        type: "PDF",
      },
    ],

    details: {
      department: "قسم شؤون الطلاب",
      assignedTo: "لم يتم التعيين",
      responseTime: "5 أيام عمل",
      remainingTime: "4 أيام",
    },

    decisionReason: "",

    timeline: [
      {
        id: 1,
        variant: "system",
        message: "تم تقديم الطلب بنجاح",
        time: "15 ديسمبر · 09:00 ص",
      },
    ],
  },
];

export const getRequestDetails = (id) => {
  const normalizedId = String(id ?? "").replace(/^#/, "");

  return (
    requestDetails.find((request) => request.id === normalizedId) ??
    requestDetails[0]
  );
};
