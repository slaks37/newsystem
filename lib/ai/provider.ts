export type AiProviderId = "gemini" | "openai" | "anthropic" | "deterministic";

export interface AiCompletionResult {
  text: string;
  provider: AiProviderId;
  model: string;
}

export interface AiProviderStatus {
  id: AiProviderId;
  name: string;
  configured: boolean;
  model: string;
  envVar: string;
}

export function getProviderStatuses(): AiProviderStatus[] {
  return [
    {
      id: "gemini",
      name: "Google Gemini API",
      configured: Boolean(process.env.GEMINI_API_KEY),
      model: process.env.AI_PROVIDER_MODEL || "gemini-2.5-flash",
      envVar: "GEMINI_API_KEY",
    },
    {
      id: "openai",
      name: "OpenAI-Compatible API",
      configured: Boolean(process.env.OPENAI_API_KEY),
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      envVar: "OPENAI_API_KEY",
    },
    {
      id: "anthropic",
      name: "Anthropic Claude API",
      configured: Boolean(process.env.ANTHROPIC_API_KEY),
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-4-20250514",
      envVar: "ANTHROPIC_API_KEY",
    },
    {
      id: "deterministic",
      name: "Built-in Deterministic Synthesizer",
      configured: true,
      model: "newsystem-rule-engine-v2",
      envVar: "(none required)",
    },
  ];
}

function resolveProviderOrder(): AiProviderId[] {
  const pref = (process.env.AI_PROVIDER || "auto").toLowerCase();
  if (pref === "deterministic") return ["deterministic"];
  if (pref === "gemini") return ["gemini", "openai", "anthropic", "deterministic"];
  if (pref === "openai") return ["openai", "gemini", "anthropic", "deterministic"];
  if (pref === "anthropic") return ["anthropic", "gemini", "openai", "deterministic"];
  return ["gemini", "openai", "anthropic", "deterministic"];
}

async function callGemini(system: string, user: string, jsonMode: boolean): Promise<AiCompletionResult | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const model = process.env.AI_PROVIDER_MODEL || "gemini-2.5-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: user }] }],
        generationConfig: {
          temperature: 0.2,
          ...(jsonMode ? { responseMimeType: "application/json" } : {}),
        },
      }),
      signal: AbortSignal.timeout(25000),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return null;
  return { text, provider: "gemini", model };
}

async function callOpenAi(system: string, user: string, jsonMode: boolean): Promise<AiCompletionResult | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) return null;
  return { text, provider: "openai", model };
}

async function callAnthropic(system: string, user: string): Promise<AiCompletionResult | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;
  const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-20250514";
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      temperature: 0.2,
      system,
      messages: [{ role: "user", content: user }],
    }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.content?.[0]?.text;
  if (!text) return null;
  return { text, provider: "anthropic", model };
}

/**
 * Attempts configured external AI providers in priority order.
 * Returns null if none are configured or all fail, allowing callers to fall back
 * cleanly to the deterministic personalized synthesizer.
 */
export async function runExternalAiCompletion(params: {
  system: string;
  user: string;
  jsonMode?: boolean;
}): Promise<AiCompletionResult | null> {
  const order = resolveProviderOrder();
  for (const provider of order) {
    if (provider === "deterministic") return null;
    try {
      let result: AiCompletionResult | null = null;
      if (provider === "gemini") result = await callGemini(params.system, params.user, Boolean(params.jsonMode));
      else if (provider === "openai") result = await callOpenAi(params.system, params.user, Boolean(params.jsonMode));
      else if (provider === "anthropic") result = await callAnthropic(params.system, params.user);
      if (result && result.text.trim().length > 0) return result;
    } catch (err) {
      console.warn(`AI provider ${provider} failed, trying next fallback:`, err instanceof Error ? err.message : err);
    }
  }
  return null;
}
