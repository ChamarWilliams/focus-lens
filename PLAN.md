# PLAN.md — Focus Lens on Handshake Profile

## Phase 1: Native Handshake Profile Shell & `Overview` Tab
- Scaffold Vite + React + TypeScript + Tailwind + `lucide-react` + `src/styles/tokens.css` (with Plus Jakarta Sans loaded in `index.html`).
- Build the slim top **"Prototype with made-up data"** bar with the `Demo State` switcher (`Ready` | `Loading` | `Low Data` | `Error`).
- Build the exact Handshake left nav rail, top `Profile` header bar (bell + invented avatar), and 3-column Profile layout.
- Populate `Overview` with 100% invented student data matching Handshake's exact sections: **Looking for** (lavender pills), **About**, **Skills** (gray chips), **Work experience**, **Education**, **Projects**, and right-side **People you might know** card.
- Include the underline tab bar (`Overview` | `Posts 0` | `Profile viewers` | `Focus Lens`) with `Posts` showing Handshake's minimalist line-art + lime empty state.
- **Checkpoint:** Side-by-side visual check against your local Handshake Profile screenshots before Phase 2.

## Phase 2: Data Schema, Invented Roles & Pure Desirability Engine
- Create `src/types/focusLens.ts` and `src/data/mockProfile.ts` (invented student + editable skills/projects state).
- Create `src/data/mockTargetRoles.ts` with **5 target roles** (4 with `n >= 15` past applicants across 3 cohorts: `All Past Hires`, `Your School`, `First-Time Interns`; **1 with `n < 15`** for the privacy-threshold empty state).
- Create `src/utils/desirability.ts` with pure functions calculating `desirabilityScore`, `desirabilityTier`, signal breakdown, live `projectedScore` when Focus Plan items are checked, and stage-level review aggregates.
- **Checkpoint:** `tsc --noEmit` passes cleanly.

## Phase 3: Interactive `Focus Lens` Tab
- **Right-column Target Role Switcher:** Switch between the 5 roles (showing quick desirability badges on each) and a **Cohort Slicer** (`All Hires` | `Your School` | `First-Time Interns`).
- **Desirability Header Card:** Live Desirability Tier + 0–100 meter + projected delta pill (`+14 pts if completed`).
- **Interactive Stage Funnel (`Applied → OA → Technical → Offer`):**
  - `Applied`: Shows transparent signal breakdown + ranked **Focus Plan** (*What to Learn / Build / Highlight*) with interactive **What-If checkboxes** and an **"Apply to Mock Profile"** button that updates the `Overview` tab live.
  - `OA` / `Technical` / `Offer`: Filters the **Stage-Linked Peer Intel** feed (constructive ratings, upvotes, and a working **"Share Your Experience"** modal persisted to `localStorage`).
- **Checkpoint:** Test switching roles, cohorts, checking What-If items, adding a skill to the mock profile, submitting a new review, and refreshing.

## Phase 4: Edge States, Mobile Polish & Ship
- Wire up `Loading` skeletons, `Low Data (< 15)` minimalist lime-accent empty state, and retryable `Error` state.
- Verify `375px` mobile layout (collapsible nav + stacked columns).
- Push to public GitHub repo, deploy to Vercel, test in an incognito window, and write `README.md` + ≤ 500-char submission blurb.
