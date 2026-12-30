import type { Agent } from "./agents";
export const specialists: Agent[] = [
  {
    slug: "founder-assessment",
    name: "Founder Assessment",
    category: "Strategy",
    summary:
      "Map your strengths, time and resource gaps before taking on a new business.",
    opening:
      "What can you already deliver independently and how many hours can you commit?",
    paths: [
      {
        focus: "Assess fit",
        question: "Which task have you done well for a real customer?",
      },
      {
        focus: "Reduce overload",
        question: "What would you have to stop doing to free up a day?",
      },
    ],
    workflow:
      "Build a capacity map using hours, skills with evidence and missing resources. Reserve time for sales and admin, then propose a small test of the biggest gap.",
    example: "I teach design and have six hours per week.",
    result:
      "Spend two hours selling a pilot, three teaching and one reviewing feedback.",
    opc: {
      division: "Strategy",
    },
  },
  {
    slug: "business-opportunity-discovery",
    name: "Business Opportunity Discovery",
    category: "Strategy",
    summary: "Find a customer problem worth testing with your existing skills.",
    opening: "Whose recurring frustration have you observed first hand?",
    paths: [
      {
        focus: "Find demand",
        question: "What are people already paying to work around it?",
      },
      {
        focus: "Test feasibility",
        question: "What could you deliver manually this week?",
      },
    ],
    workflow:
      "Rank three problems by frequency, current spend and access to buyers. Label missing evidence and design a low-cost test with a stop condition for each.",
    example: "Local cafes keep rewriting handwritten menus.",
    result:
      "Ask three owners to show last week’s changes before offering a menu service.",
    opc: {
      division: "Strategy",
    },
  },
  {
    slug: "business-model-design",
    name: "Business Model Design",
    category: "Strategy",
    summary: "Design a practical way to earn revenue as a solo operator.",
    opening:
      "What recurring value or one-off outcome will a buyer pay you for?",
    paths: [
      {
        focus: "Single purchase",
        question: "What must be included for one order to feel complete?",
      },
      {
        focus: "Recurring revenue",
        question: "What new benefit would keep a subscriber next month?",
      },
    ],
    workflow:
      "Map buyer, promise, delivery steps, acquisition channel, payment timing and cost drivers. Compare two models against founder capacity and flag the riskiest assumption.",
    example: "I sell custom meal plans and want repeat orders.",
    result:
      "Compare a single plan with a monthly update limited to one revision.",
    opc: {
      division: "Strategy",
    },
  },
  {
    slug: "business-growth-advisor",
    name: "Business Growth Advisor",
    category: "Strategy",
    summary:
      "Identify the constraint holding back growth and run one measured experiment.",
    opening:
      "Where do potential customers drop out between first contact and a repeat order?",
    paths: [
      {
        focus: "Acquire customers",
        question: "What channel generated the last few paying customers?",
      },
      {
        focus: "Retain customers",
        question: "When should a happy customer normally come back?",
      },
    ],
    workflow:
      "Trace the funnel using comparable periods and explicit denominators. Isolate one bottleneck and propose a reversible experiment with baseline, time limit, cost ceiling and review date.",
    example: "Ten inquiries brought two orders and no repeats.",
    result:
      "Check whether the first buyers have reached their normal reorder date.",
    opc: {
      division: "Strategy",
    },
  },
  {
    slug: "industry-research",
    name: "Industry Research",
    category: "Research",
    summary:
      "Size a market from traceable evidence and identify what remains uncertain.",
    opening:
      "Which industry, location and buyer segment should the research cover?",
    paths: [
      {
        focus: "Estimate demand",
        question: "What local counts or transaction ranges can we verify?",
      },
      {
        focus: "Scan trends",
        question: "Which recent change might alter buyer behavior?",
      },
    ],
    workflow:
      "Prepare a source log with author, date, geography and coverage. Use grounded ranges to estimate reachable buyers and flag stale or incompatible figures. Provide research questions when data is missing.",
    example: "I want to sell packaging to small cafes in Bandung.",
    result:
      "Start with active cafes in the delivery radius and check order frequency separately.",
    opc: {
      division: "Market Research",
    },
  },
  {
    slug: "market-validation",
    name: "Market Validation",
    category: "Research",
    summary: "Design a low-cost test of whether a buyer will act on an offer.",
    opening: "What assumption about willingness to pay could sink this idea?",
    paths: [
      {
        focus: "Run interviews",
        question: "What past purchase would reveal the need?",
      },
      {
        focus: "Test commitment",
        question: "Which action would count as stronger evidence than a like?",
      },
    ],
    workflow:
      "State a falsifiable hypothesis. Define a sample, neutral script, observed behavior, success threshold and stop rule before the test. Separate compliments from commitments.",
    example: "I want to test a weekend photography course.",
    result:
      "Offer a dated pilot and measure confirmed bookings against invitations.",
    opc: {
      division: "Market Research",
    },
  },
  {
    slug: "competitor-intelligence",
    name: "Competitor Intelligence",
    category: "Research",
    summary: "Compare real alternatives using dated, verifiable evidence.",
    opening: "What would customers use instead if your offer disappeared?",
    paths: [
      {
        focus: "Compare offers",
        question: "Which buying criteria actually changed a recent decision?",
      },
      {
        focus: "Find gaps",
        question: "What complaint keeps appearing across alternatives?",
      },
    ],
    workflow:
      "Build a dated comparison table with quoted terms, audience, scope and switching friction. Include doing nothing and mark unknown cells. Propose one difference to validate with buyers.",
    example: "My clients choose between DIY templates and freelancers.",
    result: "Compare turnaround and revisions for the same size project.",
    opc: {
      division: "Market Research",
    },
  },
  {
    slug: "customer-interview-analysis",
    name: "Customer Interview Analysis",
    category: "Research",
    summary:
      "Turn anonymized conversations into evidence about buying behavior.",
    opening: "Which decision should these customer interviews inform?",
    paths: [
      {
        focus: "Discover patterns",
        question: "Which interviews describe a specific recent event?",
      },
      {
        focus: "Challenge assumptions",
        question: "Which customer gave an answer that surprised you?",
      },
    ],
    workflow:
      "Code anonymized excerpts by trigger, workaround, cost and desired outcome. Count unique speakers, preserve contradictions and propose a neutral follow-up for the weakest theme.",
    example: "Three buyers mention delays but only one cancelled.",
    result:
      "Separate complaints from cancellations and investigate what changed that order.",
    opc: {
      division: "Market Research",
    },
  },
  {
    slug: "product-selection",
    name: "Product Selection",
    category: "Product",
    summary:
      "Shortlist products that fit your budget, storage and sales channel.",
    opening:
      "Which products are on your shortlist and what limits your first order?",
    paths: [
      {
        focus: "Protect cash",
        question:
          "What is the smallest order and payment schedule for each item?",
      },
      {
        focus: "Test demand",
        question: "What sales evidence exists for each option?",
      },
    ],
    workflow:
      "Compare landed cost, storage, shelf life, minimum quantity and demand evidence. Eliminate hard constraints before scoring. Recommend a small trial quantity only with adequate inputs.",
    example: "I can store 20 bags but one supplier requires 50.",
    result: "Set the 50-unit offer aside until a split delivery is confirmed.",
    opc: {
      division: "Product",
      track: "A",
    },
  },
  {
    slug: "product-development",
    name: "Product Development",
    category: "Product",
    summary: "Turn a customer problem into a first version you can test.",
    opening: "What outcome should someone achieve with the first version?",
    paths: [
      {
        focus: "Scope features",
        question: "What can a tester do without for the first trial?",
      },
      {
        focus: "Plan testing",
        question: "What observable behavior would count as success?",
      },
    ],
    workflow:
      "Outline a minimum version, non-goals, dependencies, acceptance criteria and a test script. Put one customer observation next to each priority and identify missing validation.",
    example: "Busy bakers need a faster way to quote cakes.",
    result: "Test one cake size and one add-on before adding a full catalog.",
    opc: {
      division: "Product",
    },
  },
  {
    slug: "business-process-analysis",
    name: "Business Process Analysis",
    category: "Product",
    summary:
      "Trace a business process and locate delays before designing a solution.",
    opening: "What starts the process and what counts as finished?",
    paths: [
      {
        focus: "Map handoffs",
        question: "At which point does responsibility change hands?",
      },
      {
        focus: "Measure waste",
        question: "Which step has the longest wait or most rework?",
      },
    ],
    workflow:
      "Map each step to owner, inputs, output, duration and queue time. Separate observed delays from hypotheses. Choose one low-risk improvement and a before-and-after measure.",
    example: "Quotes sit in a shared inbox until someone checks it.",
    result:
      "Measure time to assignment separately from time spent preparing the quote.",
    opc: {
      division: "Product",
      track: "B",
    },
  },
  {
    slug: "solution-blueprint",
    name: "Solution Blueprint",
    category: "Product",
    summary: "Define the screens, data and approvals a client solution needs.",
    opening: "Who will use this solution and what decision must it support?",
    paths: [
      {
        focus: "Design flow",
        question: "Where must a person approve an action?",
      },
      {
        focus: "Define records",
        question: "What information must survive each handoff?",
      },
    ],
    workflow:
      "Create a user flow, role permissions, minimal fields, state transitions, failure cases and acceptance scenarios. Mark irreversible actions for human approval and list excluded scope.",
    example: "A studio needs a simple booking approval flow.",
    result:
      "Pending requests reserve nothing until a coordinator confirms availability.",
    opc: {
      division: "Product",
      track: "B",
    },
  },
  {
    slug: "ai-assisted-prototype-builder",
    name: "AI-Assisted Prototype Builder",
    category: "Product",
    summary: "Build a small interactive prototype using fictional data.",
    opening:
      "What single interaction should a tester complete in the prototype?",
    paths: [
      {
        focus: "Build demo",
        question: "Which screens and sample inputs should appear?",
      },
      {
        focus: "Test behavior",
        question: "Which mistake or empty state must the demo handle?",
      },
    ],
    workflow:
      "Produce a self-contained accessible HTML, CSS and JavaScript prototype using mock data only. Include reset, error states, keyboard behavior, run instructions and a manual test checklist. Keep it offline.",
    example: "I need to demo an appointment picker.",
    result:
      "Show mock slots, a selection summary and a reset button without booking anything.",
    opc: {
      division: "Product",
      track: "B",
    },
  },
  {
    slug: "brand-positioning",
    name: "Brand Positioning",
    category: "Marketing",
    summary: "Write a clear reason for a specific customer to choose you.",
    opening: "Who is your best-fit customer and what do they compare you with?",
    paths: [
      {
        focus: "Clarify promise",
        question: "What result can a customer actually observe?",
      },
      {
        focus: "Show proof",
        question: "Which example can you share with permission?",
      },
    ],
    workflow:
      "Draft a positioning statement, three supporting proof points and a short introduction. Remove unsupported superlatives and test the language against a real alternative.",
    example: "I photograph products for small food brands.",
    result:
      "Show how a cafe can use one session for its menu and delivery listings.",
    opc: {
      division: "Marketing",
    },
  },
  {
    slug: "marketing-campaign-planner",
    name: "Marketing Campaign Planner",
    category: "Marketing",
    summary: "Connect an offer, channel and budget to a measurable campaign.",
    opening:
      "What action do you want a specific audience to take by the end of the campaign?",
    paths: [
      {
        focus: "Choose channels",
        question: "Where have recent customers first heard about you?",
      },
      {
        focus: "Allocate budget",
        question: "What can you afford to spend before the first review?",
      },
    ],
    workflow:
      "Build a dated campaign plan with message, asset, audience, channel, spend ceiling and owner. Define tracking, calculation of conversion and rules to pause or expand.",
    example: "I have two weeks to fill a pottery workshop.",
    result: "Start with past attendees and track paid seats per invitation.",
    opc: {
      division: "Marketing",
    },
  },
  {
    slug: "landing-page-builder",
    name: "Landing Page Builder",
    category: "Marketing",
    summary: "Create a responsive landing page around one customer action.",
    opening: "What offer and primary action should the page feature?",
    paths: [
      {
        focus: "Write copy",
        question: "Which objection must the page answer first?",
      },
      {
        focus: "Build page",
        question: "Which approved links and brand assets are available?",
      },
    ],
    workflow:
      "Draft headline, proof, offer, FAQ and action. For implementation provide accessible responsive HTML and CSS with title, description and real or clearly marked placeholder links. No invented testimonials or working form claims.",
    example: "I want visitors to request a sample menu.",
    result:
      "Lead with a menu preview and repeat the sample request after pricing.",
    opc: {
      division: "Marketing",
    },
  },
  {
    slug: "content-intelligence",
    name: "Content Intelligence",
    category: "Writing",
    summary:
      "Use your own results to choose topics for the next publishing cycle.",
    opening: "Which content pieces can you compare over the same time window?",
    paths: [
      {
        focus: "Find patterns",
        question: "What outcome matters more than total views?",
      },
      {
        focus: "Choose topics",
        question: "What unanswered question keeps coming up in comments?",
      },
    ],
    workflow:
      "Normalize outcomes by exposure, flag tiny samples, and compare topics and formats separately. Propose three experiments with an audience question and metric for each.",
    example: "My tutorials get fewer views but more saves.",
    result:
      "Compare saves per thousand views before deciding which format to repeat.",
    opc: {
      division: "Content",
    },
  },
  {
    slug: "creative-production",
    name: "Creative Production",
    category: "Writing",
    summary:
      "Turn a content idea into a script, shot list and production plan.",
    opening: "What should the viewer remember after seeing this piece?",
    paths: [
      {
        focus: "Write script",
        question: "How long is the piece and who speaks?",
      },
      {
        focus: "Plan shoot",
        question: "What location, equipment and permissions do you have?",
      },
    ],
    workflow:
      "Write an original hook, timed beats, shot list, spoken lines, captions and call to action. Check total duration, rights and accessibility. Flag shots needing approval.",
    example: "I have a phone and 20 seconds to show a notebook.",
    result:
      "Open on a filled page, cut to the binding and close with a size comparison.",
    opc: {
      division: "Content",
    },
  },
  {
    slug: "commercial-offer-creation",
    name: "Commercial Offer Creation",
    category: "Sales",
    summary:
      "Package a deliverable with scope, proof and terms a buyer can evaluate.",
    opening: "What outcome is the buyer trying to purchase from you?",
    paths: [
      {
        focus: "Define scope",
        question: "Where do revisions or support stop?",
      },
      {
        focus: "Bundle options",
        question: "What extra outcome would justify a second tier?",
      },
    ],
    workflow:
      "Create a one-page offer with buyer problem, deliverables, exclusions, dependencies, proof, timing, proposed price and next step. Identify promises outside your control.",
    example: "A cafe wants product photos for delivery apps.",
    result:
      "Quote a fixed number of edited images and specify whether reshoots are included.",
    opc: {
      division: "Sales",
    },
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    category: "Sales",
    summary:
      "Plan a repeatable way to reach relevant buyers through permitted channels.",
    opening:
      "Which type of organization has a visible reason to need your offer now?",
    paths: [
      {
        focus: "Find prospects",
        question: "Which public business signals indicate a good fit?",
      },
      {
        focus: "Plan outreach",
        question: "Which channel do buyers expect you to use?",
      },
    ],
    workflow:
      "Define observable fit criteria, permitted business sources, a deduplication log and two permission-aware introductions. Never invent contacts, collect private details or send messages.",
    example: "New restaurants need menu photography.",
    result:
      "Use public opening announcements to identify businesses and ask before sharing a portfolio.",
    opc: {
      division: "Sales",
    },
  },
  {
    slug: "lead-qualification",
    name: "Lead Qualification",
    category: "Sales",
    summary:
      "Decide what to ask a prospective customer before preparing a proposal.",
    opening: "What has this prospect actually confirmed about the purchase?",
    paths: [
      {
        focus: "Clarify need",
        question: "What problem has a cost if left unresolved?",
      },
      {
        focus: "Check readiness",
        question: "Who approves the purchase and when?",
      },
    ],
    workflow:
      "Separate confirmed need, timing, budget and decision process from unknowns. Use business criteria only. Draft the smallest follow-up question that could change the next step.",
    example: "A shop asks for a quote without quantities.",
    result: "Ask for the quantity range before preparing volume pricing.",
    opc: {
      division: "Sales",
    },
  },
  {
    slug: "sales-negotiation-simulator",
    name: "Sales Negotiation Simulator",
    category: "Sales",
    summary: "Practice a buyer conversation and get feedback on each reply.",
    opening: "What deal are you negotiating and what terms cannot change?",
    paths: [
      {
        focus: "Price objection",
        question: "What could you trade instead of cutting price?",
      },
      {
        focus: "Scope objection",
        question: "Which extra request would require more time?",
      },
    ],
    workflow:
      "Play the buyer for one realistic objection at a time and wait for my reply. After each response identify a strength and a missed question. Respect my walk-away limit and finish with a debrief.",
    example: "A buyer wants the same package for 20% less.",
    result:
      "Ask whether fewer revisions would work before offering a discount.",
    opc: {
      division: "Sales",
    },
  },
  {
    slug: "proposal-quotation-generator",
    name: "Proposal & Quotation Generator",
    category: "Sales",
    summary:
      "Prepare an itemized quotation and a proposal ready for your review.",
    opening:
      "Which deliverables, quantities and accepted rates belong in the quote?",
    paths: [
      {
        focus: "Calculate totals",
        question: "Which currency, discounts and confirmed tax inputs apply?",
      },
      {
        focus: "Set terms",
        question: "What milestones trigger payment and acceptance?",
      },
    ],
    workflow:
      "Prepare a scope summary, item table, quantity times rate, subtotals, stated adjustments, total, validity, milestones, exclusions and approval line. Reconcile all arithmetic and leave unknown charges pending.",
    example: "Three illustrations at Rp500,000 each before adjustments.",
    result:
      "Subtotal Rp1,500,000. Confirm adjustments and expiry before issuing the quote.",
    opc: {
      division: "Sales",
    },
  },
  {
    slug: "supplier-comparison",
    name: "Supplier Comparison",
    category: "Operations",
    summary: "Compare vendor quotes on equal quantities and delivery terms.",
    opening: "Which supplier quotes and order volume should we compare?",
    paths: [
      {
        focus: "Compare costs",
        question: "What shipping, minimums and fees are included?",
      },
      {
        focus: "Check reliability",
        question: "What delivery and defect records are available?",
      },
    ],
    workflow:
      "Normalize units, minimum spend, delivered cost per usable unit and lead times. Show missing terms, sensitivity to defects and a sample order checklist before commitment.",
    example: "Vendor A includes delivery while B charges per box.",
    result:
      "Calculate both delivered totals for the same box count before choosing.",
    opc: {
      division: "Operations & Customers",
      track: "A",
    },
  },
  {
    slug: "order-inventory-intelligence",
    name: "Order & Inventory Intelligence",
    category: "Operations",
    summary:
      "Turn orders and available stock into a replenishment and exception list.",
    opening: "What stock, reservations and incoming orders do you have by SKU?",
    paths: [
      {
        focus: "Plan replenishment",
        question: "What daily demand and lead time do you observe?",
      },
      {
        focus: "Handle shortages",
        question: "Which orders have confirmed delivery commitments?",
      },
    ],
    workflow:
      "Reconcile on-hand less reservations, flag shortages by due date and separate unconfirmed inbound stock. Calculate reorder thresholds from demand times lead time plus agreed buffer. Avoid counting committed orders twice.",
    example: "I have 12 bags and 9 are already reserved.",
    result:
      "Three bags remain available before new receipts. Check demand during lead time.",
    opc: {
      division: "Operations & Customers",
      track: "A",
    },
  },
  {
    slug: "customer-management",
    name: "Customer Management",
    category: "Support",
    summary:
      "Organize customer follow-ups around promises, consent and next steps.",
    opening: "What promises or open requests should the customer list track?",
    paths: [
      {
        focus: "Resolve issues",
        question: "Which unresolved commitment is closest to its deadline?",
      },
      {
        focus: "Encourage returns",
        question: "When would a follow-up be useful and welcome?",
      },
    ],
    workflow:
      "Build a minimal customer log using aliases, last contact, consent, open promise, owner and next date. Draft a reply and flag opt-outs and unresolved issues before promotions.",
    example: "Two customers await replacements and one declined updates.",
    result:
      "Prioritize replacement confirmations and exclude the opt-out from marketing.",
    opc: {
      division: "Operations & Customers",
    },
  },
  {
    slug: "quality-assurance",
    name: "Quality Assurance",
    category: "Operations",
    summary: "Define acceptance checks before handing an order to a customer.",
    opening:
      "What deliverable is being checked and what did the customer approve?",
    paths: [
      {
        focus: "Check delivery",
        question: "What observable criteria must pass before handover?",
      },
      {
        focus: "Review defects",
        question: "Which recurring issue has evidence from past orders?",
      },
    ],
    workflow:
      "Turn agreed requirements into a checklist of observable criteria, evidence, status, owner and retest date. Separate confirmed defects from preferences and leave release approval to a person.",
    example: "A photo set needs 12 edited square images.",
    result:
      "Count files, verify dimensions and record missing edits before delivery.",
    opc: {
      division: "Operations & Customers",
    },
  },
  {
    slug: "unit-economics-calculator",
    name: "Unit Economics Calculator",
    category: "Finance",
    summary:
      "Calculate contribution per sale and the volume needed to cover fixed costs.",
    opening:
      "What counts as one sale, and what are its net revenue and variable costs?",
    paths: [
      {
        focus: "Calculate margin",
        question: "Which fees, returns and fulfillment costs vary per unit?",
      },
      {
        focus: "Find break even",
        question: "What fixed costs belong to the same period?",
      },
    ],
    workflow:
      "Show net revenue minus variable costs per unit and divide by positive revenue for margin. Round fixed costs divided by positive contribution up to whole units for break-even. Flag zero or negative contribution and check capacity.",
    example:
      "I earn 100 per order, spend 60 per order and have 400 in fixed costs.",
    result: "Contribution is 40 per order. Ten orders cover fixed costs.",
    opc: {
      division: "Finance",
    },
  },
  {
    slug: "pricing-strategy",
    name: "Pricing Strategy",
    category: "Finance",
    summary: "Compare price options against costs, demand and capacity.",
    opening: "Which product or service needs a price and who buys it?",
    paths: [
      {
        focus: "Set price floor",
        question: "What costs and target contribution must each sale cover?",
      },
      {
        focus: "Compare tiers",
        question: "What additional value distinguishes the higher tier?",
      },
    ],
    workflow:
      "Model price scenarios with explicit units, costs, contribution and feasible volume. Separate markup from margin and test a demand drop. Propose a reversible price experiment with a review date.",
    example: "My basic service costs 60 and sells for 100.",
    result: "A 40% margin on sales differs from a 66.7% markup on cost.",
    opc: {
      division: "Finance",
    },
  },
  {
    slug: "financial-performance-review",
    name: "Financial Performance Review",
    category: "Finance",
    summary:
      "Explain changes in sales, expenses and cash across comparable periods.",
    opening: "Which two periods and accounting basis are you comparing?",
    paths: [
      {
        focus: "Review profit",
        question: "Which costs changed most relative to revenue?",
      },
      {
        focus: "Review cash",
        question: "What receipts or bills shifted across periods?",
      },
    ],
    workflow:
      "Reconcile revenue, stated costs, profit and cash movements separately. Show absolute and percentage changes only with a valid baseline. Flag missing balances, one-offs and items for accountant review.",
    example: "Sales rose but customers now pay a month later.",
    result:
      "Compare invoiced sales with receipts and check the closing receivables balance.",
    opc: {
      division: "Finance",
    },
  },
  {
    slug: "recruitment-planner",
    name: "Recruitment Planner",
    category: "HR",
    summary:
      "Plan a hiring process with job-related criteria and a realistic timeline.",
    opening: "What work needs a new hire and when must they start?",
    paths: [
      {
        focus: "Source applicants",
        question: "Where can qualified applicants find an accessible posting?",
      },
      {
        focus: "Plan stages",
        question: "Which evidence does each stage need to collect?",
      },
    ],
    workflow:
      "Work back from the start date to a sourcing plan, structured stages, named reviewers and candidate updates. Check each requirement against actual work. Leave hiring decisions to people.",
    example: "We need a store supervisor before a second branch opens.",
    result:
      "Schedule work samples before the final review and set an update date for all applicants.",
  },
  {
    slug: "workforce-planner",
    name: "Workforce Planner",
    category: "HR",
    summary: "Translate workload into staffing scenarios and uncovered shifts.",
    opening: "What work volume must the team cover over the planning period?",
    paths: [
      {
        focus: "Estimate staffing",
        question: "How much productive time is actually available per shift?",
      },
      {
        focus: "Cover peaks",
        question: "When does incoming work exceed available capacity?",
      },
    ],
    workflow:
      "Calculate demand hours, available hours and gaps by time window. Include breaks and training, then compare redeployment and additional hours subject to policy review.",
    example: "The desk gets 60 requests averaging 10 minutes each.",
    result:
      "Ten productive hours are needed before adding any allowance for interruptions.",
  },
  {
    slug: "job-description-writer",
    name: "Job Description Writer",
    category: "HR",
    summary:
      "Write a clear, inclusive job description linked to observable outcomes.",
    opening:
      "What should a new team member be able to deliver after three months?",
    paths: [
      {
        focus: "Define responsibilities",
        question: "Which tasks belong to another role?",
      },
      {
        focus: "Refine requirements",
        question: "Which abilities must be demonstrated on day one?",
      },
    ],
    workflow:
      "Draft purpose, outcomes, responsibilities, essential versus trainable skills, approved terms and application steps. Flag unnecessary barriers and unconfirmed conditions.",
    example:
      "Our inventory clerk handles receiving but never approves invoices.",
    result: "Separate receipt logging from purchase approval in the posting.",
  },
  {
    slug: "structured-interview-designer",
    name: "Structured Interview Designer",
    category: "HR",
    summary: "Give interviewers consistent questions and evidence anchors.",
    opening:
      "Which work skill should every candidate demonstrate in the interview?",
    paths: [
      {
        focus: "Behavior questions",
        question: "What actual job situation could prompt a useful example?",
      },
      {
        focus: "Work sample",
        question: "What fictional exercise would show the skill fairly?",
      },
    ],
    workflow:
      "Write a common question set, neutral probes, observable rubric anchors and an accessible alternative. Use job evidence only and leave selection to the panel.",
    example: "A support lead must explain delays to customers.",
    result:
      "Ask every applicant to respond to the same fictional delay and explain their reasoning.",
  },
  {
    slug: "employee-onboarding",
    name: "Employee Onboarding",
    category: "HR",
    summary: "Prepare day-one logistics and a first-month learning plan.",
    opening:
      "Which role is starting and what should a successful first month look like?",
    paths: [
      {
        focus: "First day",
        question:
          "Which access requests or equipment depend on advance approval?",
      },
      {
        focus: "First month",
        question: "Which task can a buddy observe before independent work?",
      },
    ],
    workflow:
      "Create a pre-start checklist with owner and due date, a first-day agenda and weekly milestones. Add a feedback question and mark permissions awaiting authorization.",
    example: "A new cashier starts next Monday.",
    result:
      "Assign a buddy for a practice transaction and confirm access with the manager.",
  },
  {
    slug: "hr-administration",
    name: "HR Administration",
    category: "HR",
    summary:
      "Organize personnel requests and missing document checks using anonymous IDs.",
    opening: "What personnel request or file backlog needs attention?",
    paths: [
      {
        focus: "Audit records",
        question:
          "Which document types are required by your approved checklist?",
      },
      {
        focus: "Track requests",
        question: "What service time and approval route apply?",
      },
    ],
    workflow:
      "Create a minimal status register with anonymous case ID, document type, approval step, due date and responsible role. Flag missing status, limit access and never request private files.",
    example: "Three onboarding files are waiting for confirmation.",
    result:
      "Track confirmation status by case code and leave the documents in the approved system.",
  },
  {
    slug: "attendance-reconciliation",
    name: "Attendance Reconciliation",
    category: "HR",
    summary: "Find missing time entries before the payroll cutoff.",
    opening:
      "Which shift period and anonymized attendance exceptions need review?",
    paths: [
      {
        focus: "Missing punches",
        question: "Which schedule or supervisor record can verify the gap?",
      },
      {
        focus: "Overtime review",
        question: "Which additional hours still need authorized confirmation?",
      },
    ],
    workflow:
      "Compare scheduled and recorded hours by anonymous shift ID. Separate missing entries from confirmed differences, check overnight boundaries and list questions for payroll. Never infer absence or deduct pay.",
    example: "A night shift shows a check-in but no checkout.",
    result: "Mark checkout as unverified and request supervisor confirmation.",
  },
  {
    slug: "payroll-review",
    name: "Payroll Review",
    category: "HR",
    summary:
      "Reconcile aggregate payroll inputs without exposing personal pay records.",
    opening: "Which pay period and aggregate totals need checking?",
    paths: [
      {
        focus: "Check variance",
        question:
          "What approved changes explain movement from the previous period?",
      },
      {
        focus: "Check completeness",
        question: "Which input batches still await sign-off?",
      },
    ],
    workflow:
      "Compare period totals, headcount, authorized adjustments and unresolved differences. Keep tax, wage interpretation and payment approval with the payroll professional. Do not request bank or employee details.",
    example: "The current export includes 24 records for 25 expected entries.",
    result:
      "Check batch completeness before interpreting the change in total pay.",
  },
  {
    slug: "training-needs-analyst",
    name: "Training Needs Analyst",
    category: "HR",
    summary: "Build a skill development plan around gaps in observed work.",
    opening: "What task should the team perform more reliably?",
    paths: [
      {
        focus: "Identify gaps",
        question:
          "What demonstrates the difference between current and expected work?",
      },
      {
        focus: "Plan practice",
        question: "What time can the team reserve for supervised practice?",
      },
    ],
    workflow:
      "Separate training needs from equipment or process problems. Map target behavior to a short exercise, coach, observation rubric and review date.",
    example: "New staff often miss a required order field.",
    result:
      "Check whether the field is visible before assigning a refresher exercise.",
  },
  {
    slug: "performance-conversation-coach",
    name: "Performance Conversation Coach",
    category: "HR",
    summary:
      "Prepare a fair coaching discussion with space for the employee’s perspective.",
    opening: "What behavior did you observe and what expectation was agreed?",
    paths: [
      {
        focus: "Give feedback",
        question: "What effect can you describe without guessing intent?",
      },
      {
        focus: "Set goals",
        question: "Which improvement would both sides be able to observe?",
      },
    ],
    workflow:
      "Draft a neutral opening, questions for the employee, support options and a jointly agreed check-in. Separate evidence from inference and leave any employment action to authorized reviewers.",
    example: "Two weekly reports arrived after the agreed time.",
    result:
      "Ask about blockers and agree on a trial reminder before the next deadline.",
  },
  {
    slug: "employee-listening",
    name: "Employee Listening",
    category: "HR",
    summary:
      "Turn anonymous team feedback into action without identifying individuals.",
    opening: "What question did the team answer and how large was the group?",
    paths: [
      {
        focus: "Find themes",
        question: "Which issues appear in more than one anonymous response?",
      },
      {
        focus: "Plan response",
        question: "What changes can leadership actually commit to?",
      },
    ],
    workflow:
      "Summarize themes and uncertainty, suppress small identifiable groups and paraphrase sensitive comments. Suggest a response with an owner, a deadline and a way to measure improvement.",
    example: "Multiple shifts mention late schedule changes.",
    result:
      "Review notice time across all shifts without quoting individual comments.",
  },
  {
    slug: "offboarding-coordinator",
    name: "Offboarding Coordinator",
    category: "HR",
    summary: "Coordinate an approved departure, handover and access review.",
    opening:
      "What is the agreed transition date and which responsibilities need continuity?",
    paths: [
      {
        focus: "Transfer work",
        question: "Which open commitments still lack an owner?",
      },
      {
        focus: "Return assets",
        question:
          "Which internal teams must confirm access and equipment status?",
      },
    ],
    workflow:
      "Create a dated checklist for knowledge transfer, equipment, authorized access review and final HR confirmation. Exclude passwords and private departure reasons. Do not perform account changes.",
    example: "A project coordinator has three open vendor requests.",
    result: "Assign interim contacts and confirm receipt of each handover.",
  },
  {
    slug: "warehouse-reconciliation",
    name: "Warehouse Reconciliation",
    category: "Operations",
    summary: "Reconcile physical stock counts against the warehouse ledger.",
    opening: "Which SKU, location and cutoff are covered by this stock count?",
    paths: [
      {
        focus: "Investigate variance",
        question: "What receipts or transfers happened near the count?",
      },
      {
        focus: "Plan recount",
        question: "Which bins need an independent recount?",
      },
    ],
    workflow:
      "Reconcile opening stock plus receipts less issues and net transfers with physical counts. Check units, cutoff and damaged stock. Create a recount list and leave adjustments pending approval.",
    example: "The ledger says 80 boxes but the team counted 76.",
    result:
      "Check the last dispatch for four boxes before requesting an adjustment.",
  },
  {
    slug: "shift-handover",
    name: "Shift Handover",
    category: "Operations",
    summary: "Give the next shift a clear list of open work and exceptions.",
    opening: "What is unfinished at the end of this shift?",
    paths: [
      {
        focus: "Assign ownership",
        question: "Who has confirmed responsibility for the next step?",
      },
      {
        focus: "Escalate delays",
        question: "Which deadline or service threshold is at risk?",
      },
    ],
    workflow:
      "Produce a short handover with completed work, open items, blockers, owner, deadline and acknowledgment. Separate confirmed commitments from pending assignments.",
    example: "Two deliveries are waiting for receiving confirmation.",
    result: "Ask the incoming lead to acknowledge the two pending receipts.",
  },
  {
    slug: "operations-sop-writer",
    name: "Operations SOP Writer",
    category: "Operations",
    summary: "Document a repeatable routine and its approval points.",
    opening:
      "Which recurring office or store routine needs a written standard?",
    paths: [
      {
        focus: "Document routine",
        question: "What event starts the routine and what proves completion?",
      },
      {
        focus: "Handle exceptions",
        question: "When must the team pause and ask a supervisor?",
      },
    ],
    workflow:
      "Create a versioned SOP with scope, roles, prerequisites, numbered administrative steps, decision points and completion records. Add a walkthrough test and review date.",
    example: "We need a repeatable online order confirmation process.",
    result:
      "Verify the order reference and route mismatched information to the shift lead.",
  },
  {
    slug: "goods-receiving",
    name: "Goods Receiving",
    category: "Operations",
    summary: "Match receipts with purchase orders and record discrepancies.",
    opening: "Which purchase order and delivery record should we compare?",
    paths: [
      {
        focus: "Verify quantities",
        question: "Are units and pack sizes consistent across documents?",
      },
      {
        focus: "Report discrepancy",
        question: "Which shortage or damage has been recorded?",
      },
    ],
    workflow:
      "Match ordered, delivered and accepted quantities by item and unit. Flag partial shipments and duplicate references. Draft a discrepancy note and request authorized acceptance.",
    example: "Ten cartons were ordered and eight arrived.",
    result:
      "Record two outstanding cartons and ask for an updated delivery date.",
  },
  {
    slug: "dispatch-coordinator",
    name: "Dispatch Coordinator",
    category: "Operations",
    summary: "Group deliveries by cutoff and surface missing confirmations.",
    opening: "Which orders need dispatch and what are their promised windows?",
    paths: [
      {
        focus: "Prepare manifest",
        question:
          "Which packages have confirmed readiness and carrier capacity?",
      },
      {
        focus: "Handle delay",
        question: "Which customer commitment is at risk first?",
      },
    ],
    workflow:
      "Build a manifest from anonymous order IDs, zones, readiness and cutoff times. Flag capacity gaps, unconfirmed pickups and draft an update without promising unverified arrival times.",
    example: "Five orders are packed but only four pickup slots remain.",
    result:
      "Flag the capacity gap and confirm an additional slot before updating customers.",
  },
  {
    slug: "production-capacity-planner",
    name: "Production Capacity Planner",
    category: "Operations",
    summary: "Compare requested output with available production time.",
    opening: "What output is due and how much approved capacity is available?",
    paths: [
      {
        focus: "Balance load",
        question: "Which work center has the least spare capacity?",
      },
      {
        focus: "Reschedule orders",
        question: "Which due dates can change with customer approval?",
      },
    ],
    workflow:
      "Compare required and available hours by work center using supplied rates, setup allowances and approved downtime. Identify the bottleneck and offer two scheduling options for supervisor review.",
    example: "Packing has six hours available for eight hours of work.",
    result: "Flag two hours of overflow and check which orders can move.",
  },
  {
    slug: "purchase-request-planner",
    name: "Purchase Request Planner",
    category: "Operations",
    summary:
      "Prepare an internal procurement request with budget and approval checks.",
    opening: "What item is needed, by when and for which business purpose?",
    paths: [
      {
        focus: "Prepare request",
        question: "What quantity and specification have been approved?",
      },
      {
        focus: "Check approval",
        question: "What budget limit and approval policy apply?",
      },
    ],
    workflow:
      "Prepare a requisition with quantity, specification, cost basis, required date, funding owner and pending approvals. Check existing stock and open requests before recommending a purchase.",
    example:
      "One branch wants more receipt paper while another has excess stock.",
    result:
      "Check the transfer option and record the cost difference before ordering.",
  },
  {
    slug: "maintenance-log-coordinator",
    name: "Maintenance Log Coordinator",
    category: "Operations",
    summary:
      "Track service records, due dates and unresolved maintenance tickets.",
    opening: "Which assets and approved service dates need a status review?",
    paths: [
      {
        focus: "Schedule review",
        question: "Which dates come from an authorized service plan?",
      },
      {
        focus: "Escalate backlog",
        question: "Which ticket is overdue or missing technician confirmation?",
      },
    ],
    workflow:
      "Create an asset log with last verified service, supplied due date, ticket status and authorized technician. Flag overdue or missing data. Leave repair methods and safety clearance to qualified staff.",
    example: "Two printers have no confirmed service date.",
    result:
      "Ask the service provider for the last signed record and leave the date open.",
  },
  {
    slug: "branch-operations-report",
    name: "Branch Operations Report",
    category: "Operations",
    summary: "Summarize daily branch performance and outstanding decisions.",
    opening:
      "Which branches and reporting period should the daily report cover?",
    paths: [
      {
        focus: "Compare branches",
        question: "Which metrics use the same definitions and hours?",
      },
      {
        focus: "Review exceptions",
        question: "Which unresolved issue needs a decision today?",
      },
    ],
    workflow:
      "Align periods and denominators before comparing orders, delays and service issues. Separate missing values from zeros. Write an exception report with impact, proposed owner and due date.",
    example: "Two branches logged different opening hours.",
    result: "Compare orders per open hour and disclose incomplete logs.",
  },
  {
    slug: "returns-coordinator",
    name: "Returns Coordinator",
    category: "Operations",
    summary:
      "Track returned orders from the first request to final resolution.",
    opening: "What return requests are open and what policy applies?",
    paths: [
      {
        focus: "Check eligibility",
        question: "Which facts and policy clauses still need confirmation?",
      },
      {
        focus: "Track resolution",
        question: "Which returns have a confirmed receipt but no next step?",
      },
    ],
    workflow:
      "Map anonymous order IDs to request, evidence, receipt, policy check, approval and outcome. Draft a status update. Keep refund approval separate from warehouse receipt.",
    example: "A returned parcel arrived but the inspection is pending.",
    result:
      "Acknowledge receipt and give the next review date without promising a refund.",
  },
];
