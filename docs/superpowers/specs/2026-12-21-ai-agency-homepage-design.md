# AI-agency homepage — design

Date: 2026-12-21 · Branch: `feat/ai-agency-homepage`

## Intent

TaskWavePH is changing what it sells: from Philippine outsourcing to an
**AI-powered agency**. AI agents do repetitive work, and Filipino "Wavemakers"
build, train and check them. The owner supplied a finished homepage design
(`TaskWavePH AI-powered website - Homepage.html`, a self-unpacking design-tool
export) that sets out the new positioning. The homepage leads the change; other
pages follow later.

The owner wrote the HTML. Its copy and claims count as **owner-approved as
written (2026-12-21)**. That covers the $400/agent/month starting price, the
founder quote (Rubelyn Aquino, Founder and CEO), the OneMiners sample-short
demo, the named agents and rooms, and the performance claims (24/7, 100+
versions, ready from day one, savings figures). Builders must not edit these
claims. They must not add new claims either.

## Goals

- Rebuild the proposal as a native Next.js homepage: the same sections, order,
  copy, dark navy look and interactions, adapted to our components, logos,
  tracking and accessibility rules.
- Deliver it in two PRs:
  - **PR 1:** the full homepage, with a static (non-3D) WaveOffice.
  - **PR 2:** the interactive 3D WaveOffice.
- Record the change of positioning in AGENTS.md and DESIGN.md.

## Non-goals

- Services, How It Works, About, the shared footer and other pages. They move to
  the new positioning in a later project.
- Privacy policy changes. The calculator runs entirely in the browser and
  stores or sends nothing.
- Backend schema changes. The enquiry form's service list changes (see
  Decisions), but the stored field stays a string array.
- Analytics events, scan/click tracking, or a CMS for the agent data.

## Anti-goals (a failure even if it "works")

- Pasting or iframing the owner's HTML, or loading its UMD React/three bundles.
- Sending calculator inputs, or anything personal, in URLs, mailto links, logs
  or analytics.
- Redrawing or recoloring the logo. The proposal's logo blobs are not in the
  export; use our supplied originals.
- A 3D scene that makes the page slow or unusable on phones, or that keyboard
  and reduced-motion users can't do without.

## Constraints (from AGENTS.md / DESIGN.md)

- Server components by default. Use client islands only where the page is
  interactive.
- Poppins, brand tokens (`--brand-navy #0a1d3b`, `--brand-cyan #00c2ff`,
  primary blue) and existing shadcn primitives.
- Use the derived transparent bright logo on dark surfaces (see Decisions).
  Keep 15% clear space.
- Business CTAs go to `/business-enquiry` through `getTrackedHref`, which
  preserves allowlisted attribution only. Do not use `mailto:`.
- Sticky header. Below 1024px, show only the logo and menu button, with the CTA
  inside the mobile menu. Anchor targets sit below the header offset.
- Check 360/390/430/768/1024/1440 widths, keyboard access, contrast and
  reduced motion. All motion must be subtle, and all of it must be disabled
  under `prefers-reduced-motion`.
- Next.js 16.3 in this repo differs from older versions. Read
  `node_modules/next/dist/docs/` before writing route code.

## Approaches considered

| Approach                                          | Trade-off                                                                                                                            | Outcome    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| A. Full rebuild including 3D in one PR            | Faithful, but one very large PR. Mobile/WebGL performance work blocks review of the new positioning.                                 | Not chosen |
| **B. Two PRs: homepage + static office, then 3D** | New positioning reviewable sooner. 3D gets its own performance and accessibility pass. The static office doubles as the 3D fallback. | **Chosen** |
| C. Embed the owner's HTML as-is                   | Bypasses logos, tracking, form protections, SEO and accessibility; loads CDN React.                                                  | Rejected   |

## Source material

The unpacked export is in `/tmp/twproposal/` (`template.html` plus the x-dc
component script). It is not committed. Section content, in order:

