"use client";

import React, { useEffect, useState } from "react";
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Database,
  Layers,
  Rocket,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
  Workflow,
} from "lucide-react";

interface SectionPersona {
  badge: string;
  greeting: string;
  processLabel: string;
  listeningLine: string;
  completeLine: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SECTION_PERSONAS: Record<number, SectionPersona> = {
  1: {
    badge: "Step 1 · Identity",
    greeting: "Hi! I'm your NewSystem Architect. Let's start with your business identity — what should we call it and what do you sell?",
    processLabel: "Discovering Business Profile",
    listeningLine: "Got it — capturing your business identity…",
    completeLine: "Awesome profile! Ready to talk about your goals.",
    accent: "#12C9F5",
    icon: Building2,
  },
  2: {
    badge: "Step 2 · Objectives",
    greeting: "Now tell me what's slowing your team down today. What results do you want in the next 3–12 months?",
    processLabel: "Mapping Goals & Pain Points",
    listeningLine: "Noting those bottlenecks so we solve them first…",
    completeLine: "Clear goals locked in! Next up: how work flows.",
    accent: "#005BFF",
    icon: Target,
  },
  3: {
    badge: "Step 3 · Processes",
    greeting: "Walk me through a typical customer order from start to finish — which steps are still manual?",
    processLabel: "Tracing End-to-End Workflows",
    listeningLine: "Drawing your workflow steps in my head…",
    completeLine: "Great process map! Let's meet your team next.",
    accent: "#6366F1",
    icon: Workflow,
  },
  4: {
    badge: "Step 4 · Team & Roles",
    greeting: "Who will actually log in every day? Tell me their roles and who gets to edit or approve records.",
    processLabel: "Designing Roles & Permissions",
    listeningLine: "Building your role & permission matrix…",
    completeLine: "Team structure looks solid! Now the fun part: features.",
    accent: "#12C9F5",
    icon: Users,
  },
  5: {
    badge: "Step 5 · Features",
    greeting: "Pick the must-have features for Day 1 — and tell me what dashboards, alerts, or approvals you need.",
    processLabel: "Selecting System Modules",
    listeningLine: "Adding those capabilities to your blueprint…",
    completeLine: "Nice feature set! Let's check your existing data.",
    accent: "#005BFF",
    icon: Layers,
  },
  6: {
    badge: "Step 6 · Data & Docs",
    greeting: "Are you tracking things in Excel, Google Sheets, or PDFs today? Let's make sure no history is lost.",
    processLabel: "Auditing Data & Documents",
    listeningLine: "Planning smooth imports & document templates…",
    completeLine: "Data inventory captured! Let's talk tools & AI.",
    accent: "#6366F1",
    icon: Database,
  },
  7: {
    badge: "Step 7 · Integrations & AI",
    greeting: "Which apps do you already use — WhatsApp, email, payments, accounting? Want an AI assistant inside too?",
    processLabel: "Connecting Tools & AI",
    listeningLine: "Wiring up your integration & AI preferences…",
    completeLine: "Connected! Now let's check devices & access.",
    accent: "#12C9F5",
    icon: Cpu,
  },
  8: {
    badge: "Step 8 · Devices",
    greeting: "Will your team use laptops, tablets at the counter, or phones? Do you need offline mode or multiple languages?",
    processLabel: "Sizing Devices & Access",
    listeningLine: "Tailoring layout for your team's screens…",
    completeLine: "Access plan ready! Almost done — let's secure it.",
    accent: "#005BFF",
    icon: Smartphone,
  },
  9: {
    badge: "Step 9 · Security",
    greeting: "Which data is strictly confidential, and who can see it? Don't worry — you can keep my recommended defaults.",
    processLabel: "Hardening Security & Audit",
    listeningLine: "Applying privacy, audit & retention guardrails…",
    completeLine: "Locked down! One last section on preferences.",
    accent: "#10B981",
    icon: ShieldCheck,
  },
  10: {
    badge: "Step 10 · Preferences",
    greeting: "Final stretch! Share your domain, hosting preference, and target timeline — leave technical defaults if unsure.",
    processLabel: "Setting Launch Preferences",
    listeningLine: "Finalizing your architecture preferences…",
    completeLine: "All 10 sections complete! Click Review to inspect.",
    accent: "#6366F1",
    icon: Rocket,
  },
  11: {
    badge: "Review · Ready",
    greeting: "Everything is organized! Double-check any section you'd like to refine, then let's run your AI Business Analysis.",
    processLabel: "Ready for AI Analysis",
    listeningLine: "Standing by to generate your analysis…",
    completeLine: "Ready whenever you are!",
    accent: "#10B981",
    icon: ClipboardCheck,
  },
};

export interface IntakeInterviewerAvatarProps {
  sectionNumber: number;
  sectionDone: number;
  sectionTotal: number;
  activeQuestionCode?: string | null;
  activeQuestionPrompt?: string | null;
  isTyping?: boolean;
  saveState: "idle" | "saving" | "saved" | "error";
}

export function IntakeInterviewerAvatar({
  sectionNumber,
  sectionDone,
  sectionTotal,
  activeQuestionCode,
  activeQuestionPrompt,
  isTyping = false,
  saveState,
}: IntakeInterviewerAvatarProps) {
  const persona = SECTION_PERSONAS[sectionNumber] || SECTION_PERSONAS[1];
  const ProcessIcon = persona.icon;
  const isSectionComplete = sectionTotal > 0 && sectionDone >= sectionTotal;

  // Trigger a short "speaking" mouth animation when switching section or focusing a new question
  const [speaking, setSpeaking] = useState(true);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    setSpeaking(true);
    setPulseKey((k) => k + 1);
    const t = setTimeout(() => setSpeaking(false), 3200);
    return () => clearTimeout(t);
  }, [sectionNumber, activeQuestionCode]);

  const activeMessage = isTyping
    ? persona.listeningLine
    : activeQuestionPrompt && sectionNumber !== 11
    ? activeQuestionPrompt
    : isSectionComplete
    ? persona.completeLine
    : persona.greeting;

  const statusText = isTyping
    ? "Listening…"
    : saveState === "saving"
    ? "Saving note…"
    : saveState === "saved"
    ? "Saved"
    : speaking
    ? "Asking…"
    : isSectionComplete
    ? "Section complete!"
    : "Ready";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-navy p-4 text-white shadow-lg">
      {/* Subtle ambient glow matching current section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl transition-colors duration-500"
        style={{ backgroundColor: persona.accent }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-brand-blue opacity-20 blur-2xl"
      />

      {/* Top process badge */}
      <div className="relative flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-cyan">
          <ProcessIcon className="h-3 w-3" />
          {persona.badge}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-300">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isTyping
                ? "animate-ping bg-emerald-400"
                : speaking
                ? "animate-pulse bg-brand-cyan"
                : "bg-emerald-400"
            }`}
          />
          {statusText}
        </span>
      </div>

      {/* Animated Avatar Stage */}
      <div className="relative mt-3 flex items-center gap-3.5 lg:flex-col lg:items-center lg:text-center">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center lg:h-28 lg:w-28">
          {/* Orbiting ring */}
          <svg
            viewBox="0 0 120 120"
            className="ns-avatar-orbit absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke={persona.accent}
              strokeOpacity="0.3"
              strokeWidth="1.5"
              strokeDasharray="10 8"
            />
            <circle cx="60" cy="8" r="3.5" fill={persona.accent} />
            <circle cx="108" cy="78" r="2.2" fill="#FFFFFF" fillOpacity="0.7" />
          </svg>

          {/* Floating AI Guide Character */}
          <svg
            viewBox="0 0 100 100"
            className={`h-20 w-20 lg:h-24 lg:w-24 ${
              isTyping ? "ns-avatar-listen" : "ns-avatar-float"
            }`}
            role="img"
            aria-label={`NewSystem AI guide asking about ${persona.processLabel}`}
          >
            <defs>
              <linearGradient id="nsHeadGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="nsVisorGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#082F49" />
                <stop offset="100%" stopColor="#0B1730" />
              </linearGradient>
            </defs>

            {/* Antenna */}
            <line x1="50" y1="14" x2="50" y2="25" stroke={persona.accent} strokeWidth="2.5" strokeLinecap="round" />
            <circle
              cx="50"
              cy="12"
              r="4"
              fill={persona.accent}
              className={speaking || isTyping ? "ns-avatar-beacon" : ""}
            />

            {/* Side earpieces / headset */}
            <rect x="13" y="42" width="7" height="20" rx="3.5" fill="#334155" stroke={persona.accent} strokeWidth="1" />
            <rect x="80" y="42" width="7" height="20" rx="3.5" fill="#334155" stroke={persona.accent} strokeWidth="1" />

            {/* Head shell */}
            <rect
              x="20"
              y="24"
              width="60"
              height="52"
              rx="20"
              fill="url(#nsHeadGrad)"
              stroke={persona.accent}
              strokeOpacity="0.75"
              strokeWidth="2"
            />

            {/* Face visor */}
            <rect x="27" y="33" width="46" height="34" rx="13" fill="url(#nsVisorGrad)" />

            {/* Eyes (blink + slight look-right toward questions while listening) */}
            <g className="ns-avatar-eyes" transform={isTyping ? "translate(2.5, 0)" : "translate(0, 0)"}>
              {isSectionComplete ? (
                <>
                  <path d="M 35 47 Q 40 42 45 47" fill="none" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 55 47 Q 60 42 65 47" fill="none" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <rect x="35" y="42" width="9" height="10" rx="4.5" fill={persona.accent} />
                  <circle cx="38" cy="45" r="1.7" fill="#FFFFFF" />
                  <rect x="56" y="42" width="9" height="10" rx="4.5" fill={persona.accent} />
                  <circle cx="59" cy="45" r="1.7" fill="#FFFFFF" />
                </>
              )}
            </g>

            {/* Speaking waveform mouth vs gentle smile */}
            {speaking && !isTyping ? (
              <g transform="translate(38, 56)">
                <rect x="0" y="0" width="3" height="6" rx="1.5" fill="#12C9F5" className="ns-wave-1" />
                <rect x="5" y="0" width="3" height="6" rx="1.5" fill="#FFFFFF" className="ns-wave-2" />
                <rect x="10" y="0" width="3" height="6" rx="1.5" fill="#12C9F5" className="ns-wave-3" />
                <rect x="15" y="0" width="3" height="6" rx="1.5" fill="#FFFFFF" className="ns-wave-2" />
                <rect x="20" y="0" width="3" height="6" rx="1.5" fill="#12C9F5" className="ns-wave-1" />
              </g>
            ) : isTyping ? (
              <g transform="translate(42, 58)">
                <circle cx="2" cy="1.5" r="1.8" fill="#34D399" className="ns-dot-1" />
                <circle cx="8" cy="1.5" r="1.8" fill="#34D399" className="ns-dot-2" />
                <circle cx="14" cy="1.5" r="1.8" fill="#34D399" className="ns-dot-3" />
              </g>
            ) : (
              <path
                d="M 42 57 Q 50 63 58 57"
                fill="none"
                stroke="#12C9F5"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )}

            {/* Little floating notepad/process indicator badge on shoulder */}
            <circle cx="76" cy="74" r="10" fill="#005BFF" stroke="#0B1730" strokeWidth="2.5" />
            <text
              x="76"
              y="77.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="bold"
              fontFamily="monospace"
            >
              {sectionNumber === 11 ? "✓" : `S${sectionNumber}`}
            </text>
          </svg>
        </div>

        {/* Speech Bubble */}
        <div className="min-w-0 flex-1 lg:w-full">
          <div
            key={pulseKey}
            className="ns-bubble-in relative rounded-xl border border-white/15 bg-white/[0.08] p-3 text-left backdrop-blur-sm"
          >
            {/* Pointer arrow pointing up on desktop, left on mobile */}
            <div
              aria-hidden="true"
              className="absolute -left-1.5 top-5 h-3 w-3 rotate-45 border-b border-l border-white/15 bg-[#152445] lg:-top-1.5 lg:left-1/2 lg:-translate-x-1/2 lg:border-b-0 lg:border-l lg:border-t"
            />
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-cyan">
                {activeQuestionCode && sectionNumber !== 11
                  ? `Asking ${activeQuestionCode}`
                  : persona.processLabel}
              </span>
              {isSectionComplete && sectionNumber !== 11 && (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              )}
            </div>
            <p className="text-xs leading-relaxed text-slate-100">{activeMessage}</p>
          </div>
        </div>
      </div>

      {/* Mini process progress strip */}
      <div className="relative mt-3 flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <div
            key={n}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              n < sectionNumber
                ? "bg-emerald-400"
                : n === sectionNumber
                ? "bg-brand-cyan"
                : "bg-white/15"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
