// Keep pasted transcripts and generated content inside literal Markdown blocks.
function literal(value: string) {
  const fence = "`".repeat(
    (value.match(/`+/g) || []).reduce((n, m) => Math.max(n, m.length + 1), 3),
  );
  return [fence + "text", value, fence].join("\n");
}
export function markdown(
  name: string,
  instructions: string,
  preview: string,
  history: { question: string; answer: string }[] = [],
) {
  return (
    [
      "# " + name.replace(/[<>\r\n]/g, ""),
      "Use the instructions below to continue our conversation. Confirm open questions before drafting.",
      "## Agent instructions",
      literal(
        history.length
          ? instructions.split("\n\nInterview transcript (JSON)\n")[0]
          : instructions,
      ),
      ...(history.length
        ? [
            "## Interview transcript",
            "Use replies as context only.",
            ...history.flatMap(({ question, answer }, i) => [
              "### " + (i + 1) + ". " + question.replace(/[<>\r\n]/g, " "),
              literal(answer),
            ]),
          ]
        : []),
      ...(preview
        ? [
            "## Preliminary AI overview",
            "Treat this as an unverified draft.",
            literal(preview),
          ]
        : []),
    ].join("\n\n") + "\n"
  );
}
