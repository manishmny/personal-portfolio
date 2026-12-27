# Engineering portfolio — final implementation report

Verified locally on 22 December 2026.

## Result

A single-page React/Vite/strict TypeScript portfolio, prepared for the existing Vercel project and URL:

https://manish-portfolio-rdz.vercel.app

The flow is introduction and verified metrics → NILE/LONY featured projects → professional experience → project-linked engineering contributions → contact and the single full-stack resume.

The design uses navy/slate/blue tokens, local Geist typography, original application-layer and NILE architecture illustrations, restrained Motion transitions, responsive layouts, and light/dark/system themes. The reference URL could not be loaded through either the web reader or browser because of access/DNS failure; the implementation follows the written brief and does not copy that site's assets or layout.

## Implemented features

- Full-stack positioning with a strong frontend foundation and hands-on backend experience, without an unconfirmed backend duration.
- Four immediately readable metrics: professional experience, earlier client applications, NILE endpoints, and LONY application pages. Project scope is explicitly labelled.
- A prominent NILE architecture presentation and a distinct LONY workflow layout.
- Accessible in-page project dialogs with verified responsibilities, features, architecture summaries, technical decisions, and scope.
- Compact expandable earlier client work, followed by the verified employment timeline.
- Six contribution groups tied to NILE/LONY: frontend, backend, data, authorization, event publishing, and collaboration/delivery.
- A combined contact/resume section. Only the supplied full-stack PDF is published.
- Native anchor navigation and Intersection Observer active highlighting.
- Mobile menu/dialog focus trapping, Escape, focus restoration, and scroll locking.
- Theme persistence, system preference handling, and first-paint theme initialization.
- Static initial metadata, canonical URL, social image/icon, JSON-LD, generated robots.txt, and a homepage-only sitemap.
- Vercel security headers, including a CSP that permits the configured Formspree origin.
- No GitHub API, repository statistics, router, backend, custom API, Vercel Functions, database, or custom deployment pipeline.

Obsolete about/skills/education sections, Netlify form registration/configuration, their unused content/styles, alternate resumes, and legacy assets have been removed. The published PDF itself is unchanged.

## Enquiry handling

Vercel hosts the portfolio; Formspree receives the enquiries.

The form uses React Hook Form and Zod, accessible field errors, Formspree's _gotcha honeypot, JSON submission, an in-flight lock, a disabled sending state, a timeout, and accessible success/error feedback. Text is cleared only after a successful provider JSON acceptance response. Rejected requests and malformed HTTP 200 responses preserve the enquiry.

Endpoint validation accepts only the expected public HTTPS Formspree form URL. The endpoint is public configuration, not a private API credential.

Without a valid VITE_FORMSPREE_ENDPOINT, visitors see direct email contact instead of a non-working submit form or false success. Form code is fetched as the visitor approaches the contact section. Browser validation is not custom server-side validation; Formspree owns server processing and spam handling.

No real enquiry or email was sent during testing.

## Verification

| Check                                    | Actual result                    |
| ---------------------------------------- | -------------------------------- |
| Strict TypeScript and unused-code checks | Pass                             |
| ESLint                                   | Pass                             |
| Prettier                                 | Pass                             |
| Unit/component tests                     | 33 passed                        |
| Browser tests                            | 10 passed                        |
| Vite production build                    | Pass                             |
| Browser console audit                    | No errors reported by Lighthouse |

Browser checks cover the existing canonical URL, one full-stack PDF, native anchors, active navigation, both project dialogs, themes, mobile focus behavior, earlier-work expansion, provider success/failure, malformed responses, and duplicate prevention.

Responsive page/dialog checks ran at 320, 360, 375, 390, 640, 768, 1024, 1280, 1440, and 1920 pixels. No horizontal overflow was detected. Axe checks covered the configured form/page, both dialogs, and mobile navigation in both themes: eight scans with zero reported WCAG A/AA violations. Automated results do not establish complete WCAG conformance; manual screen-reader testing was not performed.

Tests build an isolated app under /tmp with a fake test-only endpoint. All provider requests are mocked. The production dist build does not receive that test endpoint.

Production asset sizes:

- Initial JavaScript: 396.90 KB, 130.01 KB gzip.
- Deferred form JavaScript: 127.59 KB, 39.88 KB gzip.
- CSS: 39.33 KB, 8.54 KB gzip.

The build succeeds with two non-blocking upstream Zod/Rollup comment-annotation messages.

## Measured Lighthouse

Manual Lighthouse 13.9.1 against the production preview at http://127.0.0.1:4173/, one run per device configuration.

| Device  | Performance | Accessibility | Best practices | SEO |   LCP |    TBT | CLS |
| ------- | ----------: | ------------: | -------------: | --: | ----: | -----: | --: |
| Mobile  |          95 |           100 |            100 |  66 | 1.0 s | 260 ms |   0 |
| Desktop |         100 |           100 |            100 |  66 | 0.3 s |  10 ms |   0 |

SEO is intentionally reduced by local noindex settings. Set VITE_SITE_INDEXABLE=true for production, then measure the deployed site. No production SEO score is claimed. This is a client-rendered SPA and retains its crawling limitations.

Reports are in reports/lighthouse/mobile.report.html/json and desktop.report.html/json. Lab TBT is not real-user INP. No real-user Core Web Vitals or deployed-site performance measurement was performed.

## Missing configuration and content boundaries

- The real Formspree public endpoint has not been supplied. Enquiry delivery remains unverified until it is configured and tested on the deployed site.
- No approved portrait or current enterprise screenshots were supplied; labelled original illustrations are used.
- Backend duration remains omitted per owner confirmation.
- Linxed, Tifto, and Marketplace remain unpublished.
- No outbox/retry/concurrency guarantees, AI model development, production traffic, uptime, revenue, or percentage improvements have been invented.
- NILE remains In Development — Phase 1; LONY remains a live product with frontend/maintenance contributions.
- The single full-stack resume preference overrides the document's two-resume suggestion.

## Run and maintain

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview --port 4173
```

Content is centralized in src/config and src/content. The shared resume path is in src/content/resume.ts; replace the PDF under public/resumes and rebuild. The source has no separate project pages or unused earlier section modules.

See README for the complete local checks, manual Lighthouse commands, content locations, and environment setup.

## Deploy without changing the URL

1. Use the Git repository connected to the existing Vercel project. Do not create a replacement project or rename its assigned domain.
2. Keep the Vite preset, pnpm build, and dist output directory.
3. Create/verify a Formspree form and copy its public endpoint.
4. Set VITE_FORMSPREE_ENDPOINT, VITE_SITE_URL=https://manish-portfolio-rdz.vercel.app, and production VITE_SITE_INDEXABLE=true in Vercel.
5. Redeploy through the project's normal Git integration.
6. Verify one real enquiry in Formspree and notification delivery separately, then check PDFs, canonical URL, sitemap/robots, themes, dialogs, and mobile navigation on the existing domain.

Formspree's free tier was checked as 50 submissions/month; account limits and terms must be verified before use. No paid plan, production account, domain, or deployment was changed by this local work.