1. **Header** — logo; anchors _AI Services_ (#services), _WaveOffice_
   (#waveoffice), _AI Video_ (#video), _Wavemakers_ (#wavemakers),
   _How It Works_ (#how), _Careers_; CTA _Work With Us_.
2. **Hero (#top)**
   - Eyebrow "HUMAN-LED · AI-POWERED · OUTCOME-FOCUSED"; H1 "Pay for progress.
     / Not repetitive work."; supporting paragraph.
   - CTAs _Step inside our AI office_ (→ #waveoffice) and _Define your
     outcome_; line "Human judgment where it matters. Automation where it makes
     sense."
   - "Live from the AI Office" card: an "Agents working" feed of 5 entries with
     Done ticks, a "YOU — Needs your decision" item, and chips (Inbox sorted /
     Leads qualified / Weekly report sent).
   - Four numbered pillars 01–04.
3. **The Wave Effect**: three wins; "old way vs Wave way" comparison; founder
   quote; four benefit cards.
4. **AI-powered services (#services)**: six service cards (titles, text and
   icon paths are in the script's `services` array).
5. **AI Video Engine (#video)**
   - Intro copy and three stat chips.
   - A 7-step pipeline stepper. It auto-advances every 3.2s and has a
     pause/play toggle. Clicking a step selects it and stops auto-play. Each
     step has a tool line and status rows with tag colors. Step 4 shows a
     64-thumbnail batch grid.
   - A CSS phone mock of the OneMiners "Your miner is LOUD." short, marked
     "#ad · Sponsored content for OneMiners" and "DEMO · MADE BY AI AGENTS".
6. **WaveOffice (#waveoffice)**: intro copy, legend (AI agent / Wavemaker),
   "Live · 10 on the floor", and the 3D canvas with drag/zoom/tap and a
   speech bubble.
7. **Meet the team (#office)**
   - Three rooms (Operations Desk, Content Studio, Growth Room) with 10
     people/agents (data in the script's `rooms` array).
   - Clicking an agent shows a detail panel: about, "Working on now",
     "DONE TODAY" list and "Waiting on a human". The default selection is
     Franzh.
   - An "Also in the office" list: Pantry, Lounge, Gym, Space-themed nap room.
8. **Meet the AI Wavemakers (#wavemakers)**: intro copy and three numbered
   cards (build/train/watch over); "clear line" two-column list.
9. **How it works (#how)**: three steps.
10. **Savings calculator (#contact)**: five sliders (defaults staff 5, cost
    1500, auto 60%, leave 2, train 2000), results, comparison bar, hours and
    24/7 tiles, CTA _Send me my AI team plan_, and a footnote.
    - Formula:
      - `now = staff·cost + leave·train/12`
      - `new = staff·cost·(1−a) + staff·400 + leave·train·(1−a)/12`
      - `hours = staff·160·a`
      - `pct = save/now`
    - A "no savings" message shows when `save ≤ 0`.
11. **Footer** (the proposal's Explore/AI Services columns).

## Decisions

Decisions marked _(builder call)_ were made by Claude while writing this
design, not decided by the owner or user. They can be overridden.

- **Structure.** `app/page.tsx` stays a server component. Each section goes in
  `features/home/sections/*.tsx`. All owner copy and data (rooms, feed,
  services, video steps, agent price) lives in a single typed module,
  `features/home/content.ts`, so the 3D scene in PR 2 and the static office
  read the same agent data. _(builder call)_
- **Client islands:**
  - the hero live-feed animation (CSS only if possible)
  - `VideoPipeline`
  - `TeamExplorer` (room/agent selection)
  - `SavingsCalculator`
  - in PR 2, `WaveOffice3D`
- **Calculator logic.** A pure function in `features/home/calculator.ts`,
  unit-tested, with the same formula and rounding as the proposal.
  - Sliders use the shadcn `Slider`, or native range inputs with visible
    labels and `aria-valuetext`.
  - The CTA links to `/business-enquiry` with tracking. Calculator values are
    not passed on. _(builder call; AGENTS.md forbids extra URL data, and the
    proposal's mailto exposed a personal address)_
- **Theme.** Dark only. The proposal has a visitor light/dark toggle; it is
  dropped for PR 1 because no other page has a dark/light pair. _(builder
  call; can be added later)_
- **Header.**
  - Add a `variant="home"` to `Header`/`SiteNavigation`: a dark surface, the
    bright logo, and the proposal's anchors plus _Careers_ → `/careers`.
    _(builder call; the proposal's #careers pointed at the footer)_
  - The CTA _Work With Us_ → `/business-enquiry` with tracking.
  - _Define your outcome_ → `/business-enquiry` with tracking. _(builder
    call; it pointed at the calculator)_
  - Other pages keep today's header until the follow-up project.
- **Footer.** Keep the shared `Footer` (policy links, cookie-notice reopen,
  location) in PR 1. Apply the proposal's footer columns in the follow-up.
  _(builder call)_
- **Motion.**
  - Auto-advance, the live feed, the phone mock, and wave/thumbnail
    animations all stop under reduced motion.
  - The video stepper shows step 1 statically under reduced motion, and the
    pause control remains.
  - Animations pause while off screen.
- **Live wording.** Keep the owner's "Live" labels as written; they are owner
  content. The data is illustrative and static.
- **Static WaveOffice (PR 1).** The #waveoffice section keeps its copy and
  legend.
  - Instead of a canvas, it shows an HTML floor view: three room panels with
    the agent and Wavemaker markers (human markers in the amber accent, AI in
    green, as in the proposal's legend).
  - Choosing a marker selects that agent in Meet the team.
  - This same view is the PR 2 fallback for no-WebGL and reduced-motion
    visitors.
- **Dark-surface logo (user decision, 2026-12-21).** None of the runtime
  logos fits a dark surface. `taskwaveph-logo-on-black.png` is opaque black,
  and `-transparent.png` is the dark-T light-surface version.
  - A Codex agent creates `public/logo/taskwaveph-logo-on-dark.png` from the
    supplied `taskwaveph-logo-on-black.png`. It does this by removing the black
    background to alpha only.
  - It must not redraw, recolor or add effects, and it keeps geometry, colors
    and the white seam. Glyph edges are anti-aliased against black, so the
    agent must un-premultiply against black rather than hard-key it, to avoid
    dark fringes.
  - The tagline that is part of that artwork stays as supplied. If the header
    needs a compact lockup, crop the canvas only.
  - Before use: a side-by-side review against the original on navy
    `#0a1d3b` at the 96px icon and header sizes, then add the file to the
    DESIGN.md §7 asset inventory as a derived runtime asset.
  - The proposal's faint parallax logo mark behind the Wave Effect section is
    dropped, because DESIGN.md forbids logo effects. _(builder call)_
- **Business enquiry form (user decision: update in PR 1).**
  - Replace `services` in `features/leads/schema.ts` with the six AI service
    titles from the homepage. The list is shared by the form, the Next.js
    service and `convex/http.ts`.
  - Convex stores `services: v.array(v.string())`, so historical leads keep
    their old values. No migration or backfill is needed, and admin views and
    exports render the stored strings unchanged.
  - Update `/business-enquiry` intro copy to the AI-agency wording. Update the
    preview/sample lead data and `tests/unit/submissions.test.ts`, and confirm
    an old-value lead still renders in admin and exports.
- **Metadata.** Update only the homepage title and description to the
  AI-agency positioning. The shared sitewide OG image and its alt text, and
  the structured-data description, stay until the follow-up provides new
  artwork. _(builder call: changing the alt text would misdescribe the
  image on every page)_ Keep canonical and JSON-LD.
- **Docs.** Add a dated AGENTS.md entry recording the owner-approved
  positioning and claims, and that the homepage follows the owner HTML.
  Update DESIGN.md §2 and the tagline guidance to note that the homepage now
  leads with "Pay for progress." and the media-kit tagline remains in use
  elsewhere until the follow-up.

## PR 2 — 3D WaveOffice

- Add the `three` npm dependency, current version. Do not use the 2022 UMD
  build.
- Port `initScene` from the proposal script into
  `features/home/waveoffice/scene.ts`: rooms, desks, characters walking
  between desks, labels, speech bubble on tap, drag to orbit, pinch or
  Ctrl+scroll to zoom, zoom/reset buttons, and auto-rotate.
- Load the scene with `next/dynamic` (`ssr: false`) only when the section
  nears the viewport.
- Render only while the section is visible. Dispose of the renderer and
  geometry on unmount. Cap the pixel ratio at 2, and turn shadows off on
  small or low-power screens.
- Fall back to the PR 1 floor view when any of these is true: no WebGL, the
  visitor prefers reduced motion, or the canvas fails to initialise.
- Scrolling with the wheel does not zoom (Ctrl+scroll only), so page scrolling
  is never trapped.
- The keyboard path is the floor view/agent list.
- The canvas has `role="img"` and the proposal's aria-label.

## Verification

- **Unit:** calculator formula, including the no-savings case.
- **e2e:** update `tests/e2e/landing.spec.ts`:
  - new H1 text
  - CTA names and tracked hrefs
  - anchor navigation clears the sticky header
  - no applicant CTAs on the homepage
  - calculator updates results
  - video stepper pause and select
  - agent selection
  - reduced-motion snapshot
- Run lint, typecheck, format:check, test, build and the browser suites.
- Take screenshots at the six widths.
- PR 2: check FPS and memory on a mid-range mobile profile, and confirm the
  fallback path works with WebGL disabled.

## Left to the builder

- Exact Tailwind translation of the proposal's inline styles and CSS
  variables. Map them to brand tokens and add new tokens only where the
  proposal's colors (e.g. `#0E2548`, amber `#FFB23E`) have no equivalent.
- Icon choice: Lucide equivalents or the proposal's SVG paths.
- How the "Live" feed animates, within the motion rules.
