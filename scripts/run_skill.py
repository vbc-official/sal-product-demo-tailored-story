#!/usr/bin/env python3
"""Python runner and input validator for sal-product-demo-tailored-story."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
