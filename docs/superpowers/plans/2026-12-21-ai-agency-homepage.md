# AI-Agency Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the outsourcing homepage with the owner's AI-agency homepage.
PR 1 ships the page with a static WaveOffice and AI enquiry services. PR 2 adds
the 3D WaveOffice.

**Architecture:**

- `app/page.tsx` stays a server component and composes section components from
  `features/home/sections/`.
- All owner copy and data lives in `features/home/content.ts`.
- Interactivity is limited to small client islands: video pipeline, team
  explorer and calculator, plus the 3D office in PR 2.
- The calculator math is a pure function.

**Tech Stack:** Next.js 16.3 App Router, React 19, Tailwind v4 tokens, shadcn
primitives, Lucide, Vitest, Playwright; `three` (PR 2 only).

**Spec:** `docs/superpowers/specs/2026-12-21-ai-agency-homepage-design.md`.

**Source design:** unpacked at `/tmp/twproposal/template.html`. The x-dc
script `renderVals()` holds the data arrays; the CSS holds the palette and
animations.

## Global Constraints

- Owner copy is verbatim. Do not edit or add claims.
- All business CTAs go to `getTrackedHref("/business-enquiry", query)`.
  No `mailto:`, and calculator values never go into URLs.
- Proposal palette:
  - Dark tokens: `--bg #0A1D3B`, `--sf #0E2548`, `--sf2 #16346A`,
    `--ln rgba(255,255,255,.10)`, `--tx #EEF3FB`, `--mu #A9B8D2`,
    `--bl #4A93FF`, `--cy #00C2FF`.
  - Accents: amber `#FFB23E`, green `#22C55E`.
  - Add the tokens as `--home-*` CSS variables scoped to `.home-dark` in
    `app/globals.css`.
- Use the dark-surface logo `public/logo/taskwaveph-logo-on-dark.png`
  (Task 1). Never use the dark-T artwork on navy.
- Under `prefers-reduced-motion: reduce`, all animation stops and the video
  pipeline does not auto-advance.
- Layout must work at 360/390/430/768/1024/1440. Sticky header with
  logo + menu below 1024px. Anchor targets use `scroll-mt-24`.
- Before writing route or metadata code, read
  `node_modules/next/dist/docs/` for the APIs being used.

## Review Focus

1. **Calculator extremes:** staff 1, cost $50 (minimum), auto 0%. These
   produce no savings, and the page must show the owner's "may not cut your
   costs yet" text rather than a negative or NaN figure. Test in Task 2.
2. **Reduced motion:** with reduced motion on, the video pipeline stays on
   step 1 and nothing animates. Test in Task 4 (e2e with `reducedMotion`).
3. **Tracking query with extra personal params:** CTAs keep only allowlisted
   attribution. The e2e test passes `email=` and asserts it is absent from
   every CTA href (Task 6).
4. **Agents on narrow screens:** selecting an agent at 360px keeps the
   detail panel visible without horizontal scroll. e2e at 360 in Task 6.
5. **Historical leads with old service names:** these must still validate
   when read and render in admin. Unit test in Task 5 confirms that the
   Convex `leadData` validator is a string array and that the Zod enum only
   gates new submissions.

---

## PR 1

### Task 1: Dark-surface logo asset

**Files:**

- Create: `public/logo/taskwaveph-logo-on-dark.png`
- Modify: `components/layout/brand-logo.tsx`; DESIGN.md §7 inventory

**Interfaces:**

- Produces: `BrandLogo({ className?, eager?, surface?: "light" | "dark" })`.
  `surface="dark"` uses `/logo/taskwaveph-logo-on-dark.png` with the same 5:1
  frame.

- [ ] **Step 1:** Launch a Codex agent (paseo) with the brief: derive a
      transparent PNG from `public/logo/taskwaveph-logo-on-black.png` by
      converting black to alpha. Un-premultiply against black (alpha = max
      channel; color = channel/alpha). No redraw, recolor, effects or resize.
      Keep the canvas at 1448×1086.
