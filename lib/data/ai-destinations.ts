export interface AiDestinationSpec {
  key: string;
  name: string;
  tagline: string;
  description: string;
  officialUrl: string;
  guidePath?: string;
  promptFormat: string;
  recommendedMode: "QUICK_PROTOTYPE" | "COMPLETE_SYSTEM";
  supportsDirectBuild: boolean;
  setupSteps: string[];
  packageInstructions: string;
  limitations: string[];
  badge: string;
}

export const AI_DESTINATIONS: AiDestinationSpec[] = [
  {
    key: "google-ai-studio",
    name: "Google AI Studio",
    tagline: "Fastest path to a live interactive web prototype in your browser.",
    description:
      "Google's browser-based AI development environment with a built-in Build workspace for generating full interactive web applications from a single structured prompt.",
    officialUrl: "https://aistudio.google.com/",
    guidePath: "/guides/google-ai-studio",
    promptFormat: "Single self-contained Markdown prompt (Quick Prototype mode recommended first)",
    recommendedMode: "QUICK_PROTOTYPE",
    supportsDirectBuild: true,
    badge: "Recommended First Step",
    setupSteps: [
      "Open https://aistudio.google.com/ and sign in with your Google account.",
      "Select Build (or Build apps) from the navigation menu.",
      "Copy your Quick Prototype Prompt from NewSystem and paste it into the Build prompt box.",
      "Start generation and wait for the interactive live preview to compile.",
      "Inspect every screen, test forms, and send follow-up instructions to refine workflows.",
      "Export to GitHub or download the project when ready to move toward a complete production system.",
    ],
    packageInstructions:
      "Paste PROMPTS/QUICK-PROTOTYPE.md directly into Google AI Studio Build. Once exported to GitHub, place the remaining files from your NewSystem ZIP inside a /docs folder so you or another AI coding agent can finish the Complete System.",
    limitations: [
      "Interface labels and available Gemini models may change over time.",
      "Free-tier rate limits, daily quotas, and token/context ceilings apply.",
      "Best suited for rapid interactive prototypes; real production databases, secret management, RBAC enforcement, and multi-tenant hosting require dedicated backend setup.",
      "External integrations (WhatsApp, payment gateways, ERP) must stay mocked until real API credentials are configured safely outside client code.",
    ],
  },
  {
    key: "google-antigravity",
    name: "Google Antigravity",
    tagline: "Agentic full-stack workspace for building, testing, and verifying complete systems.",
    description:
      "Agent-first coding platform capable of reading a full multi-file specification folder, writing backend + database + frontend code, running tests, and verifying browser flows.",
    officialUrl: "https://antigravity.google/",
    promptFormat: "Unzipped specification folder + PROMPTS/COMPLETE-SYSTEM.md (or AGENTS.md)",
    recommendedMode: "COMPLETE_SYSTEM",
    supportsDirectBuild: true,
    badge: "Full-Stack Agent",
    setupSteps: [
      "Download and unzip your NewSystem Build Package into a new empty project folder.",
      "Open that folder in Google Antigravity.",
      "Start a new task and instruct the agent to read AGENTS.md and PROMPTS/COMPLETE-SYSTEM.md.",
      "Review and approve the agent's phased implementation plan before it modifies files.",
      "Run the generated unit, integration, and build checks after each phase.",
    ],
    packageInstructions:
      "Extract the entire ZIP into your workspace root. Google Antigravity will automatically follow AGENTS.md and reference DATABASE/, MODULES/, WORKFLOWS/, and SECURITY/.",
    limitations: [
      "Requires you to provide real database URLs and third-party API keys via environment variables when moving beyond mocks.",
      "Always review destructive database migrations and deployment actions before approving.",
    ],
  },
  {
    key: "chatgpt-codex",
    name: "ChatGPT / Codex",
    tagline: "Iterative architecture review and repository-level coding with OpenAI models.",
    description:
      "Use ChatGPT for brainstorming and specification refinement, or Codex for structured repository execution connected to your GitHub account.",
    officialUrl: "https://chatgpt.com/",
    promptFormat: "Markdown prompt + uploaded ZIP / GitHub repository with AGENTS.md",
    recommendedMode: "COMPLETE_SYSTEM",
    supportsDirectBuild: false,
    badge: "Repo & Chat",
    setupSteps: [
      "Create a new GitHub repository and upload the unzipped NewSystem Build Package (including AGENTS.md).",
      "Open ChatGPT / Codex and connect that repository (or attach the Markdown specs in chat).",
      "Paste PROMPTS/QUICK-PROTOTYPE.md or PROMPTS/COMPLETE-SYSTEM.md as your first task.",
      "Ask Codex to implement Phase 1 first, review the diff/PR, then continue phase by phase.",
    ],
    packageInstructions:
      "Commit START-HERE.md, AGENTS.md, and all subfolders to GitHub before launching Codex tasks. Keep environment secrets out of the repository.",
    limitations: [
      "Standard chat threads do not run a persistent live preview server unless using an integrated environment or local setup.",
      "Very large prompts should be split by referencing individual files from the package instead of pasting everything in one message.",
      "Usage limits depend on your ChatGPT plan and selected model.",
    ],
  },
  {
    key: "claude-code",
    name: "Claude / Claude Code",
    tagline: "Deep architectural reasoning and terminal-native engineering execution.",
    description:
      "Anthropic's Claude and Claude Code CLI excel at digesting detailed business requirements, designing strict TypeScript/SQL schemas, and executing phased builds.",
    officialUrl: "https://claude.ai/",
    promptFormat: "Unzipped specification folder + PROMPTS/COMPLETE-SYSTEM.md",
    recommendedMode: "COMPLETE_SYSTEM",
    supportsDirectBuild: false,
    badge: "Deep Reasoning",
    setupSteps: [
      "Extract your NewSystem Build Package into a local project directory.",
      "For quick UI mockups, paste PROMPTS/QUICK-PROTOTYPE.md into Claude.ai.",
      "For a full codebase, open a terminal in the folder and run Claude Code (`claude`).",
      "Ask it to read START-HERE.md and PROMPTS/COMPLETE-SYSTEM.md, propose a plan, and build incrementally.",
    ],
    packageInstructions:
      "Optionally copy AGENTS.md to CLAUDE.md in the project root so Claude Code loads your project rules automatically every session.",
    limitations: [
      "Claude Code runs locally and requires Node.js / database tooling installed on your machine (or a hosted dev environment).",
      "Plan-based token/session rate limits apply.",
    ],
  },
  {
    key: "cursor",
    name: "Cursor",
    tagline: "AI-native code editor for hands-on builders and developers.",
    description:
      "VS Code-based IDE with Composer/Agent mode, inline diffs, and @-file context tagging — ideal when a developer or technical founder wants tight visual control.",
    officialUrl: "https://www.cursor.com/",
    promptFormat: "Workspace folder + @-referenced Markdown specs + copied prompt",
    recommendedMode: "COMPLETE_SYSTEM",
    supportsDirectBuild: false,
    badge: "AI IDE",
    setupSteps: [
      "Unzip the NewSystem Build Package into a new folder and open it in Cursor.",
      "Open Agent/Composer mode and reference @START-HERE.md and @PROMPTS/COMPLETE-SYSTEM.md.",
      "Have Cursor scaffold the application, schema, and core modules one phase at a time.",
      "Run `npm run dev` / `pnpm dev` in the integrated terminal to verify locally.",
    ],
    packageInstructions:
      "Keep the `DATABASE/`, `MODULES/`, `UI-UX/`, and `SECURITY/` folders inside `/docs/spec/` so you can tag exact files with `@` during edits.",
    limitations: [
      "Requires local development setup and basic familiarity with running terminal commands.",
      "Model request quotas depend on your Cursor subscription.",
    ],
  },
  {
    key: "other-agents",
    name: "Other Compatible AI Agents",
    tagline: "Standard Markdown + JSON package compatible with Windsurf, Bolt, Lovable, v0, and more.",
    description:
      "Because NewSystem exports clean, vendor-neutral Markdown files and a machine-readable `system.json`, you can take your blueprint to virtually any AI coding tool.",
    officialUrl: "https://newsystem.space/platforms",
    promptFormat: "Vendor-neutral Markdown + structured system.json",
    recommendedMode: "QUICK_PROTOTYPE",
    supportsDirectBuild: false,
    badge: "Universal Format",
    setupSteps: [
      "For browser app builders (e.g., v0, Bolt, Lovable), start with PROMPTS/QUICK-PROTOTYPE.md.",
      "For IDE/CLI agents (e.g., Windsurf, Aider, Cline, Copilot Workspace), unzip the full package and point the agent to START-HERE.md.",
      "Verify generated database schemas, auth checks, and environment variables before going live.",
    ],
    packageInstructions:
      "Use `system.json` for automated pipelines or custom scripts, and `PROMPTS/*.md` for direct human-in-the-loop prompting.",
    limitations: [
      "Each external tool has different stack defaults, hosting capabilities, and context limits — some do not support server-side databases natively.",
      "Always verify platform pricing, exportability, and source code ownership before committing.",
    ],
  },
];

export function getAiDestination(key: string): AiDestinationSpec {
  return AI_DESTINATIONS.find((d) => d.key === key) || AI_DESTINATIONS[0];
}
