# Implementation Plan: Baseline Codebase Gap Stabilization

**Branch**: `001-baseline-gap-stabilization` | **Date**: 2027-01-01 | **Spec**: [spec.md](file:///h:/Work/Website/DrTavahen.ir/specs/001-baseline-gap-stabilization/spec.md)

**Input**: Feature specification from `specs/001-baseline-gap-stabilization/spec.md`

## Summary

Stabilize all baseline codebase gaps across `apps/cms` and `apps/web` in one coordinated pass:
1. Add the missing `ContactMessages` Payload collection with public-create / admin-only-read access control and wire lightweight server-side IP rate limiting into both `/api/contact` and `/api/appointment`.
2. Align production domain configuration (`drsoheiltavahen.ir` / `cms.drsoheiltavahen.ir`) in `next.config.ts` and CMS SEO defaults.
3. Replace broken `/user-experience/[slug]` navigation on homepage patient video testimonials with a luxury in-page modal (`TestimonialStoryModal`) that renders full linked story blocks or unlinked video + summary without leaving the homepage.
4. Extract a single reusable `ArticleBlocksRenderer` component across `/services/[slug]`, `/articles/[slug]`, `/services`, and `TestimonialStoryModal`, add a clean fallback summary page for services without a linked article, align `apps/web/src/types/cms.ts` with actual Payload schemas, convert `/specialty-treatments` and `/general-treatments` to permanent redirects to `/services`, and make `/aesthetic-treatments` query `isAesthetic=true`.
5. Initialize root Git version control with a strict `.gitignore` protecting secrets, media binaries, and backup archives.

## Technical Context

**Language/Version**: TypeScript 5.7+ (Node.js 20+)
**Primary Dependencies**: Next.js 16.2.6 (App Router), React 19.2.x, Payload CMS 3.84.1 (`@payloadcms/db-mongodb`), Tailwind CSS v4, Framer Motion 12, Lenis, Lucide React
**Storage**: MongoDB (`drsoheiltavahen` database via Mongoose adapter) + local filesystem media (`apps/cms/media/`)
**Testing**: ESLint + Next.js production builds (`apps/cms` & `apps/web`), Vitest/Playwright available in `apps/cms`, end-to-end manual/HTTP verification per `quickstart.md`
**Target Platform**: Ubuntu 22.04 VPS (Nginx + PM2 + Certbot) with local Windows 11 development
**Project Type**: Dual-app decoupled web platform (`apps/cms` on `:3011` + `apps/web` on `:3010`)
**Performance Goals**: Zero external CDN requests, GPU-composited modal/card animations respecting `prefers-reduced-motion`, zero broken images or 404 routes
**Constraints**: Strict RTL Persian (`lang="fa-IR" dir="rtl"`), Next.js 16 conventions (`apps/web/AGENTS.md`), zero destructive MongoDB schema changes, no new external runtime services (in-memory rate limiting only)
**Scale/Scope**: Single-clinic luxury platform (~15 public routes, 12 CMS collections, 8 globals, ~55 source files)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Pre-Design | Post-Design | Notes |
| --- | --- | --- | --- |
| I. Dual-App Decoupled Architecture | PASS | PASS | `apps/cms` (`:3011`) and `apps/web` (`:3010`) remain cleanly decoupled over HTTP |
| II. CMS-First Content & Visual Control | PASS | PASS | `/aesthetic-treatments` switches from hardcoded slugs to CMS `isAesthetic`; fallback service view respects `service.visual` |
| III. Persian-First RTL & Local-Only Assets | PASS | PASS | All new modal UI, rate-limit errors, and ContactMessages labels are Persian RTL with zero external CDNs |
| IV. Gregorian Storage, Jalali Display | PASS | PASS | No change to Gregorian storage; timestamps remain standard ISO dates |
| V. Server-Side Authority for Booking & Forms | PASS | PASS | Adds server-side IP rate limiting (`429`) to both `/api/contact` and `/api/appointment` alongside existing validation & honeypot |
| VI. SEO-First & Structured Data Integrity | PASS | PASS | Fixes `cms.drsoheiltavahen.ir` remote pattern, removes legacy routes from `sitemap.ts`, uses HTTP 308 redirects |
| VII. Luxury Craft, Motion Discipline & Media Resilience | PASS | PASS | `TestimonialStoryModal` uses Framer Motion + `prefers-reduced-motion`, scroll lock, Escape/backdrop close, and IDM-safe video proxy |
| VIII. Schema-Frontend Type Parity & DRY Components | PASS | PASS | Syncs `apps/web/src/types/cms.ts` and unifies 3 duplicated block renderers into `ArticleBlocksRenderer` |
| IX. Patient Privacy, Access Control & Secret Hygiene | PASS | PASS | `ContactMessages` uses `adminOnly` read/update/delete; root `.gitignore` blocks `.env*`, backups, and media |

**Gate Result:** ALL 9 PRINCIPLES PASS — zero violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-baseline-gap-stabilization/
├── plan.md              # This file
├── research.md          # Phase 0 architectural decisions
├── data-model.md        # ContactMessages & aligned CMS/Web types
├── quickstart.md        # End-to-end validation scenarios
├── contracts/
│   └── api-contracts.md # REST, rate-limit, modal & redirect contracts
└── checklists/
    └── requirements.md  # Spec quality checklist (16/16 passing)
```

### Source Code (repository root)

```text
.gitignore                                                  # NEW: root ignore rules for secrets, media, backups
apps/
├── cms/
│   └── src/
│       ├── payload.config.ts                               # EDIT: register ContactMessages collection
│       ├── payload-types.ts                                # REGENERATE: via npm run generate:types
│       ├── collections/
│       │   └── ContactMessages.ts                          # NEW: ContactMessages collection (public create, admin read/update/delete)
│       └── globals/
│           └── SEOSettings.ts                              # EDIT: update legacy drtavahen.ir example/default
└── web/
    ├── next.config.ts                                      # EDIT: allow cms.drsoheiltavahen.ir & dynamic NEXT_PUBLIC_CMS_URL host
    └── src/
        ├── lib/
        │   └── rate-limit.ts                               # NEW: lightweight sliding-window IP rate limiter
        ├── types/
        │   └── cms.ts                                      # EDIT: sync Article, ArticleBlock, Service, PatientTestimonial, Homepage, ContactMessage
        ├── components/
        │   └── site/
        │       ├── ArticleBlocksRenderer.tsx               # NEW: unified textSection/mediaSection/glassCardsSection renderer
        │       ├── TestimonialStoryModal.tsx               # NEW: luxury in-page modal for linked & unlinked video testimonials
        │       └── TestimonialsPreview.tsx                 # EDIT: trigger TestimonialStoryModal instead of dead /user-experience link
        └── app/
            ├── page.tsx                                    # EDIT: pass populated testimonials (depth=3) with clean types (remove any casts)
            ├── sitemap.ts                                  # EDIT: remove legacy specialty/general routes, align serviceGroup priority logic
            ├── api/
            │   ├── contact/route.ts                        # EDIT: add rate-limit check
            │   └── appointment/route.ts                    # EDIT: add rate-limit check
            ├── services/
            │   ├── page.tsx                                # EDIT: use ArticleBlocksRenderer
            │   └── [slug]/page.tsx                         # EDIT: use ArticleBlocksRenderer + fallback summary page when linkedArticle is empty
            ├── articles/
            │   └── [slug]/page.tsx                         # EDIT: use ArticleBlocksRenderer
            ├── aesthetic-treatments/
            │   └── page.tsx                                # EDIT: filter by CMS isAesthetic=true instead of hardcoded slugs
            ├── specialty-treatments/
            │   └── page.tsx                                # EDIT: permanentRedirect('/services')
            └── general-treatments/
                └── page.tsx                                # EDIT: permanentRedirect('/services')
```

**Structure Decision**: Dual-app workspace layout (`apps/cms` + `apps/web`) preserved strictly per Constitution Principle I; all new shared UI components live under `apps/web/src/components/site/` and server utilities under `apps/web/src/lib/`.

## Complexity Tracking

> No Constitution violations — table intentionally empty.
