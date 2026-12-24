<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# TaskWavePH — Project Instructions

Read [DESIGN.md](DESIGN.md) before branding or UI changes and inspect existing code.
The owner approved Convex, business enquiries, PDF resumes, and an admin dashboard
on October 1, 2026. This supersedes the original Sheets-only MVP constraints.

## Scope and architecture

- Next.js App Router, strict TypeScript, Tailwind, shadcn/ui, React Hook Form,
  Zod, Lucide, Convex database/file storage, and Clerk staff authentication.
- Convex is the source of truth. Google Sheets sync is deferred. Do not add
  another datastore, object store, CRM, employee management, or applicant login.
- Public forms POST through Next.js services to the authenticated Convex HTTP
  adapter. Keep the shared secret server-side. Backend functions validate again.
- Tables: applications, businessLeads, jobs, adminUsers, staffInvitations, adminActivity, pendingUploads,
  dashboardState (internal metric readiness), applicationNotificationBatches (private email grouping), ownerSettings (QR and campaign defaults),
  jobSlugCounters (transactional publication URL sequence allocation).
  Convex rate-limiter supplies persistent throttling; aggregate components supply
  exact private dashboard counts. Synchronize all write paths, including seeds.
- Administrative functions require verified Clerk identity AND active adminUsers
  approval. Authentication alone grants no record access. Owners alone manage
  staff roles, invitations, and activation. Existing approvals without a role are
  Staff. Bootstrap Owners through trusted internal provisioning; never remove the
  last active Owner, including through CLI provisioning.
- Store resume storage IDs, not public file URLs. Each download checks permission.
  PDF only, optional, up to 2 MB; signature/type checks are not malware scanning.
- Preserve only source, campaign, utm_source, utm_medium, utm_campaign and pathname
  landing_page. Never put applicant information in URLs or logs.
- Submissions require unselected consent, Turnstile, honeypot validation, length
  limits, server timestamps, and idempotency tokens. Success follows confirmed save.
- Reject repeat applications for the same normalized email/job within 24 hours
  transactionally using an index. General applications share one email window;
  different jobs remain eligible. Preserve identical-token retries and release
  failed upload reservations. Return the safe RECENT_APPLICATION code (409).
- Confirmation pages require a signed, kind-specific HttpOnly receipt issued
  after save. Receipts expire after 10 minutes; direct access without one redirects
  to the matching form. Keep confirmation responses private/no-store and noindex.
- Application statuses: New, Reviewed, Shortlisted, Closed. Lead statuses: New,
  Contacted, Closed. Notes are internal and bounded to 2,000 characters.
- Record deletion deletes attached resumes. Clean unlinked uploads after one hour.
  Audit records contain metadata only; do not copy personal information or notes.
- Staff review editors send their loaded status/notes snapshot; job editors send
  their loaded updatedAt revision. Reject stale saves transactionally and preserve
  unsaved entries. Never remount a dirty editor on reactive record updates.

## Pages and design

The public marketing audience is business clients. Home, Services (at /areas-of-work),
WaveOffice, AI Video, Wavemakers, How It Works, and About present the AI-powered agency and lead to business enquiries.
Careers and Apply retain the applicant journey. Shared CTAs must follow page audience.

Public routes: /, /areas-of-work, /waveoffice, /ai-video, /wavemakers, /how-it-works, /careers, /about, /apply,
/business-enquiry, /privacy, /terms, and confirmation routes. Service areas are not verified
vacancies; only approved staff-published job postings are vacancies. Do not invent roles, employee benefits, statistics, or contacts.

Prefer existing shadcn primitives styled with official brand tokens. Preserve
original logos, Poppins, navy/blue/cyan/white identity, and mobile-first layouts.
The October 2026 V1 Team Branding Guide is the current artwork/usage authority;
see DESIGN.md for source links. Use supplied bright logos on dark surfaces and
supplied dark-T logos on light surfaces. Preserve logo geometry, colors and white
seam; do not redraw, recolor or add effects. Clear space is 15% of icon height.
Working minimums are 96px for icons and 550px for tagged lockups; review compact
web/QR placements separately without sacrificing scan reliability or readability.
Supplied SVG icons embed bitmap artwork and must not be treated as true vectors.
Use one coordinated wave treatment per composition and clear, capable, helpful
copy. New guide assets require an explicit implementation review before replacing
existing runtime originals.

