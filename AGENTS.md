# AGENTS.md — Focus Lens (Handshake Student Profile Prototype)

## 1. Mission & Scope
- Build a working, public-link prototype of **one screen**: Handshake's student **Profile** page (`Overview` + `Focus Lens` tab).
- Replicate the native 3-column Profile layout from the reference screenshots:
  - **Left nav rail:** Exact Handshake 2026 sidebar (`Home`, `Jobs`, `Career center`, `Jobs toolkit Beta` | `Inbox`, `Events`, `People`, `Employers`, `Feed` | `AI Skills Studio`, `Showcase` | `AI work` → `Projects`, `Payments`, `Referrals` | bottom `Get the app`).
  - **Profile left column:** Invented student avatar, name, pronouns, follower count, headline, school/major, location, links, pastel badges, `Share` / `Edit` buttons.
  - **Center column:** Native underline tab bar: `Overview` | `Posts 0` | `Profile viewers` | **`Focus Lens`** (with subtle `New` lime pill).
  - **Right column:** `People you might know` card on `Overview`, and a **Target Role Switcher** card on `Focus Lens` (so clicking between 5 target roles recalculates desirability and peer intel live).
- Do **not** build extra routes, login screens, or employer-side pages.

## 2. Privacy & Made-Up Data Rules (Strict)
- **Never** copy any real name, school, bio, project, employer history, or classmate name from the reference screenshots.
- Invent 100% fictional students, schools, projects, work experience, recruiters, and peer reviews (real company names in target roles are fine).
- Always display a discreet **"Prototype with made-up data"** label in the top prototype bar.
- Enforce a privacy threshold of **`n >= 15` past applicants**; at least 1 target role must have `< 15` applicants to trigger the native minimalist-doodle + lime low-data empty state.

## 3. Focus Lens Product Rules
- **Desirability Readout:** Show a clear **Desirability Tier & Score** (`Top Contender` ≥ 78, `Competitive` 58–77, `Stretch` < 58) computed from anonymized past-hire data for the selected target role, always paired with the transparent signal breakdown (*Skills*, *Projects/Experience*, *Class Year*, *Timing*).
- **Actionable Focus Plan:** Rank specific gaps (*what to learn, build, or add to your profile*) by impact. Checking off "What-If" items updates the Desirability Score live (e.g., `68 → 82 (+14 pts)`) and lets the student click **"Add to Mock Profile"** so it visibly appears on the `Overview` tab's Skills/Projects.
- **Stage-Linked Peer Intel:** Clickable 4-stage funnel (`Applied → OA → Technical → Offer`) where selecting a stage filters constructive, stage-verified student reviews (*Process Clarity*, *Prep Relevance*, *Median Reply Days*) and includes a working **"Share Your Experience"** modal saved to `localStorage`.

## 4. Visual Fidelity & Architecture
- Use `src/styles/tokens.css` (`"Noi Grotesk", "Plus Jakarta Sans", system-ui, sans-serif`, `15px` base, `#FFFFFF` surface, `#D3FB52` lime, `#E8D5FF` lavender pills, `#F2F3F5` skill chips, crisp `1px solid #E5E7EB` dividers). No dark-mode defaults or generic SaaS shadows.
- **Stack:** React, TypeScript, Vite, Tailwind CSS, `lucide-react`. No extra UI or charting libraries without approval.
- Keep all desirability scoring, cohort slicing, and review aggregation in pure TypeScript under `src/utils/`.
- Support `Ready`, `Loading`, `Low Data`, and `Error` states via the top prototype bar, and ensure full responsiveness down to `375px` mobile width.

## 5. Agent Workflow
- Follow `PLAN.md` **one phase at a time**. Stop after each phase and list: (1) files changed, (2) how to verify locally, and (3) any assumptions.

## 6. Commands
- `npm run dev`: start the dev server
- `npm run build`: type-check (`tsc -b`) and build to `dist/`
- `npm run lint`: lint with oxlint