- [ ] **Step 2:** Verify:
  - `sips -g pixelWidth -g pixelHeight -g hasAlpha` reports 1448×1086 with
    alpha.
  - Composite it on `#0a1d3b` and on black, and compare the black composite
    to the original. The pixel difference must be ≤ 2/255 per channel (Python
    PIL with `-I`).
  - Inspect the navy composite visually at 210px wide.
- [ ] **Step 3:** Add the `surface` prop to `BrandLogo`. Add an inventory
      row in DESIGN.md: "derived from taskwaveph-logo-on-black.png by black→alpha
      conversion, 2026-12-21, user-approved".
- [ ] **Step 4:** Commit `feat: add derived dark-surface logo`.

### Task 2: Home content module and calculator

**Files:**

- Create: `features/home/content.ts`, `features/home/calculator.ts`
- Test: `tests/unit/home-calculator.test.ts`

**Interfaces:**

- Produces `content.ts` exports, copied verbatim from the proposal:
  - `heroFeed`, `pillars`, `waveWins`, `oldWay`, `waveWay`, `founderQuote`,
    `benefits`
  - `aiServices: {title, text, icon}[]`. The six services in order:
    _AI Customer Support, AI Marketing and Content, AI Web Development,
    AI Virtual Assistants, AI Admin and Business Support, AI Lead Generation
    and Sales_.
  - `videoSteps`, `rooms: Room[]`, `officeExtras`, `wavemakerCards`,
    `aiHandles`, `youHandle`, `howSteps`
  - `AGENT_PRICE_USD = 400`, `CALCULATOR_DEFAULTS`
  - Types: `type Agent = {id, name, role, ini, color, about, now, done: string[], needs, human: boolean}` and
    `type Room = {name, tag, agents: Agent[]}`. Set `human` to true for
    Mikkie and Mabel.
- Produces
  `calculateSavings(i: {staff:number; cost:number; auto:number; leave:number; train:number}, agentPrice = AGENT_PRICE_USD): {now:number; next:number; save:number; yearly:number; pct:number; trainSave:number; hours:number; saves:boolean; barPct:number}`.
  The formula follows the spec, with these specifics:
  - `pct` is `Math.round(save/now*100)`.
  - `barPct` is clamped to the range 4–100.
  - `saves` is `save > 0`.
  - The function returns raw numbers; the UI formats them with `en-US`
    `Math.round`.

- [ ] **Step 1:** Write the tests:
  - defaults `{5,1500,60,2,2000}`:
    - `now ≈ 7833.33`
    - `next ≈ 5133.33` (`5·1500·0.4 + 2000 + 2·2000·0.4/12`)
    - `yearly ≈ 32400`
    - `hours = 480`
    - `pct = 34`
    - `trainSave = 2400`
    - `saves = true`
  - `{1,50,0,0,2000}` → `saves = false`, and `pct` is finite.
  - `{1,1500,100,0,2000}` → `barPct ≥ 4`.
- [ ] **Step 2:** `npx vitest run tests/unit/home-calculator.test.ts` → FAIL
      (module missing).
- [ ] **Step 3:** Implement both files, extracting the copy from
      `/tmp/twproposal/template.html`.
- [ ] **Step 4:** Re-run → PASS. Commit
      `feat: add AI homepage content and savings calculator`.

### Task 3: Home header variant

**Files:**

- Modify: `components/layout/header.tsx`,
  `components/layout/site-navigation.tsx`

**Interfaces:**

- Produces: `Header({ ..., variant?: "default" | "home" })`, which passes
  through to `SiteNavigation({ ..., variant })`.
- Home variant:
  - Links: AI Services `/#services`, WaveOffice `/#waveoffice`,
    AI Video `/#video`, Wavemakers `/#wavemakers`, How It Works `/#how`,
    Careers `/careers`. Section anchors carry tracking via
    `getTrackedHref("/", query) + "#id"`.
  - Navy translucent background (`rgba(7,15,31,.78)` + backdrop blur) with
    `BrandLogo surface="dark"`.
  - The CTA is a compact `BusinessLink`, labelled "Work With Us".
  - The mobile sheet uses the same links.
  - The default variant is unchanged.

- [ ] **Step 1:** Implement. The existing e2e
      `page navigation and keyboard skip link work` covers default pages. The
      homepage assertions move to Task 6.