Use server components except for needed interactivity. Check 360, 390, 430, 768,
1024, and 1440 pixel layouts, keyboard access, contrast, and reduced motion.

Admin uses a branded shadcn Sidebar, paginated records, filters, detail editing,
protected CV viewing/downloads, branded PDF/styled XLSX exports, and confirmed deletion.
Use an admin-only shadcn Sonner toaster. Database actions show pending feedback,
success only after confirmation, and safe errors while retaining inline messages.
Preview notifications explicitly identify sample changes.
The staff account menu and access-denied sign-out button require a shared
confirmation dialog. Cancel preserves the session and restores focus; pending
sign-out prevents repeat actions, and failures remain visible for retry.
No public marketing sign-up or dashboard links.
Staff account creation requires an Owner invitation and Clerk invite-only mode.
The registration route accepts invitation tickets; ordinary login has no signup
link. Activate only after server-verified Clerk email and invitation metadata match
a pending, unexpired invitation from an active Owner. Ignore user-editable metadata.
Revocation/deactivation removes eligibility immediately; keep account/audit history.
Invitations last seven days; operations are persistently throttled and retry uncertain
sends through reconciliation. Keep the matching Clerk secret in the Convex backend.
Localhost development uses /admin. Deployed administration, APIs, and Clerk
auto-proxy are restricted to the configured admin hostname; public and Vercel
preview hosts cannot access administration. The admin hostname rewrites to this
route tree. Exclude admin from sitemap,
add noindex, and send private/no-store responses. Host routing is not authorization.

## Configuration and delivery

- Document variables in .env.example; .env.local and .convex are git-ignored.
  Never commit secrets, private keys, or service-account credentials.
- Read docs/BACKEND.md for Convex/Clerk/Turnstile setup, trusted staff provisioning,
  local development verification, production domain configuration, and limitations.
- Submissions default to disabled and local preview remains functional. Production
  additionally requires approved privacy policy, organization/contact/retention
  configuration, real Turnstile keys, and separate production services.
- This task builds and tests development integration. Do not deploy, change DNS,
  enable production collection, or merge without an explicit follow-up instruction.
- Preserve feature-friendly structure and isolate service/storage code from UI.
- Use feature branches and conventional commits; meaningful merges use PRs.
- Run lint, typecheck, formatting check, unit/backend tests, build, and browser
  checks. Verify actual Convex development writes; report unavailable external
  authentication verification explicitly rather than claiming mocked login is real.
- Read the Convex expert skill before editing convex/. Use object-form functions,
  args/returns validators, proper generated imports, indexed reads, and pagination.
- Keep this file and DESIGN.md accurate when scope or brand guidance changes.

## Applicant review extension

- Applications include an optional Referred by name/code (trimmed, max 200
  characters). Save it only as private application data, display it read-only,
  and include it in protected exports. Never include it in tracking URLs or logs.

- Read docs/HIRING-REFERENCE.md for the owner-approved screening reference.
  Additional screening fields are optional; preserve historical records and each
  job's work arrangement. Missing-information requests are copied for staff
  review, never automatically sent. Do not adopt OneMiners-specific contacts,
  office details, schedules, photo requirements, or intern offers as TaskWavePH policy.

- Applicant profile fields are read-only; staff edit status and internal notes.
- Render private PDFs with React-PDF and a local worker, without document scripts
  or annotation navigation. Never expose public storage URLs.
- Applicant exports include all matching status-filtered rows, with a 5,000-row
  limit, bounded pagination, approval checks, CSV formula neutralization, and
  explicit XLSX string cells. Export no tokens, fingerprints, or storage IDs.
- Development preview state is synthetic and resets on reload. It must never
  query private records or bypass authentication. All preview routes return 404
  outside localhost development.
