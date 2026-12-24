# Public page SEO

Marketing pages address business clients globally. Careers and Apply address applicants.
Keep titles and descriptions distinct, factual, and consistent with visible content.
Preserve official brand taglines; avoid invented vacancies, benefits, statistics, or contacts.

## Page topics

| Route             | Primary topic                                        |
| ----------------- | ---------------------------------------------------- |
| /                 | AI-powered outsourcing agency                        |
| /areas-of-work    | Six AI-powered services                              |
| /waveoffice       | The 3D office and AI team                            |
| /ai-video         | AI video pipeline, step by step                      |
| /wavemakers       | The people who build and check the agents            |
| /how-it-works     | AI-team steps and what follows an enquiry            |
| /about            | AI-powered agency, Wavemakers and confirmed location |
| /business-enquiry | Discuss an AI team                                   |
| /careers          | Careers and published open roles                     |
| /careers/[jobId]  | The published role's title and location              |
| /apply            | Recruitment application                              |
| /privacy          | Privacy policy                                       |
| /terms            | Website terms                                        |

`lib/page-metadata.ts` supplies canonicals and social metadata. URLs use the
configured `NEXT_PUBLIC_SITE_URL` origin, without tracking queries or fragments.
Use the production canonical hostname in Vercel (currently www.taskwaveph.com).

The static social image is 1200 × 630 in the dark homepage palette, using the
official on-dark logo, Poppins, and the owner's homepage headline and tagline. Regenerate it with `node scripts/generate-share-image.mjs`.
Homepage Organization and WebSite JSON-LD uses confirmed facts only and escapes
script terminators. It is intentionally absent from private administration.

Sitemap entries include public pages and bounded Published job URLs only.
Unavailable roles, administration, previews, and confirmation pages retain
noindex protections. Confirmation pages additionally require a receipt.
JobPosting structured data is deferred until posting data and eligibility are
reviewed. Do not mark service areas as vacancies.

No SEO plugin, new service route, or tracking integration is required.
