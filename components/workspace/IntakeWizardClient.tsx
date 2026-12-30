"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  FileUp,
  HelpCircle,
  Loader2,
  Save,
  Sparkles,
} from "lucide-react";
import {
  AnswerMap,
  INTAKE_QUESTIONS,
  INTAKE_SECTIONS,
  formatAnswerForDisplay,
  getQuestionsBySection,
  isQuestionVisible,
} from "@/lib/intake/questions";
import { isAnswered } from "@/lib/security/sanitize";
import { IntakeInterviewerAvatar } from "./IntakeInterviewerAvatar";

export function IntakeWizardClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [section, setSection] = useState(1); // 1..10, or 11 = Review
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [skipped, setSkipped] = useState<Record<number, boolean>>({});
  const [customIndustry, setCustomIndustry] = useState("");
  const [loading, setLoading] = useState(true);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [activeQ, setActiveQ] = useState<{ code: string; prompt: string } | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef<Set<number>>(new Set());
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/projects/${projectId}/intake`);
        if (res.status === 401) {
          router.push("/login?workspace=1");
          return;
        }
        const data = await res.json();
        if (active && res.ok) {
          setAnswers(data.answers || {});
          setSkipped(data.skipped || {});
          setCustomIndustry(data.project?.customIndustry || "");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [projectId, router]);

  const flushSave = useCallback(
    async (
      nextAnswers: AnswerMap,
      nextSkipped: Record<number, boolean>,
      nextCustom?: string
    ) => {
      const nums = Array.from(pendingRef.current);
      if (nums.length === 0 && nextCustom === undefined) return;
      pendingRef.current.clear();
      setSaveState("saving");
      try {
        const res = await fetch(`/api/projects/${projectId}/intake`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            responses: nums.map((n) => ({
              questionNumber: n,
              answerValue: nextAnswers[n] ?? "",
              skipped: Boolean(nextSkipped[n]),
            })),
            ...(nextCustom !== undefined ? { customIndustry: nextCustom } : {}),
          }),
        });
        setSaveState(res.ok ? "saved" : "error");
      } catch {
        setSaveState("error");
      }
    },
    [projectId]
  );

  const scheduleSave = useCallback(
    (nextAnswers: AnswerMap, nextSkipped: Record<number, boolean>, nextCustom?: string) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        flushSave(nextAnswers, nextSkipped, nextCustom);
      }, 650);
    },
    [flushSave]
  );

  const updateAnswer = (qNum: number, value: unknown) => {
    const nextA = { ...answers, [qNum]: value };
    const nextS = { ...skipped, [qNum]: false };
    setAnswers(nextA);
    setSkipped(nextS);
    pendingRef.current.add(qNum);
    setSaveState("idle");
    setIsTyping(true);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => setIsTyping(false), 1400);
    scheduleSave(nextA, nextS);
  };

  const toggleMulti = (qNum: number, option: string) => {
    const current = Array.isArray(answers[qNum]) ? (answers[qNum] as string[]) : [];
    const next = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option];
    updateAnswer(qNum, next);
  };

  const markSkipped = (qNum: number) => {
    const nextS = { ...skipped, [qNum]: !skipped[qNum] };
    setSkipped(nextS);
    pendingRef.current.add(qNum);
    scheduleSave(answers, nextS);
  };

  const handleCustomIndustry = (val: string) => {
    setCustomIndustry(val);
    scheduleSave(answers, skipped, val);
  };

  const applySectionDefaults = () => {
    const qs = getQuestionsBySection(section);
    const nextA = { ...answers };
    const nextS = { ...skipped };
    let changed = false;
    for (const q of qs) {
      if (q.defaultValue !== undefined && !isAnswered(nextA[q.number])) {
        nextA[q.number] = q.defaultValue;
        nextS[q.number] = false;
        pendingRef.current.add(q.number);
        changed = true;
      }
    }
    if (changed) {
      setAnswers(nextA);
      setSkipped(nextS);
      flushSave(nextA, nextS);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-20 text-sm text-slate-500">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading 70-question wizard…
      </div>
    );
  }

  const totalAnswered = INTAKE_QUESTIONS.filter(
    (q) => !skipped[q.number] && isAnswered(answers[q.number])
  ).length;
  const selectedIndustry = String(answers[3] || "");
  const isReview = section === 11;
  const currentSec = INTAKE_SECTIONS.find((s) => s.number === section);
  const currentQuestions = isReview
    ? []
    : getQuestionsBySection(section).filter((q) => isQuestionVisible(q, answers));
  const currentSectionDone = currentQuestions.filter(
    (q) => !skipped[q.number] && isAnswered(answers[q.number])
  ).length;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Sticky Column: Animated AI Interviewer + Section Sidebar */}
      <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-4 lg:self-start xl:col-span-3">
        <IntakeInterviewerAvatar
          sectionNumber={section}
          sectionDone={currentSectionDone}
          sectionTotal={currentQuestions.length}
          activeQuestionCode={activeQ?.code}
          activeQuestionPrompt={activeQ?.prompt}
          isTyping={isTyping}
          saveState={saveState}
        />

      <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <p className="text-xs font-bold text-navy">10 Sections · 70 Questions</p>
            <p className="text-[11px] text-slate-500">{totalAnswered}/70 answered</p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              saveState === "saving"
                ? "bg-blue-50 text-blue-700"
                : saveState === "saved"
                ? "bg-emerald-50 text-emerald-700"
                : saveState === "error"
                ? "bg-rose-50 text-rose-700"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {saveState === "saving" && <Loader2 className="h-3 w-3 animate-spin" />}
            {saveState === "saved" && <Check className="h-3 w-3" />}
            {saveState === "saving"
              ? "Saving…"
              : saveState === "saved"
              ? "Saved"
              : saveState === "error"
              ? "Retry"
              : "Autosave"}
          </span>
        </div>

        <nav className="space-y-1">
          {INTAKE_SECTIONS.map((sec) => {
            const qs = getQuestionsBySection(sec.number);
            const doneCount = qs.filter((q) => !skipped[q.number] && isAnswered(answers[q.number])).length;
            const complete = doneCount === qs.length;
            return (
              <button
                key={sec.number}
                type="button"
                onClick={async () => {
                  await flushSave(answers, skipped);
                  setActiveQ(null);
                  setSection(sec.number);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  section === sec.number
                    ? "bg-brand-blue text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="truncate">
                  {sec.number}. {sec.shortTitle}
                </span>
                <span
                  className={`ml-2 flex shrink-0 items-center gap-1 font-mono text-[10px] ${
                    section === sec.number
                      ? "text-blue-100"
                      : complete
                      ? "text-emerald-600"
                      : "text-slate-400"
                  }`}
                >
                  {doneCount}/{qs.length}
                  {complete && <CheckCircle2 className="h-3 w-3" />}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={async () => {
              await flushSave(answers, skipped);
              setSection(11);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`mt-2 flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
              isReview
                ? "border-navy bg-navy text-white"
                : "border-slate-200 bg-slate-50 text-navy hover:bg-slate-100"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5" /> Review Answers
            </span>
          </button>
        </nav>

        <div className="mt-4 border-t border-slate-100 pt-3">
          <Link
            href={`/workspace/${projectId}/documents`}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-brand-blue/40 bg-brand-light/40 px-3 py-2 text-xs font-semibold text-brand-blue hover:bg-brand-light"
          >
            <FileUp className="h-3.5 w-3.5" /> Upload Supporting Docs
          </Link>
        </div>
      </aside>
      </div>

      {/* Main Question Area */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8 xl:col-span-9">
        {isReview ? (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-extrabold text-navy">Review Your Answers</h2>
                <p className="text-xs text-slate-600">
                  {totalAnswered} of 70 questions answered. Partial answers are totally fine — you
                  can always come back and refine later.
                </p>
              </div>
              <Link
                href={`/workspace/${projectId}/analysis`}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                <Sparkles className="h-4 w-4" /> Proceed to AI Analysis
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {INTAKE_SECTIONS.map((sec) => (
              <div key={sec.number} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-navy">
                    Section {sec.number}: {sec.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSection(sec.number)}
                    className="text-xs font-semibold text-brand-blue hover:underline"
                  >
                    Edit section
                  </button>
                </div>
                <dl className="space-y-2 text-xs">
                  {getQuestionsBySection(sec.number).map((q) => {
                    const val = formatAnswerForDisplay(answers[q.number]);
                    return (
                      <div key={q.number} className="border-b border-slate-200/60 pb-2 last:border-0">
                        <dt className="font-semibold text-slate-700">
                          {q.code}. {q.prompt}
                        </dt>
                        <dd className="mt-0.5 text-slate-600">
                          {skipped[q.number] ? (
                            <span className="italic text-slate-400">Skipped for now</span>
                          ) : val ? (
                            val
                          ) : (
                            <span className="italic text-amber-600">Not answered yet</span>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Section {currentSec?.number} of 10 · ~{currentSec?.estimatedMinutes} min
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-navy">{currentSec?.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{currentSec?.description}</p>
              </div>
              <button
                type="button"
                onClick={applySectionDefaults}
                className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Fill recommended defaults
              </button>
            </div>

            <div className="space-y-7">
              {currentQuestions.map((q) => {
                const val = answers[q.number];
                const isSkipped = Boolean(skipped[q.number]);
                const hint = q.industryHints?.[selectedIndustry];

                return (
                  <div
                    key={q.number}
                    onFocusCapture={() => setActiveQ({ code: q.code, prompt: q.prompt })}
                    onMouseEnter={() => {
                      if (!isTyping) setActiveQ({ code: q.code, prompt: q.prompt });
                    }}
                    className={`rounded-xl border p-5 transition-colors ${
                      isSkipped
                        ? "border-slate-200 bg-slate-50/70 opacity-70"
                        : isAnswered(val)
                        ? "border-emerald-200 bg-white"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <label className="text-sm font-bold text-navy">
                        <span className="mr-2 font-mono text-xs text-brand-blue">{q.code}</span>
                        {q.prompt}
                        {q.required && <span className="ml-1 text-rose-500">*</span>}
                      </label>
                      <button
                        type="button"
                        onClick={() => markSkipped(q.number)}
                        className="shrink-0 text-[11px] font-medium text-slate-400 hover:text-slate-700"
                      >
                        {isSkipped ? "Unskip" : "Skip"}
                      </button>
                    </div>

                    <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-500">
                      <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{q.helpText}</span>
                    </p>
                    {hint && (
                      <p className="mt-1.5 rounded-lg bg-brand-light/70 px-3 py-1.5 text-[11px] font-medium text-brand-blue">
                        Tip for {selectedIndustry}: {hint}
                      </p>
                    )}

                    <div className="mt-3">
                      {q.fieldType === "text" && (
                        <input
                          type="text"
                          value={String(val ?? "")}
                          onChange={(e) => updateAnswer(q.number, e.target.value)}
                          placeholder={q.example}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                        />
                      )}

                      {q.fieldType === "textarea" && (
                        <textarea
                          rows={3}
                          value={String(val ?? "")}
                          onChange={(e) => updateAnswer(q.number, e.target.value)}
                          placeholder={q.example}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                        />
                      )}

                      {q.fieldType === "select" && (
                        <div className="space-y-2">
                          <select
                            value={String(val ?? "")}
                            onChange={(e) => updateAnswer(q.number, e.target.value)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:outline-none"
                          >
                            <option value="">Select an option…</option>
                            {(q.options || []).map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {q.number === 3 && String(val) === "Other" && (
                            <input
                              type="text"
                              value={customIndustry}
                              onChange={(e) => handleCustomIndustry(e.target.value)}
                              placeholder="Describe your industry (e.g. Technology / Software Platform)"
                              className="w-full rounded-lg border border-brand-blue/40 bg-brand-light/20 px-3.5 py-2 text-sm text-slate-900 focus:border-brand-blue focus:outline-none"
                            />
                          )}
                        </div>
                      )}

                      {q.fieldType === "radio" && (
                        <div className="space-y-2">
                          {(q.options || []).map((opt) => (
                            <label
                              key={opt}
                              className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                                val === opt
                                  ? "border-brand-blue bg-brand-light/50 font-medium text-navy"
                                  : "border-slate-200 text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <input
                                type="radio"
                                name={`q-${q.number}`}
                                checked={val === opt}
                                onChange={() => updateAnswer(q.number, opt)}
                                className="text-brand-blue focus:ring-brand-blue"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      )}

                      {q.fieldType === "multiselect" && (
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {(q.options || []).map((opt) => {
                            const checked = Array.isArray(val) && (val as string[]).includes(opt);
                            return (
                              <label
                                key={opt}
                                className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${
                                  checked
                                    ? "border-brand-blue bg-brand-light/60 font-semibold text-navy"
                                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleMulti(q.number, opt)}
                                  className="rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                                />
                                <span>{opt}</span>
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {q.example && (q.fieldType === "text" || q.fieldType === "textarea") && (
                      <p className="mt-1.5 text-[11px] text-slate-400">
                        <strong>Example:</strong> {q.example}
                      </p>
                    )}

                    {q.defaultValue !== undefined && !isAnswered(val) && (
                      <button
                        type="button"
                        onClick={() => updateAnswer(q.number, q.defaultValue)}
                        className="mt-2 text-[11px] font-semibold text-brand-blue hover:underline"
                      >
                        Use recommended default: &ldquo;{formatAnswerForDisplay(q.defaultValue)}&rdquo;
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Navigation Footer */}
            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
              <button
                type="button"
                disabled={section === 1}
                onClick={async () => {
                  await flushSave(answers, skipped);
                  setActiveQ(null);
                  setSection((s) => Math.max(1, s - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </button>

              <button
                type="button"
                onClick={() => flushSave(answers, skipped)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-100"
              >
                <Save className="h-3.5 w-3.5" /> Save Now
              </button>

              <button
                type="button"
                onClick={async () => {
                  await flushSave(answers, skipped);
                  setActiveQ(null);
                  setSection((s) => Math.min(11, s + 1));
                  router.refresh();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                {section === 10 ? "Review Answers" : `Next: Section ${section + 1}`}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