- Seeds are internal, idempotent, version-marked, and development-only; cleanup
  targets only owned synthetic records and attached files. Keep the backend seed
  flag disabled after use and never enable it in production.

## Cookies and policy content

- Public pages use an informational essential-cookie notice, not optional tracking
  consent. A versioned acknowledgment cookie lasts 180 days. Keep it separate from
  form consent and never add analytics or advertising integrations implicitly.
- The owner explicitly requested Vercel Web Analytics on October 2, 2026. Track
  public pages only on the configured production site origin. Strip page-view URL
  queries/fragments; exclude admin, local/preview, confirmation routes, custom
  events, and all form contents. Keep public privacy/cookie descriptions accurate.
- Footer cookie information can be reopened; admin and preview pages omit the notice.
- Privacy content uses configured organization/contact/retention values and stays
  a development draft until production privacy configuration is complete and approved.
  The owner approved the current Website Terms for publication on October 2, 2026.
  Public policies use plain language and service-provider categories rather than
  stack names, deployment details, or internal access workflows. Preserve data-use,
  overseas-processing, retention, consent, cookie, and rights disclosures.
  Keep their published label; substantive changes require owner review. Do not invent legal contacts,
  retention periods, operational agreements, or compliance claims.
- The How It Works timeline expands the existing three-step enquiry journey. It is
  website guidance inspired by the brand, not an official media-kit onboarding process.

## Job postings

- Careers lists only Published jobs. Draft, Closed, and Archived postings are private.
- Archived jobs restore to Draft before publication. Jobs with linked applications
  cannot be permanently deleted; check the indexed association in the transaction.
- Leads support an optional priority star (missing means false), not custom CRM tags.
- The admin overview uses full-table transactional aggregates and Philippine dates,
  independent of list pagination/filters. Backfill existing data before displaying totals.
- Approved staff create/edit bounded postings and explicitly confirm
  publication or closure. Preserve closed postings and existing applications.
- Optional application job IDs are validated inside the save transaction; store
  the server-resolved title snapshot. Reject new applications for unavailable jobs,
  while honoring identical retries of already saved submissions.
- Public job reads expose only posting content; all administration retains Clerk
  identity plus active staff approval. Preview jobs never write to the database. On localhost development, Careers
  shows labeled sample jobs when its unfiltered live list is empty; it shares
  state with sample admin tools. Production never uses this fallback.
- Sitemap includes only published job URLs, bounded to 5,000 postings.

## Public navigation and confirmed location

- Public headers remain sticky. Below 1024px show the logo and menu button only;
  put the audience-specific CTA inside the mobile menu. Retain tracking and keyboard
  access, and offset anchor/error focus targets below the header.
- The owner confirmed Dagupan City, Pangasinan, Philippines. Use the shared company
  location; do not infer a street address, office hours, or visitor arrangements.
- Keep motion subtle: smooth anchors and short interaction transitions, disabled
  for reduced motion. Keep standard Next.js route navigation.

## Submission reliability and public caching

- Protected export requests consume persistent per-staff/global budgets before
  fetching records or creating workbooks (5/20 per ten minutes). Resume reads
  consume separate budgets before file access (30/120 per minute). Return private
  HTTP 429 responses with Retry-After; authorization must precede budget checks.
- Cancel protected upstream fetches when callers disconnect and keep bounded
  deadlines. These endpoint limits do not replace backend authorization or cap
  every authenticated Convex query.
- Attempt throttling runs before upload reading and challenge verification. Use
  the existing persistent Convex limiter; return denials so budget updates commit.
  Keep bounded retry timing and safe public error codes, including JOB_UNAVAILABLE.
- Trust forwarding headers only on Vercel deployments; hash validated addresses,
  never store/log raw IPs. Other hosts share a conservative fallback bucket.
- Preserve idempotency tokens for unchanged retries after uncertain failures.
  Disabled buttons/cooldowns supplement server protections. Challenge retries
  retain entries without browser-storage persistence.
- Careers lists and role details read current published jobs without persistent
  caching. Only sitemap generation may cache a bounded first job page for 60
  seconds in production. Keep private data, arbitrary cursors, tracking, and
  eligibility checks uncached; saves always check current job status.

