# Manish Kamalwa — Engineering Portfolio

A single-page React + Vite + TypeScript portfolio for a full-stack software engineer. It leads with NILE and LONY, explains project-linked engineering contributions, and keeps the existing Vercel portfolio URL.

## Stack and structure

React, Vite, strict TypeScript, Tailwind CSS, local Geist fonts, Lucide, restrained Motion transitions, React Hook Form, Zod, and Formspree. Themes use a lightweight local context.

```text
src/sections/       Hero, projects, experience, contributions, contact/resume
src/components/     Active navigation, project dialogs, visuals, form, shared UI
src/content/        Verified profile, project, employment, contribution, resume data
src/config/         Identity and native anchor navigation
src/lib/            Formspree transport, dialog focus, styling utilities
src/styles/         Semantic theme tokens and responsive layouts
public/             One full-stack PDF, fonts/license, favicon, social image
tests/              Unit/component and real-browser checks
vite.config.ts      Static build and generated homepage SEO
vercel.json         Security headers, including the Formspree connection policy
```

There is no router, GitHub API, backend, database, custom API, or deployment pipeline. The page uses #home, #projects, #experience, #contributions, #contact, and the nested #resume anchor. Deeper project details stay in accessible dialogs. Earlier client work is a compact expandable subsection.

## Local development

Use Node.js 22.12+ and pnpm 12.18.0.

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
pnpm build
pnpm preview --port 4173
```

The production output is dist. The default canonical URL remains:
https://manish-portfolio-rdz.vercel.app

## Enquiries: Vercel + Formspree

Vercel hosts the static portfolio; Formspree receives enquiries. There are no Vercel Functions or custom email services.

1. Create a form in Formspree and verify the destination email address.
2. Copy its public endpoint, in the format `https://formspree.io/f/your-form-id`.
3. In the **existing Vercel project**, set `VITE_FORMSPREE_ENDPOINT` to that endpoint.
4. Redeploy so Vite includes the public setting.
5. Make a real enquiry on the deployed site. Verify capture in Formspree and email notification delivery separately.

As checked on 22 December 2026, Formspree's free tier allows 50 submissions/month. Confirm current [Formspree limits](https://formspree.io/plans/) and [Vercel Hobby terms](https://vercel.com/pricing) for the account. A public endpoint is not a secret; never put an API token or email credentials in Vite variables.

The form uses validated name/email/subject/message fields, Formspree's _gotcha honeypot, JSON POSTs, a timeout, duplicate prevention, and accessible status messages. It clears text only after a successful JSON acceptance response. Errors preserve the enquiry and offer email fallback. Formspree owns server-side processing and spam settings; Zod here runs in the browser.

**Without a valid endpoint, visitors see an honest direct-email fallback.** The app does not post to the site root or pretend that an ordinary HTTP 200 means successful enquiry capture. No real submission was sent during automated tests.

## Preserve the existing Vercel link

Update the Git repository connected to the current Vercel project; do not create a new project or rename its assigned domain.

Use the Vite framework preset, `pnpm build`, and output directory `dist`. The Vercel configuration exists for security headers, not routing. Native anchor navigation does not need an SPA catch-all rewrite.

Set these public build variables:

```env
VITE_SITE_URL=https://manish-portfolio-rdz.vercel.app
VITE_SITE_INDEXABLE=true
VITE_FORMSPREE_ENDPOINT=
```

Fill the actual Formspree endpoint. Use indexable=true only for production; Vercel preview deployments are forced noindex. Vite emits the homepage canonical, social metadata, Person/ProfilePage/WebSite JSON-LD, robots.txt, and a one-URL sitemap. This remains a client-rendered SPA, not SSR.

No production project, domain, or account has been modified by the local implementation.

## Content and resume updates

- Identity/URLs: src/config/site.ts
- Header anchors: src/config/navigation.ts
- Hero copy and illustrative application layers: src/content/profile.ts
- Employment: src/content/experience.ts
- Featured and earlier work: src/content/projects.ts
- Engineering contributions: src/content/contributions.ts
- Single full-stack resume: src/content/resume.ts
- PDF: public/resumes/manish-kamalwa-full-stack.pdf
- Themes and layout: src/styles/globals.css

Only the approved full-stack resume is published. Its PDF remains unchanged. Update its source separately if the portfolio domain ever changes.

NILE is in development, Phase 1. LONY is a live product with frontend/maintenance contributions. Metrics describe project scope, not exclusive ownership, traffic, revenue, or business outcomes. Backend experience has no published year count. Linxed, Tifto, and Marketplace remain unpublished pending confirmation. No AI-model ownership, transactional-outbox implementation, retry guarantees, or concurrency benchmarks are invented.

Original architecture/workflow illustrations are labelled. No company screenshots, private source code, schemas, endpoints, or patient/employee data are published. Availability stays undisplayed until confirmed.

## Quality checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The browser suite builds an isolated app in /tmp with a fake test-only Formspree endpoint and serves it on port 4174. All Formspree requests are mocked; nothing is sent to a real account. The production dist build is left untouched. An existing Chrome executable can be used through PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH.

Tests cover configured success/failure, missing configuration, malformed responses, input validation, native anchors, PDF download, themes, mobile navigation, project dialogs, responsive widths, and automated axe checks. Local tests are not a CI/CD pipeline.

For manual Lighthouse, run the production preview, create reports/lighthouse, and use:

```bash
pnpm exec lighthouse http://127.0.0.1:4173/ --chrome-flags="--headless --no-sandbox" --output=html --output=json --output-path=reports/lighthouse/mobile
pnpm exec lighthouse http://127.0.0.1:4173/ --preset=desktop --chrome-flags="--headless --no-sandbox" --output=html --output=json --output-path=reports/lighthouse/desktop
```

Record actual results. Local noindex reduces SEO scores. Lighthouse is a lab measurement, not real-user INP or proof of WCAG conformance. See docs/implementation-report.md for the final checks and remaining setup.

No analytics or tracking is added. Enquiries are used to respond to the sender and are processed by Formspree under the configured account settings.
