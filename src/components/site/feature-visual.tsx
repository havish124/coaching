"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  DotsSixVertical,
  Clock,
  Trophy,
  ChatCircleDots,
  ShieldCheck,
  ThumbsUp,
  VideoCamera,
  Microphone,
  Record,
  ChartLineUp,
  WarningCircle,
  ToggleLeft,
  ToggleRight,
  Buildings,
} from "@phosphor-icons/react/dist/ssr";
import type { FeatureItem } from "@/lib/features-data";

const panelShell =
  "rounded-3xl border border-border bg-card p-6 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.25)]";

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] as const },
  };
}

function LmsVisual() {
  const modules = [
    { name: "Mechanics — Newton's Laws", done: true },
    { name: "Thermodynamics Basics", done: true },
    { name: "Rotational Motion", done: false },
    { name: "Electrostatics", done: false },
  ];
  return (
    <div className={panelShell}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Course</p>
          <p className="text-sm font-semibold text-foreground">
            Physics · NEET 2026 Batch
          </p>
        </div>
        <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-medium text-accent-foreground">
          62% complete
        </span>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div className="h-full w-[62%] rounded-full bg-gradient-brand" />
      </div>
      <div className="mt-5 space-y-2.5">
        {modules.map((m, i) => (
          <motion.div
            key={m.name}
            {...fadeUp(i * 0.08)}
            className="flex items-center gap-3 rounded-xl border border-border bg-background/70 px-3.5 py-3"
          >
            <DotsSixVertical size={16} className="text-muted-foreground/50" />
            <CheckCircle
              size={18}
              weight={m.done ? "fill" : "regular"}
              className={m.done ? "text-[#10B981]" : "text-muted-foreground/40"}
            />
            <span
              className={`text-sm ${m.done ? "text-muted-foreground line-through" : "text-foreground"}`}
            >
              {m.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MockTestVisual() {
  return (
    <div className={`${panelShell} relative`}>
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-muted-foreground">
          Question 24 / 90
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-[#DC2626]/10 px-3 py-1 text-[11px] font-medium text-[#DC2626]">
          <Clock size={13} weight="bold" />
          12:45 remaining
        </span>
      </div>
      <p className="mt-5 text-sm font-medium leading-relaxed text-foreground">
        A particle moves in a circle of radius r with constant angular
        velocity ω. The magnitude of its centripetal acceleration is:
      </p>
      <div className="mt-4 space-y-2">
        {["ωr", "ω²r", "ω/r", "ω²/r"].map((opt, i) => (
          <div
            key={opt}
            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${
              i === 1
                ? "border-primary/40 bg-accent text-accent-foreground"
                : "border-border bg-background/70 text-foreground"
            }`}
          >
            <span
              className={`flex size-5 items-center justify-center rounded-full border text-[11px] font-semibold ${
                i === 1
                  ? "border-primary bg-primary text-white"
                  : "border-border text-muted-foreground"
              }`}
            >
              {String.fromCharCode(65 + i)}
            </span>
            {opt}
          </div>
        ))}
      </div>
      <motion.div
        {...fadeUp(0.2)}
        className="absolute -bottom-5 -right-4 w-40 rounded-2xl border border-border bg-card p-3 shadow-xl"
      >
        <div className="flex items-center gap-1.5 text-[#F59E0B]">
          <Trophy size={16} weight="fill" />
          <span className="text-[11px] font-semibold text-foreground">
            Rank 128
          </span>
        </div>
        <p className="mt-1 text-[10px] text-muted-foreground">
          96.4th percentile
        </p>
      </motion.div>
    </div>
  );
}

function ForumVisual() {
  return (
    <div className={panelShell}>
      <div className="rounded-2xl border border-border bg-background/70 p-4">
        <p className="text-xs font-medium text-muted-foreground">
          Organic Chemistry · Doubt
        </p>
        <p className="mt-1.5 text-sm text-foreground">
          Why does SN1 favor a more stable carbocation intermediate?
        </p>
      </div>
      <motion.div
        {...fadeUp(0.1)}
        className="mt-4 rounded-2xl border border-primary/25 bg-accent p-4"
      >
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-full bg-gradient-brand text-white">
            <ShieldCheck size={13} weight="fill" />
          </span>
          <span className="text-xs font-semibold text-accent-foreground">
            Faculty verified answer
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-foreground/90">
          Because the rate-determining step forms a carbocation — the more
          stable it is (3° &gt; 2° &gt; 1°), the lower the activation energy...
        </p>
        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <ThumbsUp size={14} weight="fill" className="text-primary" />
            84
          </span>
          <span className="flex items-center gap-1">
            <ChatCircleDots size={14} />6 replies
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function LiveClassVisual() {
  return (
    <div className={panelShell}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 text-[11px] font-semibold text-red-600">
          <Record size={12} weight="fill" />
          LIVE
        </span>
        <span className="text-[11px] text-muted-foreground">
          312 attending
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="col-span-2 flex aspect-video items-center justify-center rounded-xl bg-gradient-brand text-white">
          <VideoCamera size={30} weight="fill" className="opacity-90" />
        </div>
        <div className="grid grid-rows-2 gap-2">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex items-center justify-center rounded-xl bg-secondary text-muted-foreground"
            >
              <Microphone size={16} />
            </div>
          ))}
        </div>
      </div>
      <motion.div
        {...fadeUp(0.15)}
        className="mt-4 rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-xs text-muted-foreground"
      >
        <span className="font-semibold text-foreground">Faculty:</span>{" "}
        &ldquo;Let&rsquo;s look at the torque equation once more...&rdquo;
      </motion.div>
    </div>
  );
}

function AnalyticsVisual() {
  const points = [20, 45, 30, 60, 50, 75, 65, 88];
  return (
    <div className={panelShell}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-foreground">
          Batch performance — last 8 weeks
        </p>
        <span className="rounded-full bg-[#10B981]/10 px-3 py-1 text-[11px] font-medium text-[#059669]">
          Trending up
        </span>
      </div>
      <svg viewBox="0 0 320 120" className="mt-5 h-28 w-full">
        <polyline
          fill="none"
          stroke="url(#analytics-line)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points
            .map((p, i) => `${(i * 320) / (points.length - 1)},${120 - p}`)
            .join(" ")}
        />
        <defs>
          <linearGradient id="analytics-line" x1="0" y1="0" x2="320" y2="0">
            <stop stopColor="#4F46E5" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>
      <motion.div
        {...fadeUp(0.1)}
        className="mt-4 flex items-center gap-3 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3.5 py-3"
      >
        <WarningCircle size={20} weight="fill" className="text-[#D97706]" />
        <p className="text-xs text-foreground">
          <span className="font-semibold">3 students</span> flagged at-risk —
          attendance dropped below 70%
        </p>
      </motion.div>
    </div>
  );
}

function AdminVisual() {
  const rows = [
    { label: "Automated fee reminders", on: true },
    { label: "Staff attendance sync", on: true },
    { label: "Multi-branch reporting", on: false },
  ];
  return (
    <div className={panelShell}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-foreground">
          Operations settings
        </p>
        <span className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-[11px] text-muted-foreground">
          <Buildings size={13} />3 branches synced
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {rows.map((row, i) => (
          <motion.div
            key={row.label}
            {...fadeUp(i * 0.08)}
            className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-3.5 py-3"
          >
            <span className="text-sm text-foreground">{row.label}</span>
            {row.on ? (
              <ToggleRight size={26} weight="fill" className="text-primary" />
            ) : (
              <ToggleLeft size={26} className="text-muted-foreground/50" />
            )}
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-background/70 px-3.5 py-3">
        <ChartLineUp size={16} className="text-primary" />
        <span className="text-xs text-muted-foreground">
          $184,000 collected this month across all branches
        </span>
      </div>
    </div>
  );
}

const visuals: Record<FeatureItem["id"], React.ComponentType> = {
  lms: LmsVisual,
  "mock-tests": MockTestVisual,
  forum: ForumVisual,
  "live-classes": LiveClassVisual,
  analytics: AnalyticsVisual,
  admin: AdminVisual,
};

export function FeatureVisual({ id }: { id: string }) {
  const Visual = visuals[id as FeatureItem["id"]];
  if (!Visual) return null;
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-brand opacity-[0.08] blur-2xl"
      />
      <Visual />
    </div>
  );
}