- [ ] **Step 2:** `npm run typecheck && npm run lint` → clean. Commit
      `feat: add home header variant`.

### Task 4: Homepage sections

**Files:**

- Create in `features/home/sections/`:
  - `hero.tsx` (with live card)
  - `wave-effect.tsx`
  - `services.tsx`
  - `video-engine.tsx` (server shell) + `video-pipeline.tsx` (client)
  - `wave-office.tsx` (static floor view; client because selecting a
    marker selects that agent in the team explorer)
  - `team-explorer.tsx` (client)
  - `wavemakers.tsx`
  - `how-it-works.tsx`
  - `savings-calculator.tsx` (client)
- Create: `features/home/team-selection.tsx`, a client context
  `TeamSelectionProvider` with `useTeamSelection(): {selected: string; select(id: string): void}`.
  The default is `"franzh"`. The floor view and the explorer share it.
- Modify: `app/page.tsx`, `app/globals.css`

**Interfaces:**

- Consumes `content.ts` and `calculateSavings` (Task 2), and
  `Header variant="home"` (Task 3).
- Section ids: `top`, `services`, `video`, `waveoffice`, `office`,
  `wavemakers`, `how`, `contact`. The ids are on the section elements.

**Section rules:**

- `app/page.tsx`:
  - Wrap `<main>` in `.home-dark` and keep the JSON-LD and the shared
    `Footer`.
  - Metadata: title "AI-Powered Outsourcing Agency | TaskWavePH". The
    description is the hero paragraph.
- Hero:
  - The H1 has two lines, "Pay for progress." and "Not repetitive work.",
    separated by `<br/>`.
  - CTAs: _Step inside our AI office_ → `#waveoffice` and _Define your
    outcome_ → tracked `/business-enquiry`.
- Video pipeline:
  - Buttons with `aria-pressed`. Auto-advance runs every 3200ms only when
    `!matchMedia('(prefers-reduced-motion: reduce)').matches` and the
    section is intersecting.
  - The pause/play toggle uses the owner's labels.
  - Step 4 shows the 64-thumbnail grid.
  - The phone mock is CSS, with an `aria-label`, and keeps the "#ad" and
    "DEMO" labels.
- Team explorer:
  - Room groups of buttons with `aria-pressed`.
  - The detail panel is `aria-live="polite"`. It shows "Working on now",
    "DONE TODAY" and the "Waiting on a human" lines.
- Calculator:
  - Native `<input type="range">` with `<label for>` and `aria-valuetext`.
  - Ranges: staff 1–50, cost 500–10000 step 100, auto 0–100 step 5,
    leave 0–20, train 0–20000 step 250. Take the exact min/max from the
    proposal markup.
  - The no-savings message follows the proposal.
  - The CTA _Send me my AI team plan_ → tracked `/business-enquiry`.
  - The footnote includes the `$400` price.
- Animations:
  - Port the proposal keyframes needed into `globals.css` under `.home-dark`.
  - Wrap all animation in
    `@media (prefers-reduced-motion: reduce){.home-dark *{animation:none!important;transition:none!important}}`.
  - Drop the parallax logo mark.

- [ ] **Step 1:** Build the sections one by one, checking against
      screenshots of the proposal rendered at 1440 and 390 with Playwright from
      `/tmp/twproposal`.
- [ ] **Step 2:** `npm run typecheck && npm run lint && npm run build` →
      clean.
- [ ] **Step 3:** Commit `feat: rebuild homepage around AI-agency positioning`.

### Task 5: AI services on the business enquiry form

**Files:**

- Modify: `features/leads/schema.ts` (`services` = the six `aiServices`
  titles, imported from `features/home/content.ts`, so both use one list)