## Recruitment campaigns

- Owner Settings also offers event campaign URL/QR generation for the general
  application form, using saved branding and existing attribution/filter/export paths.
  Campaign codes do not require stored campaign records; scan/click analytics are not added.
- Published jobs offer a client-side campaign URL/QR builder using the configured
  public site origin and allowlisted attribution only. No personal data in links.
- Application filters and exports share exact source/campaign,
  job ID, status, and Philippine date criteria. Use bounded indexed pagination;
  preserve cursors on sparse pages. Never return partial exports as complete.
- Use one filter card with basic status/month/source and an advanced toggle for
  campaign/job/custom dates. Apply and clear update table and exports together.
- The Export dropdown offers branded PDF summaries and full XLSX workbooks. Keep
  exports approval-protected, private/no-store, bounded to 5,000 matching records/
  100 pages/25 seconds, and throttled with the existing export budget.

## Staff workflow extensions

- Applicant lookup uses one database-backed search input for reference/name/email.
  Exact normalized email uses an index; name/reference use a private full-text
  search field populated on intake/seeding and by bounded historical backfill.
  Preserve all existing filters and use the same search for exports. Search terms
  stay in request bodies and local component state, never URLs, logs, or storage.
- Job filters show titles/statuses with paginated options. Source/campaign inputs
  offer bounded known codes while accepting custom exact codes.
- Leads have optional nextFollowUp calendar dates. Compare Philippine dates;
  overdue counts exclude today and Closed leads. Update existing transactional
  aggregates on all writes/deletes. Follow-up edits include the loaded date
  alongside status/notes for conflict detection. No automatic email reminders.
- Staff activity history and recent dashboard audit events are Owner-only on both
  UI and backend. Paginate metadata; resolve staff labels without joining applicant
  profiles or copying notes. Keep admin host/noindex/private-response protections.
- Public form groups explain optional screening. CV byte upload progress is
  separate from confirmed database saving; preserve receipts and idempotent retries.

## Owner settings

- Only active Owners change QR branding and campaign defaults; approved Staff can
  read defaults for campaign generation. Validate colors and options on the backend,
  check loaded revisions, throttle saves, and audit metadata only.
- Keep white QR backgrounds, quiet zones, high error correction, bounded logo sizes,
  and original official artwork. Do not accept arbitrary logo URLs or public settings
  reads. Existing downloaded QR images cannot change retroactively.

- Owner QR PNG uploads use Convex storage, bounded static PNG validation, local
  previews, revision/approval checks at commit, and protected private image reads.
  Delete replaced files and clean unlinked uploads after one hour. Keep file IDs
  server-side and keep the website logo separate from the campaign QR logo.

## Unsaved admin edits

Application review, lead, job, and Owner settings editors protect dirty drafts
when following same-tab links with a branded Keep editing / Discard changes dialog.
Refresh and tab closing use the browser's standard beforeunload warning, subject
to browser support and prior user interaction. Successful saves clear protection;
failed saves preserve it. Downloads, new-tab links, and same-page anchors are
unaffected. Browser Back/Forward and programmatic redirects are not intercepted;
do not patch Next.js router internals or insert synthetic history entries.

## Readable job URLs

Assign immutable title/date/sequence slugs on first publication, using Philippine
calendar dates. Keep indexed slug lookup Published-only; admin routes and application
associations retain internal IDs. Preserve counters after deletion so URLs cannot
be reused. Public links use /careers/{slug} and /apply/{slug}; legacy ID links redirect
only for available jobs and preserve allowlisted attribution. Backfill historical
roles in bounded internal batches before frontend rollout. Application pages are
noindex and do not appear in the sitemap. Slugs are server-managed, not form input.

## Job content formatting

- Description, responsibilities, and requirements support flat bullets, bold, italic,
  paragraphs, and line breaks through the shared editor. Bold/italic use toolbar
  controls or keyboard shortcuts; typed asterisks/underscores stay literal.
