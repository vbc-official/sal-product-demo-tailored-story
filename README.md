# Delivering Outcome-Focused Product Demos Instead of Feature Tours (Trình diễn sản phẩm tập trung kết quả thay vì giới thiệu tính năng rời rạc)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-product-demo-tailored-story` | **License:** MIT

- **EN:** Structures B2B product demonstrations around buyer-specific pain, desired outcomes, and interactive confirmation rather than generic feature walkthroughs.
- **VI:** **Trình diễn sản phẩm tập trung kết quả thay vì giới thiệu tính năng rời rạc** - Cấu trúc buổi demo sản phẩm B2B xoay quanh nỗi đau cụ thể của người mua, kết quả kỳ vọng và các điểm xác nhận tương tác thay vì đi tour tính năng chung chung.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Delivering Outcome-Focused Product Demos Instead of Feature Tours** (**Trình diễn sản phẩm tập trung kết quả thay vì giới thiệu tính năng rời rạc**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Delivering a scheduled product demo after completing initial discovery with one or more stakeholders.
- Fixing low demo-to-proposal conversion rates caused by overwhelming buyers with irrelevant UI screens.
- Preparing high-stakes executive or multi-departmental demonstrations.

**Sample Prompts (EN / VI):**
- *"Use `sal-product-demo-tailored-story` to execute Delivering Outcome-Focused Product Demos Instead of Feature Tours for my current project."*
- *"Áp dụng skill `sal-product-demo-tailored-story` (Trình diễn sản phẩm tập trung kết quả thay vì giới thiệu tính năng rời rạc) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Delivering Outcome-Focused Product Demos Instead of Feature Tours."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Show the outcome first ('Tell-Show-Tell') so buyers immediately see how their specific problem is solved.
- Limit each demo to the 3-4 workflows directly tied to the buyer's stated pain and decision criteria.
- Pause every 5-7 minutes to check alignment and uncover hidden objections rather than monologuing.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Discovery Notes & Pain Map** | Top 3 buyer pains, quantified metrics, and persona roles attending the demo. |
| **Configured Demo Environment** | Clean sandbox populated with realistic industry data matching the prospect's use case. |
| **Storyline & Screen Sequence** | Ordered list of 3-4 vignettes mapped directly to each stakeholder's goal. |
| **Technical & Security Backup** | Architecture slides or sandbox fallbacks for deep technical questions. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Discovery Notes & Pain Map": "<Top 3 buyer pains, quantified metrics, and perso>",
  "Configured Demo Environment": "<Clean sandbox populated with realistic industry >",
  "Storyline & Screen Sequence": "<Ordered list of 3-4 vignettes mapped directly to>",
  "Technical & Security Backup": "<Architecture slides or sandbox fallbacks for dee>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Recap Discovery and Confirm Demo Agenda
  - Open by summarizing the 2-3 pains and target metrics uncovered during discovery and confirm nothing has changed.
  - Preview the exact workflows you will show and ask if any new attendees have additional priorities.

### Step 2: Deliver the Outcome-First Vignettes (Tell-Show-Tell)
  - State the business problem and desired outcome before sharing or clicking into a workflow.
  - Demonstrate only the shortest path to value, explaining why each capability matters to their KPI.

### Step 3: Run Interactive Value Checks
  - Pause after each workflow to ask: 'How does this compare to how your team handles this today?'
  - Listen for workflow gaps, adoption concerns, or unstated decision criteria and log them live.

### Step 4: Address Integrations, Security, and Implementation
  - Proactively show how the product connects to their existing stack and how onboarding works in practice.
  - Avoid deep-diving into edge-case admin settings unless a technical evaluator explicitly asks.

### Step 5: Transition to Commercial Next Steps
  - Reserve the final 10 minutes to confirm technical fit and align on the next stage (pilot, ROI review, or security check).
  - Send a concise follow-up with a 2-minute recap video or annotated screenshots of the exact workflows discussed.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Tell-Show-Tell Rule: Spend 20% framing the problem, 60% showing the workflow, and 20% confirming value with the buyer.
- Maximum 4 core workflows per 45-minute demo; reserve at least 10 minutes at the end for next-step alignment.
- Never demo an unvetted feature live; use a verified sandbox state and pre-tested data.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Starting with 'Let me show you our navigation bar and settings' (the harbor tour).
- [!] Talking nonstop for 35 minutes without checking whether the buyer sees how it fits their workflow.
- [!] Showing future roadmap items as if they are generally available, creating delivery and trust risks.

### Verification Checklist
- [ ] Buyer-specific demo agenda mapping each stakeholder to a workflow vignette.
- [ ] Pre-flight verified sandbox environment with industry-relevant sample data.
- [ ] Post-demo recap email with confirmed fit areas, open questions, and scheduled next step.
- [ ] Updated CRM record reflecting technical validation status and newly surfaced criteria.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-product-demo-tailored-story.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-product-demo-tailored-story` (Windows) or `~/.gemini/config/plugins/sal-product-demo-tailored-story` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-product-demo-tailored-story/` into `.agents/skills/sal-product-demo-tailored-story` or `.claude/skills/sal-product-demo-tailored-story`.

### Repository Layout / Cấu trúc tệp
```text
sal-product-demo-tailored-story/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-product-demo-tailored-story/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
