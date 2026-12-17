# AI Digital Workforce — Frontend & n8n Integration Guide

This React + TypeScript + Tailwind CSS frontend is directly wired to your n8n Cloud API at:

`https://mritunjay17.app.n8n.cloud/webhook/workforce`

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

- **Live n8n API Mode (Default):** Sends your Client Brief directly to your n8n Cloud endpoints, polls `/status`, renders the Quality Review flashcards, and calls `/approve`.
- **Preview Demo Button / Interactive Demo Mode:** Lets you preview the full 3-stage flashcard studio instantaneously without consuming AI tokens on n8n.

---

## Exact Endpoint Contract Used

| Stage | Method & Endpoint | Request Payload | Expected Response |
| :--- | :--- | :--- | :--- |
| 1. Submit Brief | `POST /workforce/brief` | `{ title, problem_statement, budget_inr, selling_price_inr, launch_days, optional_survey_notes }` | `{ runId, status: "running" }` or HTTP `400 { error: "missing_fields", missing }` |
| 2. Poll Status | `GET /workforce/status?runId=...` (every 5s) | Query param `runId` | `{ runId, status: "running" \| "awaiting_approval" \| "approved" \| "not_found", result, error }` |
| 3. Approve Report | `POST /workforce/approve` | `{ runId, confirmed: true }` | `{ runId, status: "approved" }` |

### Result Mapping (`status === "awaiting_approval"`)
- `result.review.verdict` → **Verdict Banner**
- `result.review.flagged_issues` → **Interactive Flagged Audit Findings Flashcards**
- `result.review.unsupported_claims` → **Unsupported Claims Badge**
- `result.review.revision_notes` → **Auditor Assessment Summary Card**
- `result.analysis.metrics_table` → **Capital Allocation Chart + Flippable Budget Metric Flashcards**
- `result.strategy.recommended_pilot` → **Pilot Launch Blueprint Card & Flashcard**
- `result.strategy.pricing_strategy` → **Pricing & Volume Incentives Card & Flashcard**
- `result.strategy.marketing_channels` → **Acquisition Channels List & Flashcard**
- `result.strategy.risks` (if provided) → **Risk Matrix & Mitigation Cards**
- `result.research.verified_facts` → **Verified Facts Panel & Flashcard**
- `result.research.assumptions` → **Working Assumptions Panel & Flashcard**

---

## CORS Handling (Local Dev vs Production)

- **Local Development (`npm run dev`):** `vite.config.ts` proxies `/n8n/*` → `https://mritunjay17.app.n8n.cloud/*` automatically (`useViteProxy: true` in `useWorkflowSession.ts`). You avoid browser CORS errors even if n8n Cloud webhooks don't explicitly send `Access-Control-Allow-Origin: http://localhost:5173`.
- **Production Deployment (`npm run build`):** When deploying `dist/` to a public domain (Vercel, Netlify, Cloudflare Pages), ensure your n8n `Respond to Webhook` nodes include `Access-Control-Allow-Origin: *` (or your deployed frontend domain) and `Access-Control-Allow-Methods: GET, POST, OPTIONS`.
