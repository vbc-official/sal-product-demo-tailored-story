#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="354"
SKILL_SLUG="sal-product-demo-tailored-story"
REPO_URL="https://github.com/vbc-official/sal-product-demo-tailored-story.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Discovery Notes & Pain Map" "Top 3 buyer pains, quantified metrics, and persona roles attending the demo."
  printf '  - %s: %s\n' "Configured Demo Environment" "Clean sandbox populated with realistic industry data matching the prospect's use case."
  printf '  - %s: %s\n' "Storyline & Screen Sequence" "Ordered list of 3-4 vignettes mapped directly to each stakeholder's goal."
  printf '  - %s: %s\n' "Technical & Security Backup" "Architecture slides or sandbox fallbacks for deep technical questions."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Buyer-specific demo agenda mapping each stakeholder to a workflow vignette."
  printf '%s\n' "2. [ ] Pre-flight verified sandbox environment with industry-relevant sample data."
  printf '%s\n' "3. [ ] Post-demo recap email with confirmed fit areas, open questions, and scheduled next step."
  printf '%s\n' "4. [ ] Updated CRM record reflecting technical validation status and newly surfaced criteria."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Recap Discovery and Confirm Demo Agenda"
  printf '   - %s\n' "Open by summarizing the 2-3 pains and target metrics uncovered during discovery and confirm nothing has changed."
  printf '   - %s\n' "Preview the exact workflows you will show and ask if any new attendees have additional priorities."
  printf '%s\n' "2. Deliver the Outcome-First Vignettes (Tell-Show-Tell)"
  printf '   - %s\n' "State the business problem and desired outcome before sharing or clicking into a workflow."
  printf '   - %s\n' "Demonstrate only the shortest path to value, explaining why each capability matters to their KPI."
  printf '%s\n' "3. Run Interactive Value Checks"
  printf '   - %s\n' "Pause after each workflow to ask: 'How does this compare to how your team handles this today?'"
  printf '   - %s\n' "Listen for workflow gaps, adoption concerns, or unstated decision criteria and log them live."
  printf '%s\n' "4. Address Integrations, Security, and Implementation"
  printf '   - %s\n' "Proactively show how the product connects to their existing stack and how onboarding works in practice."
  printf '   - %s\n' "Avoid deep-diving into edge-case admin settings unless a technical evaluator explicitly asks."
  printf '%s\n' "5. Transition to Commercial Next Steps"
  printf '   - %s\n' "Reserve the final 10 minutes to confirm technical fit and align on the next stage (pilot, ROI review, or security check)."
  printf '   - %s\n' "Send a concise follow-up with a 2-minute recap video or annotated screenshots of the exact workflows discussed."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Tell-Show-Tell Rule: Spend 20% framing the problem, 60% showing the workflow, and 20% confirming value with the buyer."
  printf '  * %s\n' "Maximum 4 core workflows per 45-minute demo; reserve at least 10 minutes at the end for next-step alignment."
  printf '  * %s\n' "Never demo an unvetted feature live; use a verified sandbox state and pre-tested data."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
