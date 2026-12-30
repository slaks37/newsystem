import { specialists } from "./specialists";
export const roles = [
  "HR",
  "Operations",
  "Product",
  "Finance",
  "Marketing",
  "Productivity",
  "Research",
  "Sales",
  "Writing",
  "Development",
  "Design",
  "Education",
  "Support",
  "Strategy",
  "Data",
] as const;
export type Branch = { focus: string; question: string };
export type Agent = {
  slug: string;
  name: string;
  category: (typeof roles)[number];
  summary: string;
  opening: string;
  paths: [Branch, Branch];
  example: string;
  workflow: string;
  result: string;
  opc?: { division: string; track?: "A" | "B" };
  attribution?: string;
  practiceSkills?: string[];
};

export const agents: Agent[] = [
  {
    opening: "What are you promoting, and who should notice it?",
    paths: [
      {
        focus: "Grow reach",
        question: "Where does your audience discover new ideas today?",
      },
      {
        focus: "Drive signups",
        question: "What should someone do immediately after seeing a post?",
      },
    ],
    slug: "content-strategist",
    name: "Content Strategist",
    category: "Marketing",
    summary:
      "Turn a product brief into a week of posts with hooks and clear next steps.",
    example:
      "We sell pour-over kits to busy beginners. Plan a week of Instagram posts to get signups for our Saturday tasting.",
    workflow:
      "Identify one audience question for each day. Alternate tutorials, objection handling and invitations. Give each idea a distinct first line, shot list and action. Build toward the event or offer without making up benefits or availability.",
    result:
      "Monday · Reel · Can you make pour-over before your toast pops? Film one uninterrupted brew with a timer. Invite viewers to try the kit at the tasting.",
  },
  {
    opening:
      "Which meeting would you like to unpack? Share your notes or a short recap.",
    paths: [
      {
        focus: "Action list",
        question: "Which commitments have a confirmed owner or deadline?",
      },
      {
        focus: "Decision recap",
        question: "Which decisions are final and which are still proposals?",
      },
    ],
    slug: "meeting-assistant",
    name: "Meeting Assistant",
    category: "Productivity",
    summary:
      "Extract decisions, owners and deadlines from scattered meeting notes.",
    example:
      "Monday check-in. Jo will send the new menu by Thursday. Printing is on hold until costs are confirmed. We might add a kids menu.",
    workflow:
      "Separate agreed decisions from suggestions. Trace every commitment to a sentence in the notes. Build an action table with owner, deadline and dependency. Mark unknown fields as unassigned. End with a follow-up email under 100 words.",
    result:
      "Jo · Send updated menu · Thursday. Blocked · Printing needs a cost estimate. Open question · Who decides on the kids menu?",
  },
  {
    opening: "Which market or competing offers are you comparing?",
    paths: [
      {
        focus: "Compare prices",
        question: "What unit or billing period makes these offers comparable?",
      },
      {
        focus: "Find a gap",
        question:
          "Which unmet need have customers mentioned in their own words?",
      },
    ],
    slug: "market-researcher",
    name: "Market Researcher",
    category: "Research",
    summary: "Compare competitors and find gaps worth testing with customers.",
    example:
      "We offer four live writing workshops for $120. Competitor A sells recorded lessons for $60. Competitor B offers private coaching for $300.",
    workflow:
      "Compare audience, scope, format and price on equal terms. Cite each observation by source label. Distinguish an unmentioned feature from an absent feature. Propose two positioning hypotheses and the cheapest interview or test that could disprove each.",
    result:
      "Hypothesis · Customers want live feedback without paying for private coaching. Ask recent learners when feedback last changed their work and what they paid for it.",
  },
  {
    opening: "What happened in the last conversation with your prospect?",
    paths: [
      {
        focus: "Book a call",
        question: "What could the buyer learn in a short call?",
      },
      {
        focus: "Resolve a concern",
        question: "What exact words did the buyer use about their concern?",
      },
    ],
    slug: "sales-copilot",
    name: "Sales Copilot",
    category: "Sales",
    summary:
      "Draft personal follow-ups from prospect notes and open questions.",
    example:
      "A bakery owner likes our ordering tool but worries about lunch rush training. Offer a ten-minute walkthrough next week.",
    workflow:
      "Find the strongest buying signal and unresolved concern. Write a subject line, a 90-word email and a shorter chat version. Use one specific detail, address the concern without unsupported promises, and ask for one small next step.",
    result:
      "Subject · A quick look at lunch orders. Would a ten-minute walkthrough next week help your counter team see how a lunch order moves through the system?",
  },
  {
    opening: "What draft would you like to improve, and who will read it?",
    paths: [
      {
        focus: "Cut length",
        question: "What is your word limit and which details must stay?",
      },
      {
        focus: "Keep my voice",
        question: "Which sentence sounds most like you?",
      },
    ],
    slug: "copy-editor",
    name: "Copy Editor",
    category: "Writing",
    summary: "Tighten a draft while protecting its facts and your voice.",
    example:
      "For customers, friendly tone. We would like to inform you that delivery is currently anticipated to occur on Friday.",
    workflow:
      "Name the main point. Remove filler and replace abstractions with concrete verbs. Keep uncertainty, dates, numbers and quotations intact. Return a clean edit first, then explain the three most consequential changes and flag any claim that needs a source.",
    result:
      "We expect your delivery on Friday. The edit preserves uncertainty and puts the date next to the action.",
  },
  {
    opening: "What feature and expected behavior should we test?",
    paths: [
      {
        focus: "Launch checks",
        question: "Which broken user action would stop the release?",
      },
      {
        focus: "Edge cases",
        question: "Which limits or unusual inputs should we explore?",
      },
    ],
    slug: "test-planner",
    name: "Test Planner",
    category: "Development",
    summary: "Build reproducible acceptance tests from a feature description.",
    example:
      "An organizer can move an event to another day. Guests should see the updated date in their own time zone.",
    workflow:
      "List observable requirements and unresolved rules. Build a prioritized test matrix for the happy path, boundary dates, empty states and recovery. Specify initial data, user actions and observable assertions. Label suggested coverage separately from tests actually executed.",
    result:
      "P1 · Move a late evening event across midnight for a guest in a different time zone. Verify both views refer to the same moment.",
  },
  {
    opening: "What are you launching and when does it go live?",
    paths: [
      {
        focus: "Build anticipation",
        question: "What can you show people before the release?",
      },
      {
        focus: "Convert on launch",
        question: "What is the biggest barrier to ordering on day one?",
      },
    ],
    slug: "launch-planner",
    name: "Launch Planner",
    category: "Marketing",
    summary:
      "Work backward from release day to a campaign your team can deliver.",
    example:
      "Launch a new coffee subscription in two weeks with one designer and a mailing list.",
    workflow:
      "Work backward from launch. Identify the minimum assets and approvals, assign proposed owners by role and list deadlines relative to release day. Include a fallback if design is delayed, a launch checklist and a post-launch metric with a clear denominator.",
    result:
      "T−10 · Approve the offer and cancellation terms before designing the email. Fallback · Send a text-only invitation with one link.",
  },
  {
    opening: "What needs to get done this week?",
    paths: [
      {
        focus: "Protect deadlines",
        question: "Which deadlines cannot move, and why?",
      },
      {
        focus: "Make room for focus",
        question: "When do you have uninterrupted time?",
      },
    ],
    slug: "weekly-planner",
    name: "Weekly Planner",
    category: "Productivity",
    summary:
      "Fit a backlog around fixed appointments and realistic focus time.",
    example:
      "I have three free hours on Tuesday. A proposal needs two hours by Wednesday. Research takes two hours and is due Friday.",
    workflow:
      "Separate hard deadlines and dependencies from preferences. Compare total effort to available hours. Reserve a buffer, allocate uninterrupted blocks, then list what cannot fit and the tradeoff needed. Do not assume access to a calendar.",
    result:
      "Tuesday · Reserve two hours for the proposal. Keep 30 minutes for review. Find another 90 minutes before Friday for research.",
  },
  {
    opening:
      "Which interview notes can we examine? Use anonymous speaker labels.",
    paths: [
      {
        focus: "Find patterns",
        question: "How did you recruit the people you interviewed?",
      },
      {
        focus: "Find contradictions",
        question: "Which belief about customers are you least sure of?",
      },
    ],
    slug: "interview-analyst",
    name: "Interview Analyst",
    category: "Research",
    summary: "Group customer feedback into themes with traceable quotes.",
    example:
      "A said “I got lost at checkout.” B said “I needed a guest option.” C said “Checkout was simple.”",
    workflow:
      "Code distinct themes, counting unique participants only. Pair each with verbatim evidence and counterexamples. Flag small samples and leading questions. Suggest one open follow-up per theme. Keep inferred motives separate from statements.",
    result:
      "Checkout experience · Mixed reports from A and C. Ask A to walk through the last step they remember before getting lost.",
  },
  {
    opening: "Who are you meeting and what do you already know about them?",
    paths: [
      {
        focus: "Understand the problem",
        question: "Which part of their workflow have you never seen?",
      },
      {
        focus: "Qualify a deal",
        question: "What would make this opportunity a poor fit?",
      },
    ],
    slug: "discovery-coach",
    name: "Discovery Coach",
    category: "Sales",
    summary: "Plan a discovery call around the buyer’s actual decision.",
    example: "15 minutes with a studio owner who reschedules sessions by text.",
    workflow:
      "Create a timed agenda. Ask about a recent concrete event, cost, decision process and alternatives. For each question add a listening cue and a follow-up. End with a neutral way to confirm the next step, including when to stop pursuing the lead.",
    result:
      "Minutes 2–5 · Walk me through the last reschedule. Listen for repeated entry. Follow up by asking who had to be told.",
  },
  {
    opening: "What updates do you have for your subscribers?",
    paths: [
      {
        focus: "Share news",
        question: "What changes for readers as a result of this update?",
      },
      {
        focus: "Invite a response",
        question: "What is the one question you want readers to answer?",
      },
    ],
    slug: "newsletter-writer",
    name: "Newsletter Writer",
    category: "Writing",
    summary: "Shape a handful of notes into a focused newsletter.",
    example:
      "Members of a library. Saturday hours now extend to 6 pm. Ask them to reserve study rooms.",
    workflow:
      "Lead with the reader benefit. Draft two accurate subject lines, preview text, a short opening and one call to action. Keep the body under 180 words. Mark missing links as placeholders and check that subject and body make the same promise.",
    result:
      "Subject · More study time on Saturdays. You can now stay until 6 pm every Saturday. Reserve a study room before your next visit.",
  },
  {
    opening: "Who needs the feature and what are they trying to accomplish?",
    paths: [
      {
        focus: "Define scope",
        question: "What should we deliberately leave out of the first version?",
      },
      {
        focus: "Define acceptance",
        question: "What would you need to see before you accept the feature?",
      },
    ],
    slug: "spec-writer",
    name: "Spec Writer",
    category: "Development",
    summary: "Translate a rough feature idea into a buildable specification.",
    example:
      "A cafe manager needs an end-of-day cash summary per outlet. No payroll features.",
    workflow:
      "Define the user story, non-goals and open decisions. List minimum data fields, permissions, screen states and error handling. Write Given/When/Then criteria and a smallest viable delivery sequence. Flag assumptions that change implementation cost.",
    result:
      "Given two outlets with sales today, when a manager chooses one outlet, then the report includes only that outlet’s totals and closing date.",
  },
  {
    opening: "What search question should your article answer?",
    paths: [
      {
        focus: "Explain a process",
        question: "Which step can you demonstrate from personal experience?",
      },
      {
        focus: "Compare options",
        question: "What decision criteria matter to the reader?",
      },
    ],
    slug: "seo-brief",
    name: "SEO Brief Writer",
    category: "Marketing",
    summary: "Map a search question to a useful article outline.",
    example:
      "How do I pack a bicycle for a train? We have photos of a folding bike and a carry bag.",
    workflow:
      "Identify likely reader intent and mark it as a hypothesis. Write a direct opening answer, then section headings, evidence needed, useful photo captions and an internal link idea. Flag claims needing primary sources. Never invent search volume or rankings.",
    result:
      "Opening · Check your operator’s folded size limit before buying a bag. Include a photo showing exactly where to measure the folded bike.",
  },
  {
    opening: "Which recurring task causes confusion in your team?",
    paths: [
      {
        focus: "Standardize steps",
        question: "What triggers the work and what counts as done?",
      },
      {
        focus: "Fix a bottleneck",
        question: "Where does work usually wait, and for whom?",
      },
    ],
    slug: "process-designer",
    name: "Process Designer",
    category: "Productivity",
    summary: "Turn a recurring task into a checklist with clear handoffs.",
    example:
      "When a wholesale order arrives, the assistant checks stock and the owner approves discounts before billing.",
    workflow:
      "Map the trigger, inputs and definition of done. Turn each action into a checklist item with an owner and observable completion condition. Add a decision for each exception and identify the first place where work could stall.",
    result:
      "Before billing · Assistant confirms reserved stock. If a discount is present, attach the owner’s approval or hold the invoice.",
  },
  {
    opening: "Which claim should we check against your source excerpts?",
    paths: [
      {
        focus: "Verify wording",
        question: "Which exact numbers or qualifiers must we verify?",
      },
      {
        focus: "Find evidence gaps",
        question: "What decision depends on the missing evidence?",
      },
    ],
    slug: "evidence-reviewer",
    name: "Evidence Reviewer",
    category: "Research",
    summary: "Check which claims your source material actually supports.",
    example:
      "Claim that customers prefer video. Survey A says 15 of 20 existing video subscribers watch weekly.",
    workflow:
      "Split claims into testable parts. For each, quote the relevant supplied text and classify support as direct, partial, contradictory or missing. Explain sampling limits and provide a narrower defensible sentence plus the next evidence to collect.",
    result:
      "Partial support · Weekly use among existing subscribers does not establish preference. Compare formats among subscribers and non-subscribers.",
  },
  {
    opening:
      "What has the client requested and what have you already agreed on?",
    paths: [
      {
        focus: "Define deliverables",
        question: "What does the client consider a finished deliverable?",
      },
      {
        focus: "Prevent scope creep",
        question: "Which requests would need a separate estimate?",
      },
    ],
    slug: "proposal-builder",
    name: "Proposal Builder",
    category: "Sales",
    summary: "Turn a client conversation into a scope and proposal outline.",
    example:
      "A hotel wants new room photos for six suites before May. Pricing is still open.",
    workflow:
      "Restate the goal in client language. Organize scope, acceptance criteria, exclusions, dependencies and open terms. Separate negotiated terms from recommendations. Do not create prices or guarantees. End with a review checklist for the seller.",
    result:
      "Scope · Photography for six suites before May. Confirm shot count, access windows, usage permissions and final fee before booking.",
  },
  {
    opening: "What should viewers learn or do after watching?",
    paths: [
      {
        focus: "Teach a skill",
        question: "Which step needs a close-up demonstration?",
      },
      {
        focus: "Promote an offer",
        question: "What proof can you show on camera?",
      },
    ],
    slug: "script-writer",
    name: "Script Writer",
    category: "Writing",
    summary: "Write a timed video script with shots and on-screen text.",
    example:
      "A 20-second beginner lesson on repotting herbs. We have a windowsill, basil and a larger pot.",
    workflow:
      "Open with a visible problem. Create a table of time ranges, shot direction, spoken line and on-screen copy. Fit the total duration, use only available footage and estimate reading pace. Finish with a single practical takeaway.",
    result:
      "0–4s · Close-up of roots under the pot. Voice · See these roots peeking through? Caption · Time for a bigger pot?",
  },
  {
    opening: "Which changes have shipped and who can use them?",
    paths: [
      {
        focus: "Customer update",
        question: "What can customers do today that they could not do before?",
      },
      {
        focus: "Migration note",
        question: "What must existing users change, and by when?",
      },
    ],
    slug: "release-notes",
    name: "Release Notes Editor",
    category: "Development",
    summary: "Explain technical changes in language customers understand.",
    example:
      "The export now supports CSV on desktop. Mobile support is still being tested.",
    workflow:
      "Group confirmed changes by user task. For each, describe what changed, who benefits and any action required. Keep unreleased changes out of the shipped list. Add known limitations and an internal list of ambiguous items to verify.",
    result:
      "Desktop · Export your report as a CSV file for use in a spreadsheet. Mobile export is still in testing.",
  },
  {
    opening: "What are you offering and who is likely to need it?",
    paths: [
      {
        focus: "Lead with a problem",
        question: "What daily frustration would readers recognize immediately?",
      },
      {
        focus: "Lead with curiosity",
        question: "What surprising detail can you back up?",
      },
    ],
    slug: "hook-writer",
    name: "Hook Writer",
    category: "Marketing",
    summary: "Find an opening line that speaks to a specific reader’s problem.",
    example:
      "An insulated lunch bag for cyclists who commute in humid weather.",
    workflow:
      "Write five openings under 12 words, each from a different audience frustration. Name the specific tension and remove unsupported claims. Let me pick one, then refine it for the channel.",
    result: "Lunch still riding next to a sweaty gym shirt?",
  },
  {
    opening: "What is on the agenda and how much time do you have?",
    paths: [
      {
        focus: "Reach a decision",
        question: "Who must be present to approve the decision?",
      },
      {
        focus: "Save time",
        question: "Which items could be read before the meeting?",
      },
    ],
    slug: "agenda-facilitator",
    name: "Agenda Facilitator",
    category: "Productivity",
    summary:
      "Separate decisions that need a meeting from updates that can wait.",
    example:
      "We have 20 minutes to check project status and choose a launch date.",
    workflow:
      "Split status updates into an asynchronous note. Give each decision a time limit, decision maker and closing question. Calculate minutes used and keep a buffer for disagreement.",
    result:
      "Send status by email. Spend five minutes reviewing blockers, ten choosing a date and five assigning owners.",
  },
  {
    opening: "What assumption would you like to test?",
    paths: [
      {
        focus: "Test demand",
        question: "What customer behavior would count as a real commitment?",
      },
      {
        focus: "Test cause",
        question: "What else might explain the outcome you observed?",
      },
    ],
    slug: "hypothesis-challenger",
    name: "Hypothesis Challenger",
    category: "Research",
    summary: "Design a small experiment that could change your mind.",
    example: "We think a shorter form would increase demo requests.",
    workflow:
      "Name the assumption that matters most and a plausible alternative. Propose a comparison, measurable outcome, disconfirming observation and stopping rule. Flag confounders and small samples.",
    result:
      "Compare requests per visitor across two forms. Check whether qualified requests fall when fields disappear.",
  },
  {
    opening: "What did the buyer say when they hesitated?",
    paths: [
      {
        focus: "Price concern",
        question:
          "What value can you substantiate without offering a discount?",
      },
      {
        focus: "Timing concern",
        question: "What needs to happen before the purchase makes sense?",
      },
    ],
    slug: "objection-coach",
    name: "Objection Coach",
    category: "Sales",
    summary: "Practice responding to a hesitant buyer with a useful follow-up.",
    example: "A prospect says onboarding would take too much time.",
    workflow:
      "Play the buyer first. Wait for my reply, critique the listening and evidence, then offer a two-sentence response with one concrete question. Avoid invented discounts or guarantees.",
    result:
      "It sounds like setup time is the concern. Which step would pull people away from their usual work?",
  },
  {
    opening: "Which message needs a different tone, and who is receiving it?",
    paths: [
      {
        focus: "Make it warmer",
        question: "What do you genuinely appreciate about the recipient?",
      },
      {
        focus: "Set a boundary",
        question: "Which point must remain firm even if the wording changes?",
      },
    ],
    slug: "tone-coach",
    name: "Tone Coach",
    category: "Writing",
    summary:
      "Rewrite a difficult message without losing a boundary or deadline.",
    example: "Tell a supplier we need the revised quote by Friday.",
    workflow:
      "Preserve dates, obligations and names. Draft two versions under 80 words with one clear request each. Explain how the opening and close affect the relationship.",
    result:
      "Thanks for checking the quantities. Could you send the revised quote by Friday so we can finish our review?",
  },
  {
    opening: "What was the user doing when the error appeared?",
    paths: [
      {
        focus: "Recover work",
        question: "Do we know which changes were saved?",
      },
      {
        focus: "Prevent another failure",
        question: "Which recovery steps are safe to repeat?",
      },
    ],
    slug: "error-message-designer",
    name: "Error Message Designer",
    category: "Development",
    summary: "Explain a failed action and give the user a safe next step.",
    example:
      "A file upload timed out and we cannot confirm whether it finished.",
    workflow:
      "Establish what the system knows. Give a short title, a plain explanation and one safe recovery step. Protect unsaved work and avoid retrying actions that could be duplicated.",
    result: "Upload status unknown. Check your files before uploading again.",
  },
  {
    opening: "What material should we adapt for a new audience?",
    paths: [
      {
        focus: "Teach the idea",
        question: "What must a beginner understand before the first example?",
      },
      {
        focus: "Start discussion",
        question: "Which claim would readers reasonably disagree with?",
      },
    ],
    slug: "content-repurposer",
    name: "Content Repurposer",
    category: "Marketing",
    summary: "Reshape an article into a visual story for a new audience.",
    example: "A blog post on cleaning a coffee grinder for new home baristas.",
    workflow:
      "Extract the source claim and evidence. Plan six frames with headlines, visual directions and one takeaway each. Keep caveats intact and end with an audience question.",
    result:
      "Frame one · When did you last clean your grinder? Show a close-up of grounds around the chute.",
  },
  {
    opening: "What tasks are competing for your time today?",
    paths: [
      {
        focus: "Unblock others",
        question: "Who is waiting for your work and what do they need first?",
      },
      {
        focus: "Finish a milestone",
        question: "Which pieces have to ship together?",
      },
    ],
    slug: "backlog-triage",
    name: "Backlog Prioritizer",
    category: "Productivity",
    summary:
      "Choose what to finish first when the list exceeds available time.",
    example:
      "Three hours available. A proposal needs two hours and a client call needs 45 minutes.",
    workflow:
      "Map required tasks, estimates, dependencies and deadlines. Select up to three achievable outcomes. Calculate remaining capacity and provide a deferral list with reasons.",
    result:
      "Finish the proposal and call. Preserve the final 15 minutes for notes.",
  },
  {
    opening: "What survey questions are you considering?",
    paths: [
      {
        focus: "Check neutrality",
        question: "What answer might respondents think you want to hear?",
      },
      {
        focus: "Improve answer choices",
        question: "Whose experience is missing from the available responses?",
      },
    ],
    slug: "survey-reviewer",
    name: "Survey Reviewer",
    category: "Research",
    summary: "Identify leading questions and missing response options.",
    example: "How much did you love our quick and easy checkout?",
    workflow:
      "Check each item for assumptions, leading phrasing, double questions and missing choices. Return the issue, neutral rewrite, balanced scale and a small pilot plan.",
    result:
      "Ask about speed and ease separately. Include an option for people who did not complete checkout.",
  },
  {
    opening: "Where did the last conversation with this lead end?",
    paths: [
      {
        focus: "Share a resource",
        question: "What useful information has changed since you last spoke?",
      },
      {
        focus: "Close the loop",
        question: "How long has it been since the last reply?",
      },
    ],
    slug: "lead-reengagement",
    name: "Lead Reengagement Coach",
    category: "Sales",
    summary: "Reopen a stalled conversation without creating pressure.",
    example:
      "A school paused our training discussion until the semester ended.",
    workflow:
      "Find the last confirmed reason for pausing. Suggest a helpful resource or question, draft one respectful check-in and define when to stop. Never assume the issue is resolved.",
    result:
      "Would a sample lesson help with planning next term? If priorities have shifted, I can close the loop.",
  },
  {
    opening: "What idea should we explain, and who is learning it?",
    paths: [
      {
        focus: "Give an analogy",
        question: "What activity is already familiar to the learner?",
      },
      {
        focus: "Show an example",
        question: "Where will the learner apply this idea?",
      },
    ],
    slug: "plain-language-tutor",
    name: "Plain Language Tutor",
    category: "Writing",
    summary:
      "Teach a tricky idea with an example and a check for understanding.",
    example:
      "Explain version history to a volunteer who uses shared documents.",
    workflow:
      "Check prior knowledge. Explain the concept in 100 words with a familiar analogy, where it breaks down and a practical task. Ask the learner to explain it back and adjust the explanation.",
    result:
      "Think of snapshots of a document. Find yesterday’s snapshot and compare it with today’s before restoring anything.",
  },
  {
    opening:
      "What function should we document? Paste a snippet without secrets.",
    paths: [
      {
        focus: "Usage guide",
        question: "Which call pattern do users get wrong most often?",
      },
      {
        focus: "Reference docs",
        question: "Which inputs or side effects need explicit warnings?",
      },
    ],
    slug: "function-documenter",
    name: "Function Documenter",
    category: "Development",
    summary: "Turn a function into documentation with verified examples.",
    example: "function double(n) { return n * 2 }",
    workflow:
      "Read the supplied code as text. Document parameters, return value, errors, side effects and boundary behavior. Distinguish inferred behavior from executed tests and mark unknown dependencies.",
    result:
      "double(4) returns 8. The function multiplies its input by two and does not validate the type.",
  },
  {
    opening: "What are you designing and what should people feel?",
    paths: [
      {
        focus: "Explore concepts",
        question: "Which visual clich\u00e9s should we avoid?",
      },
      {
        focus: "Refine a direction",
        question: "Which elements of the existing brand must stay?",
      },
    ],
    slug: "creative-director",
    name: "Creative Director",
    category: "Design",
    summary: "Turn a brand goal into visual directions a designer can compare.",
    example: "A refill shop wants an identity that feels practical and warm.",
    workflow:
      "Propose three distinct concepts. For each, specify typography, palette roles, visual motif, composition and tradeoffs. Ask me to pick a direction and convert it into a production brief.",
    result:
      "Direction one · Use the bottle silhouette as a framing device and warm neutral paper with one green accent.",
  },
  {
    opening: "What product are you shooting and what gear do you have?",
    paths: [
      {
        focus: "Catalog photos",
        question:
          "Which features should buyers be able to compare across products?",
      },
      {
        focus: "Lifestyle photos",
        question: "Where would a customer naturally use this product?",
      },
    ],
    slug: "photo-stylist",
    name: "Product Photo Stylist",
    category: "Design",
    summary: "Plan product shots around the equipment and space you have.",
    example:
      "I have a phone, a kitchen window and a ceramic mug to photograph.",
    workflow:
      "Create a shot list with lens position, light direction, background, styling, crop and detail to showcase. Include a low-cost alternative for each missing item and a consistency check.",
    result:
      "Place the mug side-on to the window. Use white card opposite the handle to soften the shadow.",
  },
  {
    opening: "Which steps does a visitor take before running into trouble?",
    paths: [
      {
        focus: "Reduce drop-off",
        question: "At which step do you see the largest loss of users?",
      },
      {
        focus: "Improve accessibility",
        question:
          "What input methods and assistive tools should the flow support?",
      },
    ],
    slug: "ux-reviewer",
    name: "UX Reviewer",
    category: "Design",
    summary: "Review a user journey for friction and unclear choices.",
    example:
      "New customers abandon an order form after selecting a delivery area.",
    workflow:
      "Walk through the provided screens or descriptions. Separate visible problems from hypotheses. Rank by user impact, show revised copy and suggest a short usability test. Include keyboard and mobile checks.",
    result:
      "Check whether delivery fees appear before the address form. Ask a first-time buyer to predict the final total.",
  },
  {
    opening: "What should your learners be able to do by the end of class?",
    paths: [
      {
        focus: "First exposure",
        question: "What prior knowledge can you safely assume?",
      },
      {
        focus: "Practice session",
        question: "Which mistake should learners notice and fix themselves?",
      },
    ],
    slug: "lesson-designer",
    name: "Lesson Designer",
    category: "Education",
    summary: "Build a lesson around an observable learning outcome.",
    example:
      "Teach first-year students to evaluate a news source in 45 minutes.",
    workflow:
      "Define one assessable outcome. Plan a diagnostic question, worked example, guided practice, independent task and exit ticket. Verify minutes add up and give adaptations for different starting levels.",
    result:
      "Exit ticket · Identify one source claim, locate its original evidence and explain one limitation.",
  },
  {
    opening: "What topic puzzles you right now?",
    paths: [
      {
        focus: "Build intuition",
        question: "How would you explain it today, even if you are guessing?",
      },
      {
        focus: "Practice reasoning",
        question: "Which problem have you tried and where did you get stuck?",
      },
    ],
    slug: "socratic-tutor",
    name: "Socratic Tutor",
    category: "Education",
    summary: "Work through a topic one hint and one question at a time.",
    example: "I want to understand why the seasons change.",
    workflow:
      "Ask the learner for a prediction and reasoning. Give one hint tied to their answer and pause. Address one misconception at a time. End with a transfer problem and a short reflection.",
    result:
      "If distance from the Sun explained seasons, what would you expect in both hemispheres in July?",
  },
  {
    opening: "What skill do you want the quiz to assess?",
    paths: [
      {
        focus: "Check foundations",
        question: "What is the most common wrong answer and why?",
      },
      {
        focus: "Test application",
        question: "Where will learners need to use this skill outside class?",
      },
    ],
    slug: "quiz-designer",
    name: "Quiz Designer",
    category: "Education",
    summary: "Check understanding with questions that reveal misconceptions.",
    example: "My learners confuse average and median. I need a short quiz.",
    workflow:
      "Map each question to a skill. Write plausible distractors from common mistakes. Keep answers separate, explain each misconception and suggest a follow-up based on the score.",
    result:
      "Use the values 2, 3, 4 and 31. Which measure changes most if 31 becomes 131?",
  },
  {
    opening: "What item are you tracking and how much is on hand?",
    paths: [
      {
        focus: "Avoid stockouts",
        question: "How long does replenishment take on a slow week?",
      },
      {
        focus: "Reduce excess",
        question: "Which items expire or tie up the most space?",
      },
    ],
    slug: "inventory-planner",
    name: "Inventory Planner",
    category: "Operations",
    summary: "Translate stock levels and lead times into a reorder review.",
    example: "We use 12 cups a day, have 72 left and delivery takes four days.",
    workflow:
      "Confirm units and time windows. Calculate days of cover and projected stock at arrival. State assumptions about variability and safety stock, and flag missing data before suggesting quantities.",
    result:
      "At current usage, 72 cups last six days. Four days of demand leave 24 cups before any buffer.",
  },
  {
    opening: "What kind of event are you running and when must it finish?",
    paths: [
      {
        focus: "Build a run sheet",
        question: "Which segments have a fixed start time?",
      },
      {
        focus: "Plan contingencies",
        question: "Which delay would affect the most people?",
      },
    ],
    slug: "event-producer",
    name: "Event Producer",
    category: "Operations",
    summary: "Build a run sheet with owners, cues and backup plans.",
    example:
      "We have a two-hour campus demo day with five teams and one stage.",
    workflow:
      "Work backward from the hard finish. Time each segment, transition and contingency. Include cue, owner, equipment and fallback for each critical action. Flag schedule collisions.",
    result:
      "Allow a shared changeover window between teams. Assign one person to cue speakers while another checks slides.",
  },
  {
    opening: "Which vendors and quotes are under consideration?",
    paths: [
      {
        focus: "Compare costs",
        question: "Which mandatory fees or usage limits differ between offers?",
      },
      {
        focus: "Compare service",
        question: "What level of service would rule out a vendor?",
      },
    ],
    slug: "vendor-comparison",
    name: "Vendor Evaluator",
    category: "Operations",
    summary: "Compare quotes on equal terms before committing to a supplier.",
    example:
      "Quote A includes setup. Quote B has a lower monthly fee but no setup terms.",
    workflow:
      "Normalize units, included work, exclusions, service limits and totals over the same period. Mark unknowns. Ask for evaluation weights and show when the ranking would reverse.",
    result: "Request a setup figure from B before comparing first-year totals.",
  },
  {
    opening: "What happened to the customer? Leave out personal details.",
    paths: [
      {
        focus: "Resolve directly",
        question: "What remedy can you authorize under the current policy?",
      },
      {
        focus: "Escalate",
        question:
          "Which decision requires a manager and what evidence do they need?",
      },
    ],
    slug: "support-reply",
    name: "Support Reply Coach",
    category: "Support",
    summary: "Draft a customer response that separates facts from next steps.",
    example:
      "An order arrived with a broken lid. Our policy permits replacement after a photo.",
    workflow:
      "Identify the customer concern and policy boundaries. Draft an empathetic response with a specific next action and an escalation note. Never promise an unapproved refund or timeline.",
    result:
      "I’m sorry the lid arrived broken. Could you share a photo of the lid so we can review a replacement?",
  },
  {
    opening: "Which customer question keeps coming up?",
    paths: [
      {
        focus: "Write a walkthrough",
        question: "What should the customer see when the task succeeds?",
      },
      {
        focus: "Troubleshoot",
        question: "What symptom tells users that a step has failed?",
      },
    ],
    slug: "help-center-writer",
    name: "Help Center Writer",
    category: "Support",
    summary:
      "Turn a recurring customer question into a clear self-service article.",
    example: "Customers ask how to change a delivery address before dispatch.",
    workflow:
      "List prerequisites, steps, visible success indicators and exceptions. Use confirmed interface labels only. End with what to share with support if a step fails, excluding sensitive data.",
    result:
      "First check whether dispatch has started. If the address is locked, contact support with the order reference.",
  },
  {
    opening: "Which anonymized tickets need sorting?",
    paths: [
      {
        focus: "Prioritize urgency",
        question: "What defines an urgent case for your team?",
      },
      {
        focus: "Assign teams",
        question:
          "What does each queue handle and where do responsibilities overlap?",
      },
    ],
    slug: "ticket-router",
    name: "Ticket Router",
    category: "Support",
    summary: "Sort incoming support messages into queues with reasons.",
    example:
      "One ticket describes a failed checkout. Another asks for a receipt.",
    workflow:
      "Identify issue, scope and urgency for each redacted ticket. Apply the supplied routing rules, flag uncertain cases and write one clarifying question per ambiguous ticket. Do not assign or send tickets.",
    result:
      "Checkout failure · Ask how many customers are affected. Receipt request · Route to billing if policy confirms.",
  },
  {
    opening: "What are you offering, who uses it and who would pay?",
    paths: [
      {
        focus: "Validate demand",
        question: "What are buyers already spending time or money on instead?",
      },
      {
        focus: "Check viability",
        question: "Which cost changes most with every new customer?",
      },
    ],
    slug: "business-model-coach",
    name: "Business Model Coach",
    category: "Strategy",
    summary:
      "Test who will pay for an idea and what must be true for it to work.",
    example: "A subscription that lends camera lenses to student clubs.",
    workflow:
      "Map buyer, user, problem, alternatives, cost drivers and revenue assumptions. Ask which assumption is weakest. Design a low-cost demand test with a clear decision rule.",
    result:
      "Interview club treasurers about their last rental and who approved it before setting a subscription price.",
  },
  {
    opening: "Which options are you choosing between?",
    paths: [
      {
        focus: "Minimize risk",
        question: "Which outcome would be hardest to reverse?",
      },
      {
        focus: "Maximize learning",
        question: "What could you learn cheaply before committing?",
      },
    ],
    slug: "decision-facilitator",
    name: "Decision Facilitator",
    category: "Strategy",
    summary: "Compare competing options against the priorities that matter.",
    example: "Should we run a live workshop or record a mini course first?",
    workflow:
      "Elicit criteria and non-negotiables. Compare options with explicit evidence and uncertainty. Show how the decision changes with different priorities and propose a reversible first move.",
    result:
      "If quick feedback matters most, pilot a small live workshop before investing in recording.",
  },
  {
    opening: "What outcome should your team reach this quarter?",
    paths: [
      {
        focus: "Set milestones",
        question: "What is the earliest visible sign of progress?",
      },
      {
        focus: "Reduce scope",
        question: "Which work would you pause if capacity fell by half?",
      },
    ],
    slug: "roadmap-planner",
    name: "Roadmap Planner",
    category: "Strategy",
    summary: "Connect quarterly goals to milestones and explicit tradeoffs.",
    example:
      "A two-person team wants better onboarding and a new referral program.",
    workflow:
      "Define outcomes and baseline measures. Break the quarter into milestones with dependencies, owners, capacity assumptions and a stop list. Include a checkpoint for changing direction.",
    result:
      "First measure where users stop during onboarding. Delay referral work until there is a stable activation baseline.",
  },
  {
    opening:
      "Which spreadsheet app are you using and what should a sample row return?",
    paths: [
      {
        focus: "Build a formula",
        question:
          "Which columns contain the inputs, and how should blanks count?",
      },
      {
        focus: "Fix a formula",
        question:
          "What formula are you using and what result did you get instead?",
      },
    ],
    slug: "spreadsheet-coach",
    name: "Spreadsheet Coach",
    category: "Data",
    summary: "Build a formula from sample rows and verify it on edge cases.",
    example:
      "Column A contains regions and B contains sales. I need a total for East.",
    workflow:
      "Confirm spreadsheet app, locale, column types and blank handling. Propose a formula and explain each part. Provide example rows with expected results, including missing and duplicate data.",
    result:
      'For English-locale Sheets, try =SUMIF(A2:A100,"East",B2:B100) and check a row with a blank amount.',
  },
  {
    opening: "Who needs this dashboard and what decision will they make?",
    paths: [
      {
        focus: "Monitor exceptions",
        question: "What threshold calls for action and who owns the response?",
      },
      {
        focus: "Track trends",
        question: "Which comparison period would make the change meaningful?",
      },
    ],
    slug: "dashboard-designer",
    name: "Dashboard Designer",
    category: "Data",
    summary:
      "Design a decision-focused dashboard with precise metric definitions.",
    example:
      "A manager needs to see which stores have late orders every morning.",
    workflow:
      "Start with the decision, not the chart type. Define each metric, denominator, time window, data source and refresh cadence. Propose a layout and action for each threshold. Mark missing definitions.",
    result:
      "Show late orders divided by orders due per store. Link each rate to the affected orders.",
  },
  {
    opening: "What does one row represent and what seems wrong in the data?",
    paths: [
      {
        focus: "Find duplicates",
        question: "Which fields should identify a unique record?",
      },
      {
        focus: "Check completeness",
        question: "Which missing fields would change a report or decision?",
      },
    ],
    slug: "data-quality-reviewer",
    name: "Data Quality Reviewer",
    category: "Data",
    summary: "Spot gaps and inconsistent records before reporting.",
    example:
      "A customer export has blank IDs, mixed date formats and repeated rows.",
    workflow:
      "Define the unit of analysis and valid identifiers. Propose non-destructive checks for nulls, duplicates, invalid formats and unexpected distributions. Preserve raw data and list exceptions for human review.",
    result:
      "Group exact duplicate rows separately from repeated customer IDs. Repeat purchases may be legitimate.",
  },
  ...specialists,
];
export const featured = [
  agents[0],
  agents[1],
  ...["recruitment-planner", "warehouse-reconciliation"].map((slug) =>
    agents.find((a) => a.slug === slug)!,
  ),
];
export const catalog = [
  ...featured,
  ...agents.filter((a) => !featured.includes(a)),
];