- Store validated structured documents alongside server-derived plain text; never
  store/render arbitrary HTML. Keep legacy plain text literal until edited.
- Enforce 10,000 visible characters, 50 KB, and 1,000 document/mark objects per
  field, with existing minimum lengths. Reject unsupported nodes/attributes.
- Preserve formatted bodies on metadata-only older-client saves. Reject body
  changes that omit existing formatting rather than silently removing it.
- Deploy the additive backend field before releasing the editor; no historical
  backfill is needed. Keep revision checks and unsaved drafts intact.

## Application notification emails

- Real application intake schedules optional Resend notifications after save;
  keep provider work outside the intake transaction. Mail failures never undo a
  save or its success receipt. Group new intake over five minutes, then send at
  most three latest applicant names, a total/+N more, and a protected list link.
  No new applications means no batch timer or email. Persist a private per-app
  batch marker so retries/old arrivals cannot join another batch. Bound batches
  to 250 IDs and keep provider enqueue idempotent by batch ID.
- Notifications default to disabled and test mode. Backend-only configuration
  controls sender, recipient and admin URL; never accept these from public input.
- The owner approved including up to three full applicant names in grouped staff
  emails on October 22, 2026. No applicant contacts, CVs, screening answers, notes,
  or auth tokens. New means newly submitted in this batch, not status = New.
  Skip deleted records; skip empty groups. Turning notifications off before the
  five-minute deadline suppresses that group without historical catch-up.
- Staff edits, seeds, existing records and business enquiries send no notifications.
- Keep the Resend webhook signature-verified, bounded, and private/no-store.
  Monitor delivery through the component/provider; no delivery claims on enqueue.
- Preserve existing DNS/email records, disable provider open/click tracking, and
  require explicit authorization before real mail, production enablement or DNS
  changes. See docs/BACKEND.md for configuration, quotas and cleanup behavior.

## AI-agency homepage

- On December 21, 2026 the owner repositioned TaskWavePH as an AI-powered agency
  and supplied the homepage design. Its copy and claims are owner-approved as
  written in `features/home/content.ts`; do not edit or extend them without owner
  review. Spec: docs/superpowers/specs/2026-12-21-ai-agency-homepage-design.md.
- The homepage is dark-only. Every public page shares one header whose links open
  pages, never homepage sections (requested December 24, 2026). WaveOffice, AI
  Video and Wavemakers pages render the homepage sections with `page` headings, so
  copy stays in one place. Keep homepage section anchors working for shared links. All business CTAs, including the savings calculator, link to the
  tracked business enquiry form; never mailto links or calculator values in URLs.
  The calculator runs client-side and stores or sends nothing.
- Dark surfaces use `public/logo/taskwaveph-logo-on-dark.png`, derived from the
  supplied on-black original by black-to-alpha conversion only.
- New business enquiries offer the six homepage AI services; stored leads keep
  their earlier service strings.
- Services, How It Works, About, the footer, navigation ("AI Services") and the
  Organization description reuse the owner's homepage copy alongside neutral
  guidance. Add no new claims there. Services keep their original section anchors so shared links
  still resolve. The How It Works enquiry walkthrough is separate website guidance;
  do not pair it with the owner's three delivery steps.
- Services links to `/business-enquiry?service={title}` preselect one published
  service. Match it against the shared list and ignore anything else; it is not
  tracking and must never carry form values. Links inside public forms open in a
  new tab so typed entries are kept.
- The owner's drifting waves join homepage sections and close other page headers.
  They move continuously without a pause button (requested December 22, 2026) and
  stay still under reduced motion.
- All public pages use the dark homepage palette through `data-site-theme="dark"`
  on the public header and 404 page; admin stays light. Keep illustrations and
  dark-T artwork on light tiles.
- The 3D WaveOffice (three.js) loads client-side only when its section nears the
  viewport. Reduced motion, missing WebGL, or a failed start keep the static floor
  view. Wheel zoom requires Ctrl/Cmd and vertical touch swipes scroll the page, so
  page scrolling is never trapped; rendering
  pauses off screen and resources are disposed on unmount.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
