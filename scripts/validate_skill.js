#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
