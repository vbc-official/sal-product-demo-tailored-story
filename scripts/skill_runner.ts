import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "354",
  "slug": "sal-product-demo-tailored-story",
  "title": "Delivering Outcome-Focused Product Demos Instead of Feature Tours",
  "description": "Structures B2B product demonstrations around buyer-specific pain, desired outcomes, and interactive confirmation rather than generic feature walkthroughs.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Discovery Notes & Pain Map",
      "detail": "Top 3 buyer pains, quantified metrics, and persona roles attending the demo."
    },
    {
      "field": "Configured Demo Environment",
      "detail": "Clean sandbox populated with realistic industry data matching the prospect's use case."
    },
    {
      "field": "Storyline & Screen Sequence",
      "detail": "Ordered list of 3-4 vignettes mapped directly to each stakeholder's goal."
    },
    {
      "field": "Technical & Security Backup",
      "detail": "Architecture slides or sandbox fallbacks for deep technical questions."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Recap Discovery and Confirm Demo Agenda",
      "actions": [
        "Open by summarizing the 2-3 pains and target metrics uncovered during discovery and confirm nothing has changed.",
        "Preview the exact workflows you will show and ask if any new attendees have additional priorities."
      ]
    },
    {
      "stepTitle": "Deliver the Outcome-First Vignettes (Tell-Show-Tell)",
      "actions": [
        "State the business problem and desired outcome before sharing or clicking into a workflow.",
        "Demonstrate only the shortest path to value, explaining why each capability matters to their KPI."
      ]
    },
    {
      "stepTitle": "Run Interactive Value Checks",
      "actions": [
        "Pause after each workflow to ask: 'How does this compare to how your team handles this today?'",
        "Listen for workflow gaps, adoption concerns, or unstated decision criteria and log them live."
      ]
    },
    {
      "stepTitle": "Address Integrations, Security, and Implementation",
      "actions": [
        "Proactively show how the product connects to their existing stack and how onboarding works in practice.",
        "Avoid deep-diving into edge-case admin settings unless a technical evaluator explicitly asks."
      ]
    },
    {
      "stepTitle": "Transition to Commercial Next Steps",
      "actions": [
        "Reserve the final 10 minutes to confirm technical fit and align on the next stage (pilot, ROI review, or security check).",
        "Send a concise follow-up with a 2-minute recap video or annotated screenshots of the exact workflows discussed."
      ]
    }
  ],
  "rules": [
    "Tell-Show-Tell Rule: Spend 20% framing the problem, 60% showing the workflow, and 20% confirming value with the buyer.",
    "Maximum 4 core workflows per 45-minute demo; reserve at least 10 minutes at the end for next-step alignment.",
    "Never demo an unvetted feature live; use a verified sandbox state and pre-tested data."
  ],
  "pitfalls": [
    "Starting with 'Let me show you our navigation bar and settings' (the harbor tour).",
    "Talking nonstop for 35 minutes without checking whether the buyer sees how it fits their workflow.",
    "Showing future roadmap items as if they are generally available, creating delivery and trust risks."
  ],
  "checklist": [
    "Buyer-specific demo agenda mapping each stakeholder to a workflow vignette.",
    "Pre-flight verified sandbox environment with industry-relevant sample data.",
    "Post-demo recap email with confirmed fit areas, open questions, and scheduled next step.",
    "Updated CRM record reflecting technical validation status and newly surfaced criteria."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