- Modify: `app/business-enquiry/page.tsx` (description: "Tell us which tasks
  eat up your week and which TaskWavePH AI services interest you.")
- Modify: `features/leads/admin-types.ts` (sample data)
- Modify: `tests/unit/submissions.test.ts`

- [ ] **Step 1:** Update the fixtures in `submissions.test.ts` to AI names.
      Add tests:
  - `leadSchema` rejects `"Customer Support"` for new submissions.
  - `leadSchema` accepts `"AI Customer Support"`.
  - The Convex `leadData` validator `services` is `v.array(v.string())`, so
    historical leads with old names remain readable. Assert this via
    `leadData.fields.services.element.kind === "string"`.
- [ ] **Step 2:** Run → FAIL. Implement. Run `npx vitest run` → PASS.
- [ ] **Step 3:** Commit `feat: offer AI services in business enquiries`.

### Task 6: e2e, docs, verification

**Files:**

- Modify: `tests/e2e/landing.spec.ts`, and any other spec asserting old
  homepage copy (grep for `Outsource.Optimize.Grow.`, `Reliable Teams`,
  `Meet TaskWavePH`, `Discuss Your Business Needs` on `/`)
- Modify: `AGENTS.md` (new "AI-agency homepage" section), `DESIGN.md` §2
  and tagline note

**Tests:**

- The H1 is `Pay for progress.Not repetitive work.`
- Every `/business-enquiry` link on `/` with tracking query plus
  `email=private@example.com` has href `/business-enquiry?{allowlisted}`
  only.
- No "Apply Now" link.
- The home nav anchor "AI Services" scrolls `#services` into view below the
  header (`boundingBox().y >= 72`).
- Calculator:
  - Set staff to 10; the "YOU PAY NOW" figure changes.
  - Set cost min, auto 0; the no-savings text is visible.
- Video:
  - Clicking step 3 sets `aria-pressed=true` and the label becomes "Play the
    full pipeline".
  - With `reducedMotion: "reduce"`, step 1 remains selected after 4s.
- Team: clicking "Cassy" shows "Replying to new support tickets". At 360px,
  `document.documentElement.scrollWidth <= 360`.

- [ ] **Step 1:** Update the specs. Run `npm run test:e2e -- tests/e2e/landing.spec.ts` → PASS.
- [ ] **Step 2:** Update the docs (owner-approved positioning dated
      2026-12-21, owner HTML as homepage authority, derived logo, AI enquiry
      services, the media-kit tagline still used elsewhere until the follow-up).
- [ ] **Step 3:** Run the full gate: `npm run lint && npm run typecheck && npm run format:check && npm test && npm run build && npm run test:e2e` → all pass.
- [ ] **Step 4:** Take screenshots at 360/390/430/768/1024/1440 and review
      them.
- [ ] **Step 5:** Commit, push the branch, open PR 1. Do not merge.

## PR 2 (branch `feat/waveoffice-3d` from PR 1)

### Task 7: 3D WaveOffice

**Files:**

- Create: `features/home/waveoffice/scene.ts` (framework-free port of
  `initScene`/`teardown`/`zoomBy`/`label`/`decal`)
- Create: `features/home/waveoffice/wave-office-3d.tsx` (client)
- Modify: `features/home/sections/wave-office.tsx`
- `package.json`: `three` + `@types/three`

**Interfaces:**

- `createWaveOffice(canvas: HTMLCanvasElement, opts: {agents: Agent[]; onSelect(id: string | null): void; reducedShadows: boolean}): {zoomBy(f: number): void; reset(): void; dispose(): void}`.
  It throws when WebGL is unavailable.

**Rules:**

- Load via `next/dynamic({ssr:false})` when the section is within 600px of
  the viewport.
- Run `requestAnimationFrame` only while the section intersects.
- Disable shadows when `innerWidth < 768` or
  `navigator.hardwareConcurrency <= 4`.
- Zoom with Ctrl+wheel or pinch only.
- Fall back to the static floor view on throw, on reduced motion, or with
  no WebGL.
- Tapping a character calls `onSelect`, which also selects the agent in the
  team explorer.

- [ ] **Step 1:** Port the scene and wire it up. Check: typecheck, lint,
      build.
- [ ] **Step 2:** e2e:
  - The canvas exists when WebGL is available.
  - The static view appears with `reducedMotion: "reduce"`.
  - No page errors.
  - Wheel scroll over the canvas still scrolls the page.
- [ ] **Step 3:** Run the full gate and the screenshots. Commit, push, open
      PR 2 (base: PR 1 branch).
