# Research & Technical Decisions: Baseline Codebase Gap Stabilization

**Feature**: `001-baseline-gap-stabilization` | **Date**: 2027-01-01

## 1. Contact Messages Persistence & Access Control
- **Decision:** Add a `ContactMessages` Payload collection (`slug: 'contact-messages'`) registered in `apps/cms/src/payload.config.ts` with `create: () => true` (public submission via `apps/web/src/app/api/contact/route.ts`) and `read`/`update`/`delete` restricted to `adminOnly`.
- **Rationale:** Matches the exact pattern already proven in `AppointmentRequests.ts` and immediately satisfies `apps/web/src/app/api/contact/route.ts` (which already POSTs `{ fullName, phone, email, message, status: 'new' }` to `/api/contact-messages`). Keeps patient PII completely inaccessible to unauthenticated users.
- **Alternatives considered:** Storing contact messages inside `AppointmentRequests` with a new `requestType` — rejected because Contact Messages have distinct fields (`email`, no `service`/`slot`) and the frontend API already targets `/api/contact-messages`.

## 2. Lightweight Server-Side Rate Limiting on Public Forms
- **Decision:** Implement a reusable, zero-dependency in-memory sliding-window rate limiter (`apps/web/src/lib/rate-limit.ts`) applied to `POST /api/contact` and `POST /api/appointment`, extracting client IP from `x-forwarded-for` (first entry behind Nginx) or `x-real-ip`, with a default limit of **5 requests per 10 minutes per IP per endpoint** and returning `HTTP 429` with `Retry-After` header and a Persian error message.
- **Rationale:** `apps/web` runs as a single PM2 fork instance (`drsoheiltavahen-web`) behind Nginx on the VPS. An in-memory Map with automatic stale-entry pruning requires zero extra infrastructure (no Redis dependency), zero external packages, and immediately blocks automated form spam.
- **Alternatives considered:** Redis-backed rate limiting (overkill for a single-instance clinic site and adds operational overhead); Nginx `limit_req` only (does not give clean JSON Persian error payloads to the React forms, though it can be layered later).

## 3. Luxury In-Page Modal for Patient Video Testimonials
- **Decision:** Build a dedicated client modal component (`apps/web/src/components/site/TestimonialStoryModal.tsx`) triggered by `TestimonialsPreview.tsx` when clicking any video testimonial card's action button (or card).
  - **Linked testimonials:** Renders the full linked `Article` content (hero/header summary, embedded vertical video preview with controls, and full `articleBlocks` via the shared `<ArticleBlocksRenderer />`, plus a booking CTA to `/appointment`).
  - **Unlinked testimonials:** Renders the testimonial's full vertical video player (with controls & unmuted playback), patient name, treatment title, short summary, and a booking CTA to `/appointment`.
  - **UX & Accessibility:** Smooth Framer Motion backdrop + scale/slide entrance (respecting `prefers-reduced-motion`), body/Lenis scroll lock while open, RTL layout, close on `Escape` key, backdrop click, or close button, and clean video pause/reset on close.
  - **Data Loading:** `apps/web/src/app/page.tsx` already fetches `patient-testimonials` with `depth=2`, which populates `linkedArticle` including its `articleBlocks` and nested media; verify `depth=3` if media inside `linkedArticle.articleBlocks[].mediaItems[].file` needs full object hydration.
- **Rationale:** Eliminates the broken `/user-experience/[slug]` fallback, removes unnecessary page reloads, keeps visitors on the homepage at their exact scroll position, and reuses the unified `<ArticleBlocksRenderer />`.
- **Alternatives considered:** Creating `/user-experience/[slug]` page (rejected by user in Q1—causes unnecessary navigation and reloads); fetching article via client API on modal open (unnecessary when SSR payload can pass populated data cleanly, or can fall back cleanly).

## 4. Unified Article Blocks Renderer & Unlinked Service Fallback
- **Decision:** Extract a shared component (`apps/web/src/components/site/ArticleBlocksRenderer.tsx`) handling `textSection` (with sticky sidebar FAQs), `mediaSection` (responsive 9:16 video and image grids), and `glassCardsSection`, and use it across:
  1. `apps/web/src/app/services/[slug]/page.tsx`
  2. `apps/web/src/app/articles/[slug]/page.tsx`
  3. `apps/web/src/app/services/page.tsx` (inline blocks)
  4. `apps/web/src/components/site/TestimonialStoryModal.tsx`
  - For `/services/[slug]` when a published `Service` has no `linkedArticle`, render a clean fallback treatment summary layout using `service.heroImage`, `service.title`, `service.shortDescription`, `service.visual`, and a primary CTA button linking to `/appointment`.
- **Rationale:** Removes ~600+ lines of duplicated JSX across three routes and guarantees consistent typography, responsive video sizing (`w-fit max-w-full` + `max-h-[70vh]`), and custom palette rendering everywhere.
- **Alternatives considered:** Keeping per-page renderers — rejected due to already-visible drift (e.g., `services/[slug]/page.tsx` had a different video container class than `articles/[slug]/page.tsx`).

## 5. Production Domain Alignment & Legacy Category Redirects
- **Decision:**
  - Update `apps/web/next.config.ts` `images.remotePatterns` to allow `cms.drsoheiltavahen.ir` (and dynamically derive hostname/protocol from `NEXT_PUBLIC_CMS_URL` so dev/staging/prod always work without hardcoding).
  - Update remaining default domain fallbacks in `apps/cms/src/globals/SEOSettings.ts` (`https://drsoheiltavahen.ir`).
  - Replace `apps/web/src/app/specialty-treatments/page.tsx` and `apps/web/src/app/general-treatments/page.tsx` with Next.js `permanentRedirect('/services')` and remove both routes from `apps/web/src/app/sitemap.ts`.
  - Update `apps/web/src/app/aesthetic-treatments/page.tsx` to query `where[isAesthetic][equals]=true` instead of hardcoded slugs.
- **Rationale:** Eliminates domain rejection errors on Next.js `<Image>`, preserves any inbound SEO links to legacy treatment URLs via HTTP 308 permanent redirect, and makes `/aesthetic-treatments` 100% CMS-driven.
- **Alternatives considered:** Deleting legacy routes outright (would return 404 for existing indexed URLs).

## 6. Root Git Repository & Ignore Policy
- **Decision:** Initialize Git at `H:\Work\Website\DrTavahen.ir` with a root `.gitignore` excluding `node_modules/`, `.next/`, `.env`, `.env.*` (except `!.env.example`), `apps/cms/media/`, `Backup/`, `WEBSITE/`, `*.rar`, `*.zip`, `*.psd`, `*.mp4`, `tsconfig.tsbuildinfo`, and `.agents/` local credential/cache files if any.
- **Rationale:** Enables safe tracking, diffs, and rollbacks without committing secrets or multi-gigabyte media/backup folders.
