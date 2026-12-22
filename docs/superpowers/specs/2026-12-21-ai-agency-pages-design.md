# AI-agency positioning for Services, How It Works, About and footer — design

Date: 2026-12-21 · Branch: `feat/ai-agency-pages` (stacked on PR #19)
Follow-up named in `2026-12-21-ai-agency-homepage-design.md`. The user asked for
this to run autonomously ("fsd"). Every decision below is a builder call and can
be overridden.

## Intent

Bring the rest of the business-facing site in line with the owner-approved
AI-agency positioning. Visitors should no longer move from an AI-agency homepage
to pages that sell "Philippine outsourcing and business support".

## Constraint that shapes everything

Only the homepage copy is owner-approved (`features/home/content.ts`). These
pages reuse that copy and do not add new claims, prices, statistics or promises.
Where existing neutral website guidance (the How It Works enquiry walkthrough)
still holds, keep it and edit only the words that describe the old positioning.

## Decisions

- **Visual style:** keep the existing light `ContentPage` layout on these pages.
  Only the homepage is dark. A sitewide dark redesign would be a separate
  owner decision.
- **Services (`/areas-of-work`):**
  - Header copy:
    - eyebrow "AI-powered services"
    - title: the owner's AI services title
    - description: the owner's hero paragraph
  - Six sections, one per AI service. Each section has:
    - the owner's title and text
    - the existing illustration
    - a "Discuss …" link
  - Keep the existing section IDs (`#customer-support` … `#lead-generation-sales`)
    so old shared links and footer anchors keep working.
  - Drop the per-service headlines and "examples" lists. They described the
    human outsourcing offer, and the owner supplied no AI equivalents.
  - Add the owner's "A clear line between what AI does and what you do" split.
  - Keep the closing note that scope is agreed per business.
- **How It Works:**
  - The journey uses the owner's three steps (Show us the busywork / We build
    your AI team / Agents deliver, you decide).
  - Page title: "Three steps to your own AI team."
  - The owner's steps describe delivery, so they do not link to the enquiry
    walkthrough step by step. The walkthrough follows under its own heading,
    "What happens after you enquire"; its `#step-N` anchors remain.
  - The detailed walkthrough stays as website guidance (allowed by AGENTS.md).
    One sentence changes: "Filipino talent, communication, and organized
    processes" becomes "AI agents, Wavemakers and organized processes".
- **About:**
  - The page description is the owner's footer line. "Who we are" uses the
    hero and Wavemakers paragraphs, plus the location.
  - "What guides our work" becomes the owner's founder quote and the three
    Wavemaker cards (build / train / watch over).
  - The closing section is reworded to list the AI services by name, with no
    new claims.
  - The monogram figure and its media-kit tagline caption stay; DESIGN.md says
    the tagline remains in use outside the homepage.
- **Footer:**
  - The owner's footer line replaces the outsourcing description.
  - "Our services" lists the six AI services, linking to the stable anchors.
  - The footer keeps its light styling, policy links and cookie reopen link.
- **Navigation:** the default navigation label "Services" becomes "AI Services".
  The route stays `/areas-of-work`.
- **SEO:**
  - Page titles and descriptions move to AI wording.
  - The Organization JSON-LD description uses the owner's footer line.
  - The sitewide default and business enquiry metadata move to AI wording.
  - The shared OG image and its alt text stay, because the image is unchanged.
- **Cleanup:**
  - Remove the now-unused `areas`, `themes` and `steps` from
    `lib/brand-content.ts`, if they are unused.
  - Update AGENTS.md "Pages and design" and the DESIGN.md §2 note.

## Non-goals

- Careers and Apply: applicant pages keep their audience.
- Privacy and terms copy: needs owner review.
- New imagery.
- Changing the `/areas-of-work` URL.
