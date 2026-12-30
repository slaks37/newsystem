import Link from "next/link";
import { Library } from "@/components/toolkit/Library";
import { meta } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  "/prompt-library",
  "Free AI Prompt Library for Everyday Tasks",
  "Copy focused prompts for writing, research, planning, coding and sales. Replace the brackets with your own context and use them in your AI chat.",
);
export default function Prompts() {
  return (
    <section className="ns ns-wrap ns-page">
      <h1>Prompt Library</h1>
      <p>
        Copy a prompt, replace the text in brackets and paste it into your AI
        chat. For multi-step tasks, try the{" "}
        <Link prefetch={false} href="/ai-agents-toolkit">
          AI Agents Toolkit
        </Link>
        .
      </p>
      <Library mode="prompts" />
    </section>
  );
}
