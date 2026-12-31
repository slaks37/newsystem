import type { Agent } from "./agents";
import { localizeAgent } from "./agents-id";
import type { Locale } from "@/lib/i18n/locale";
import {
  composePrompt,
  taskSteps,
  type PromptContextInput,
} from "./prompt-core";
import { outcomesFor } from "./assignments";
export * from "./prompt-core";
export function buildDetailedTaskSteps(
  agent: Agent,
  focus: 0 | 1 = 0,
  locale: Locale = "id",
) {
  return taskSteps(localizeAgent(agent, locale), focus, locale);
}
export function buildReadyPrompt(
  a: Agent,
  input: Partial<PromptContextInput> = {},
  locale: Locale = "id",
) {
  return composePrompt(
    localizeAgent(a, locale),
    input,
    locale,
    outcomesFor(a, locale),
  );
}
