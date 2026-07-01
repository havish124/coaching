export const plans = [
  {
    name: "Starter",
    description: "For single-location coaching centers getting off spreadsheets.",
    monthly: 199,
    annual: 159,
    highlighted: false,
    cta: "Start free trial",
    limits: "Up to 500 students · 1 branch",
    features: [
      "Full LMS: courses, batches, content",
      "Mock test platform with scorecards",
      "Discussion forum",
      "Basic performance analytics",
      "Email support",
    ],
  },
  {
    name: "Growth",
    description: "For multi-batch institutes running live classes at scale.",
    monthly: 499,
    annual: 399,
    highlighted: true,
    cta: "Book a demo",
    limits: "Up to 2,500 students · 5 branches",
    features: [
      "Everything in Starter",
      "Live classes with native Zoom integration",
      "Advanced analytics & at-risk alerts",
      "Fee collection & admin tools",
      "Priority support with 4hr response SLA",
    ],
  },
  {
    name: "Enterprise",
    description: "For training academies and institute groups operating at scale.",
    monthly: null,
    annual: null,
    highlighted: false,
    cta: "Contact sales",
    limits: "Unlimited students · unlimited branches",
    features: [
      "Everything in Growth",
      "Multi-branch centralized reporting",
      "SSO & advanced role permissions",
      "Dedicated onboarding & account manager",
      "Custom SLA & uptime guarantee",
    ],
  },
];

export const comparisonRows = [
  { label: "Students included", starter: "500", growth: "2,500", enterprise: "Unlimited" },
  { label: "Branches", starter: "1", growth: "5", enterprise: "Unlimited" },
  { label: "Mock test engine", starter: true, growth: true, enterprise: true },
  { label: "Discussion forum", starter: true, growth: true, enterprise: true },
  { label: "Live classes (Zoom)", starter: false, growth: true, enterprise: true },
  { label: "Performance analytics", starter: "Basic", growth: "Advanced", enterprise: "Advanced" },
  { label: "Admin & fee tools", starter: false, growth: true, enterprise: true },
  { label: "SSO & role permissions", starter: false, growth: false, enterprise: true },
  { label: "Dedicated account manager", starter: false, growth: false, enterprise: true },
  { label: "Support SLA", starter: "Email", growth: "4hr priority", enterprise: "Custom" },
];

export const faqs = [
  {
    question: "Do you offer a free trial?",
    answer:
      "Yes — Starter and Growth plans include a 14-day free trial with full feature access. No credit card required to start.",
  },
  {
    question: "What happens if we exceed our student limit?",
    answer:
      "We'll notify you before you hit your plan's limit and help you move to the right tier. You're never cut off mid-cycle.",
  },
  {
    question: "Can we migrate existing student and course data?",
    answer:
      "Yes. Our onboarding team helps import existing student records, course content, and historical test data from spreadsheets or other platforms at no extra cost on Growth and Enterprise plans.",
  },
  {
    question: "Is Zoom required for live classes?",
    answer:
      "Live classes are built on native Zoom integration, so you'll need a Zoom account. We handle the scheduling, attendance, and recording sync automatically.",
  },
  {
    question: "How is pricing calculated for multi-branch institutes?",
    answer:
      "Growth and Enterprise plans price by total students and branches across your organization, with centralized billing and reporting across all locations.",
  },
];
