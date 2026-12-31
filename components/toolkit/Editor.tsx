"use client";
import { followUp } from "@/lib/data/clarify";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  Download,
  FileText,
  SlidersHorizontal,
  LockKeyhole,
  RotateCcw,
  PenLine,
  BookOpen,
  Lightbulb,
  MessageSquareText,
  ClipboardCheck,
} from "lucide-react";
import { CopyButton } from "./Library";
import type { Agent } from "@/lib/data/agents";
import type { Locale } from "@/lib/i18n/locale";
import {
  getAudienceSuggestions,
  getDefaultAudience,
  composePrompt,
  taskSteps,
  type OutputFormatStyle,
} from "@/lib/data/prompt-core";
import {
  exercises,
  levelNames,
  levels,
  type Level,
  type Outcomes,
} from "@/lib/data/practice";
import { ContextChoice } from "./Memory";
import { trackAppEvent } from "@/lib/analytics/client-track";

const apps = [
  ["ChatGPT", "openai", "https://chatgpt.com/"],
  ["Claude", "claude-color", "https://claude.ai/"],
  ["Gemini", "gemini-color", "https://gemini.google.com/"],
  ["Perplexity", "perplexity-color", "https://www.perplexity.ai/"],
];
export function Editor({
  agent: a,
  ai,
  locale,
  goals,
}: {
  agent: Agent;
  ai: boolean;
  locale: Locale;
  goals: Outcomes;
}) {
  const id = locale === "id",
    t = (i: string, e: string) => (id ? i : e);
  const [step, go] = useState(0);
  const [ready, mount] = useState(false);
  const [level, choose] = useState<Level>("basic");
  const [roleOverride, setRole] = useState("");
  const [brief, setBrief] = useState("");
  const [focusIndex, focus] = useState<0 | 1>(0);
  const [focusDetail, detail] = useState("");
  const [outputStyle, style] = useState<OutputFormatStyle>("detailed");
  const [audience, setAudience] = useState("");
  const [skill, train] = useState("");
  const [languageOverride, lang] = useState("");
  const language = languageOverride || t("Bahasa Indonesia", "English");
  const [business, setBusiness] = useState("");
  const [response, report] = useState<{ text: string; preview?: string }>();
  const [busy, wait] = useState(false);
  const panel = useRef<HTMLFieldSetElement>(null);
  const preview = useRef<HTMLDetailsElement>(null);
  const result = useRef<HTMLElement>(null);
  const steps = id
    ? ["Konteks", "Fokus", "Tinjau"]
    : ["Context", "Focus", "Review"];
  const active = levels.indexOf(level);
  const path = a.paths[focusIndex];
  const question = followUp(a, brief, focusIndex, id);
  const options = {
    brief,
    level,
    skill,
    roleOverride,
    focusIndex,
    focusDetail,
    outputStyle,
    audience,
    language,
    businessContext: business,
    question,
  };
  const text = composePrompt(a, options, locale, goals);
  const workflow = taskSteps(a, focusIndex, locale);
  const recommended = exercises.find((x) => x[0] === skill);
  useEffect(() => {
    mount(true);
    trackAppEvent({ eventType: "prompt_open", targetSlug: a.slug, locale });
  }, [a.slug, locale]);
  function showStep(n: number) {
    go(n);
    requestAnimationFrame(() => {
      const current = panel.current;
      if (!current) return;
      if (current.getBoundingClientRect().top < 0)
        current.scrollIntoView({ block: "start" });
      current
        .querySelector<HTMLElement>("[data-first]")
        ?.focus({ preventScroll: true });
    });
  }
  function reset() {
    go(0);
    setBrief("");
    setRole("");
    detail("");
    setAudience("");
    focus(0);
    style("detailed");
    train("");
    choose("basic");
    lang("");
    setBusiness("");
    report(undefined);
  }
  async function generate() {
    wait(true);
    try {
      const history = [
        { question: a.opening, answer: brief },
        { question: t("Fokus", "Focus"), answer: path.focus },
        ...(focusDetail ? [{ question, answer: focusDetail }] : []),
        {
          question: t("Tujuan latihan", "Practice objective"),
          answer: [goals[active], recommended?.[id ? 1 : 2]]
            .filter(Boolean)
            .join(" · "),
        },
      ];
      const r = await fetch("/api/overview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: a.slug, language, history, business }),
      });
      if (!r.ok) throw Error();
      const data = await r.json();
      report({ text, preview: data.preview });
    } catch {
      report({ text });
    } finally {
      wait(false);
    }
  }
  return (
    <>
      <div className="wk-studio">
        <fieldset
          ref={panel}
          className="wk-chat ns-interactive"
          disabled={!ready}
        >
          <div className="wk-steps">
            {steps.map((s, i) => (
              <button
                key={s}
                aria-current={step === i ? "step" : undefined}
                disabled={i > 0 && !brief.trim()}
                onClick={() => showStep(i)}
              >
                <i>{i < step ? <Check size={14} /> : i + 1}</i>
                {s}
              </button>
            ))}
            {(brief ||
              skill ||
              roleOverride ||
              audience ||
              business ||
              languageOverride ||
              outputStyle !== "detailed" ||
              level !== "basic") && (
              <button
                className="wk-reset"
                onClick={reset}
                title={t("Mulai ulang", "Restart")}
                aria-label={t("Mulai ulang", "Restart")}
              >
                <RotateCcw size={16} />
              </button>
            )}
          </div>
          <div className="wk-body">
            {step === 0 && (
              <>
                <h2>
                  <label htmlFor="brief">{a.opening}</label>
                </h2>
                <textarea
                  id="brief"
                  data-first
                  maxLength={4000}
                  rows={4}
                  value={brief}
                  onChange={(e) => {
                    setBrief(e.target.value);
                    if (
                      focusDetail &&
                      (!e.target.value.trim() ||
                        followUp(a, e.target.value, focusIndex, id) !==
                          question)
                    )
                      detail("");
                  }}
                  placeholder={t(
                    "Ceritakan situasi dan hasil yang Anda inginkan…",
                    "Describe your situation and the outcome you need…",
                  )}
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      (e.metaKey || e.ctrlKey) &&
                      brief.trim()
                    )
                      showStep(1);
                  }}
                />
                <div className="wk-row">
                  <button
                    className="ns-link"
                    onClick={() => {
                      setBrief(brief === a.example ? "" : a.example);
                      detail("");
                      document.getElementById("brief")?.focus();
                    }}
                  >
                    <Lightbulb size={16} />
                    {brief === a.example
                      ? t("Hapus contoh", "Clear example")
                      : t("Pakai contoh", "Use example brief")}
                  </button>
                  <button
                    className="ns-btn"
                    disabled={!brief.trim()}
                    onClick={() => showStep(1)}
                  >
                    {t("Lanjut", "Continue")} <ArrowRight size={17} />
                  </button>
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <h2 tabIndex={-1} data-first>
                  {t("Apa yang paling Anda butuhkan?", "What would help most?")}
                </h2>
                <div className="wk-options">
                  {a.paths.map((p, i) => (
                    <button
                      key={p.focus}
                      aria-pressed={i === focusIndex}
                      onClick={() => {
                        if (focusIndex !== i) detail("");
                        focus(i === 1 ? 1 : 0);
                      }}
                    >
                      {p.focus}
                    </button>
                  ))}
                </div>
                <label
                  htmlFor="more"
                  className="ns-question"
                  aria-live="polite"
                >
                  {question}
                </label>
                {focusIndex === 1 && a.practiceSkills?.length ? (
                  <div className="wk-skills">
                    {a.practiceSkills.map((v) => (
                      <button
                        key={v}
                        onClick={() => detail(v)}
                        aria-pressed={focusDetail === v}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                ) : null}
                <textarea
                  id="more"
                  rows={3}
                  maxLength={4000}
                  value={focusDetail}
                  onChange={(e) => detail(e.target.value)}
                  placeholder={t(
                    "Belum yakin? Biarkan kosong agar AI bertanya lagi.",
                    "Leave this blank to let your AI ask a follow-up.",
                  )}
                />
                <div className="wk-row">
                  <button className="ns-link" onClick={() => showStep(0)}>
                    <ChevronLeft size={16} />
                    {t("Kembali", "Back")}
                  </button>
                  <button className="ns-btn" onClick={() => showStep(2)}>
                    {t("Tinjau", "Review")}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
            {step === 2 && (
              <div className="ns-brief wk-review">
                <h2 tabIndex={-1} data-first>
                  {t("Periksa sebelum menyalin", "Review before copying")}
                </h2>
                {[
                  brief,
                  [
                    path.focus,
                    focusDetail ||
                      t(
                        "AI akan menanyakan detail yang kurang.",
                        "Your AI will ask for missing details.",
                      ),
                  ].join(" · "),
                ].map((v, i) => (
                  <button key={i} onClick={() => showStep(i)}>
                    <strong>
                      {steps[i]} <PenLine size={15} />
                    </strong>
                    {v}
                  </button>
                ))}
                <p>
                  {t(
                    "Bila ada informasi yang kurang, agen akan menanyakannya satu per satu di aplikasi AI Anda.",
                    "Your agent will ask about any gaps one question at a time in your AI app.",
                  )}
                </p>
                <button
                  className="ns-link"
                  onClick={() =>
                    result.current?.scrollIntoView({ block: "nearest" })
                  }
                >
                  {t("Ke prompt saya", "Go to my prompt")}{" "}
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
            {a.opc && (
              <ContextChoice
                onChange={setBusiness}
                included={!!business}
                locale={locale}
              />
            )}
          </div>
          <details className="wk-settings">
            <summary>
              <SlidersHorizontal size={17} />
              {t("Atur hasil", "Output settings")}
              <small>
                {language === "Match my language"
                  ? t("Otomatis", "Auto")
                  : language}
              </small>
              <ChevronDown size={16} />
            </summary>
            <div>
              <label>
                {t("Bahasa jawaban", "Response language")}
                <select value={language} onChange={(e) => lang(e.target.value)}>
                  {[
                    "Bahasa Indonesia",
                    "English",
                    "Match my language",
                    "Español",
                    "Français",
                    "日本語",
                    "中文",
                  ].map((l) => (
                    <option key={l} value={l}>
                      {id && l === "Match my language"
                        ? "Ikuti bahasa saya"
                        : l}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Bentuk hasil", "Format")}
                <select
                  value={outputStyle}
                  onChange={(e) => style(e.target.value as OutputFormatStyle)}
                >
                  <option value="concise">{t("Ringkas", "Concise")}</option>
                  <option value="detailed">{t("Lengkap", "Detailed")}</option>
                  <option value="checklist">
                    {t("Daftar periksa", "Checklist")}
                  </option>
                </select>
              </label>
              <label>
                {t("Peran AI", "AI role")}
                <input
                  value={roleOverride}
                  maxLength={300}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder={a.name}
                />
              </label>
              <label>
                {t("Pembaca", "Audience")}
                <input
                  list="audiences"
                  value={audience}
                  maxLength={300}
                  placeholder={
                    a.opc
                      ? t("Pendiri", "Solo founder")
                      : getDefaultAudience(a.category, locale)
                  }
                  onChange={(e) => setAudience(e.target.value)}
                />
                <datalist id="audiences">
                  {getAudienceSuggestions(a.category, locale).map((i) => (
                    <option value={i} key={i} />
                  ))}
                </datalist>
              </label>
            </div>
          </details>
          <p className="wk-privacy">
            <LockKeyhole size={14} />
            {t(
              "Isian diolah di browser. Hindari data pribadi dan rahasia.",
              "Your answers stay in this browser while you edit. Leave out sensitive details.",
            )}
          </p>
        </fieldset>
        <aside ref={result} className="wk-result">
          <div className="wk-result-top">
            <h2>
              <FileText size={19} />
              {t("Prompt Anda", "Your prompt")}
            </h2>
            <button
              className="ns-link ns-interactive"
              onClick={() => {
                if (preview.current) {
                  preview.current.open = true;
                  preview.current.scrollIntoView({ block: "nearest" });
                  preview.current
                    .querySelector("summary")
                    ?.focus({ preventScroll: true });
                }
              }}
            >
              {t("Pratinjau", "Preview")}
            </button>
          </div>
          <div className="wk-result-body">
            <fieldset className="ns-interactive" disabled={!ready}>
              <legend>{t("Tingkat bantuan", "Level of support")}</legend>
              <div className="wk-levels">
                {levels.map((l, i) => (
                  <button
                    key={l}
                    aria-pressed={l === level}
                    onClick={() => choose(l)}
                  >
                    <span aria-hidden="true">
                      {[0, 1, 2].map((n) => (
                        <i key={n} data-on={n <= i} />
                      ))}
                    </span>
                    {levelNames[locale][i]}
                  </button>
                ))}
              </div>
              <p className="wk-goal" aria-live="polite">
                {goals[active]}
              </p>
              <label className="wk-exercise">
                <BookOpen size={17} />
                <select
                  aria-label={t("Latihan keterampilan", "Skill exercise")}
                  value={skill}
                  onChange={(e) => train(e.target.value)}
                >
                  <option value="">
                    {t(
                      "Tambah latihan keahlian (opsional)",
                      "Add a skill exercise (optional)",
                    )}
                  </option>
                  {exercises.map((x) => (
                    <option key={x[0]} value={x[0]}>
                      {x[id ? 1 : 2]}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </label>
              {recommended && (
                <p className="wk-goal">{recommended[id ? 3 : 4]}</p>
              )}
            </fieldset>
            <div className="wk-actions">
              <CopyButton
                text={text}
                slug={a.slug}
                locale={locale}
                label={t("Salin prompt", "Copy prompt")}
                copiedLabel={t("Tersalin!", "Copied!")}
              />
              <a
                className="ns-btn ns-secondary"
                download={a.slug + ".md"}
                href={
                  "data:text/markdown;charset=utf-8," + encodeURIComponent(text)
                }
                onClick={() =>
                  trackAppEvent({
                    eventType: "prompt_download",
                    targetSlug: a.slug,
                    locale,
                  })
                }
              >
                <Download size={17} />
                {t("Unduh .md", "Download .md")}
              </a>
            </div>
            <div className="wk-apps">
              <span>{t("Tempel di", "Paste into")}</span>
              {apps.map(([name, icon, url]) => (
                <a
                  key={name}
                  title={name}
                  aria-label={t("Buka ", "Open ") + name}
                  href={url}
                  rel="noopener noreferrer"
                  target="_blank"
                  onClick={() =>
                    trackAppEvent({
                      eventType: "ai_launch",
                      targetSlug: a.slug + ":" + name.toLowerCase(),
                      locale,
                    })
                  }
                >
                  <Image
                    width={23}
                    height={23}
                    unoptimized
                    alt={name}
                    src={"/team/" + icon + ".svg"}
                  />
                </a>
              ))}
            </div>
          </div>
          {ai && brief.trim() && (
            <div className="wk-preview ns-interactive">
              <p>
                {t(
                  "Pratinjau AI mengirim jawaban dan konteks bisnis yang dipilih ke penyedia AI.",
                  "AI preview sends your answers and selected business context to the AI provider.",
                )}
              </p>
              <button className="ns-link" disabled={busy} onClick={generate}>
                {busy ? "…" : t("Buat pratinjau AI", "Generate AI preview")}
              </button>
              {response?.text === text && (
                <p role="status">
                  {response.preview ||
                    t(
                      "Pratinjau belum tersedia. Anda tetap bisa menyalin prompt.",
                      "Preview unavailable. You can still copy your prompt.",
                    )}
                </p>
              )}
            </div>
          )}
        </aside>
      </div>
      <div className="wk-notes">
        <details ref={preview}>
          <summary>
            <FileText />
            {t("Lihat prompt lengkap", "Full prompt")}
            <small>
              {text.trim().split(/\s+/).length} {t("kata", "words")}
            </small>
            <ChevronDown />
          </summary>
          <pre className="ns-output">{text}</pre>
        </details>
        <details>
          <summary>
            <MessageSquareText />
            {t("Contoh permintaan dan hasil", "Example brief and output")}
            <ChevronDown />
          </summary>
          <div>
            <h3>{t("Permintaan", "Your brief")}</h3>
            <p>{a.example}</p>
            <h3>{t("Contoh hasil", "Sample result")}</h3>
            <p>{a.result}</p>
          </div>
        </details>
        <details>
          <summary>
            <ClipboardCheck />
            {t("Langkah kerja agen", "How this agent works")}
            <ChevronDown />
          </summary>
          <ol>
            {workflow.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </details>
      </div>
    </>
  );
}
