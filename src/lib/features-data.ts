export type FeatureItem = {
  id: string;
  icon:
    | "BookOpen"
    | "ListChecks"
    | "ChatCircleDots"
    | "VideoCamera"
    | "ChartLineUp"
    | "SlidersHorizontal";
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  stat: { value: string; label: string };
};

export const features: FeatureItem[] = [
  {
    id: "lms",
    icon: "BookOpen",
    title: "Learning Management System",
    tagline: "Every course, batch, and student in one place",
    description:
      "Organize your entire academic operation — courses, batches, timetables, study material, and student records — in a single structured workspace built for how coaching institutes actually run.",
    bullets: [
      "Drag-and-drop course & curriculum builder with modules, chapters, and content",
      "Batch management with auto-scheduling, capacity limits, and section transfers",
      "Centralized content library — notes, PDFs, video lectures, and assignments",
      "Role-based access for faculty, coordinators, and students",
    ],
    stat: { value: "40%", label: "less time spent on manual admin work" },
  },
  {
    id: "mock-tests",
    icon: "ListChecks",
    title: "Mock Test Platform",
    tagline: "Exam-grade testing for competitive exam prep",
    description:
      "Run full-scale mock exams with proctoring-ready infrastructure, instant scoring, and detailed rank analysis so students know exactly where they stand before the real exam.",
    bullets: [
      "Question bank with tagging by topic, difficulty, and exam pattern",
      "Timed tests with sectional negative marking and auto-submit",
      "Instant scorecards with percentile, rank, and topic-wise breakdown",
      "Bulk test scheduling across hundreds of batches simultaneously",
    ],
    stat: { value: "2.1M+", label: "mock tests delivered on the platform" },
  },
  {
    id: "forum",
    icon: "ChatCircleDots",
    title: "Discussion Forum",
    tagline: "Doubt-solving that doesn't wait for office hours",
    description:
      "Give students a structured space to ask questions, get faculty-verified answers, and learn from each other — instead of doubts piling up in scattered chat groups.",
    bullets: [
      "Threaded Q&A tagged by subject, chapter, and batch",
      "Faculty verification badges so students trust the right answers",
      "Upvoting surfaces the most useful explanations to the top",
      "Searchable archive turns every answered doubt into reusable content",
    ],
    stat: { value: "4 min", label: "average faculty response time" },
  },
  {
    id: "live-classes",
    icon: "VideoCamera",
    title: "Live Classes via Zoom",
    tagline: "Native Zoom integration, zero extra tooling",
    description:
      "Schedule, launch, and record live classes directly from the platform. Attendance, recordings, and engagement data sync back automatically — no manual reconciliation.",
    bullets: [
      "One-click Zoom scheduling synced to batch timetables",
      "Automatic attendance capture tied to student profiles",
      "Recordings auto-published to the course library after class",
      "Live polls and hand-raise data feed into engagement analytics",
    ],
    stat: { value: "99.9%", label: "live class uptime SLA" },
  },
  {
    id: "analytics",
    icon: "ChartLineUp",
    title: "Performance Analytics",
    tagline: "See risk before it becomes attrition",
    description:
      "Track attendance, test scores, and engagement trends per student, batch, or center — so faculty and management can intervene early instead of reacting to results.",
    bullets: [
      "Individual student performance timelines across all tests",
      "Batch and center-level comparison dashboards for management",
      "Automated at-risk alerts for falling attendance or scores",
      "Exportable reports for parent-teacher meetings and reviews",
    ],
    stat: { value: "31%", label: "improvement in at-risk student retention" },
  },
  {
    id: "admin",
    icon: "SlidersHorizontal",
    title: "Admin Tools",
    tagline: "Run every center like a modern operation",
    description:
      "Fees, staff, multi-branch operations, and compliance — the operational backbone that lets institutes scale from one center to a hundred without losing control.",
    bullets: [
      "Fee collection, invoicing, and payment reminders built in",
      "Multi-branch management with centralized oversight",
      "Staff roles, permissions, and payroll-ready attendance logs",
      "Audit logs and data export for compliance and reporting",
    ],
    stat: { value: "500+", label: "institutes running on Academiq" },
  },
];
