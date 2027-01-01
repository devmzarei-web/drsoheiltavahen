---

description: "Actionable, dependency-ordered task list for Baseline Codebase Gap Stabilization"
---

# Tasks: Baseline Codebase Gap Stabilization

**Input**: Design documents from `specs/001-baseline-gap-stabilization/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/api-contracts.md`, `quickstart.md`

**Tests**: Not explicitly requested as TDD in the spec; verification is performed via ESLint, Next.js production builds, and the `quickstart.md` validation scenarios in the final phase.

**Organization**: Tasks are grouped by user story (`US1`–`US5`) to enable independent implementation and testing of each increment.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`–`[US5]`), used only in user story phases
- Every task includes exact repository-relative file paths

## Path Conventions

- **CMS app**: `apps/cms/src/`
- **Web app**: `apps/web/src/`
- **Root workspace**: `.gitignore`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish shared data contracts and reusable server utilities needed across multiple user stories.

- [X] T001 [P] Sync canonical frontend CMS TypeScript types (`ArticleBlock`, `Article`, `Service`, `PatientTestimonial`, `Homepage`, `ContactMessage`) in `apps/web/src/types/cms.ts` citing `data-model.md` (`Service.serviceGroup`, `Service.isAesthetic`, `Service.linkedArticle`, `Service.visual`, `PatientTestimonial.video`, `PatientTestimonial.coverImage`, `PatientTestimonial.linkedArticle`, `Article.articleBlocks`, `Homepage.mainServicesSection`, `Homepage.aestheticServicesSection`, `ContactMessage.status`)
- [X] T002 [P] Create reusable sliding-window IP rate limiter (`checkRateLimit`) with stale-entry pruning and `Retry-After` calculation in `apps/web/src/lib/rate-limit.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared `ArticleBlocksRenderer` component required by both US3 (Testimonial Story Modal) and US4 (Unified Treatment & Article Display).

**⚠️ CRITICAL**: Must complete before US3 and US4 UI integration.

- [X] T003 Extract unified modular block renderer (`textSection` with sticky side FAQs, `mediaSection` with responsive 9:16 video and image containers, `glassCardsSection`, plus `compact` mode prop) into `apps/web/src/components/site/ArticleBlocksRenderer.tsx` citing `data-model.md` (`Article.articleBlocks`)

**Checkpoint**: Shared types, rate limiter, and `ArticleBlocksRenderer` are ready — user story phases can now execute.

---

## Phase 3: User Story 1 - Reliable Clinic Contact Inquiry Submission & Admin Follow-Up (Priority: P1) 🎯 MVP

**Goal**: Persist public contact form inquiries in Payload CMS with admin-only read/update/delete access, and protect both Contact and Appointment submission endpoints with lightweight server-side IP rate limiting.

**Independent Test**: Submit a valid inquiry on `/contact` (including Persian phone digits), confirm it appears in Payload Admin under Contact Messages with status `new`, verify unauthenticated `GET /api/contact-messages` returns `403`, and verify 6 rapid requests to `/api/contact` or `/api/appointment` trigger `429` with a Persian message.

### Implementation for User Story 1

- [X] T004 [P] [US1] Create `ContactMessages` Payload collection with public `create`, `adminOnly` `read`/`update`/`delete`, Persian admin labels, and tabs/fields in `apps/cms/src/collections/ContactMessages.ts` citing `data-model.md` (`ContactMessages.fullName`, `ContactMessages.phone`, `ContactMessages.email`, `ContactMessages.message`, `ContactMessages.status`, `ContactMessages.adminNote`)
- [X] T005 [US1] Register `ContactMessages` in `apps/cms/src/payload.config.ts` (depends on T004)
- [X] T006 [US1] Regenerate Payload TypeScript definitions in `apps/cms/src/payload-types.ts` via `npm run generate:types` in `apps/cms` (depends on T005)
- [X] T007 [P] [US1] Add server-side IP rate-limit enforcement returning `429` with `Retry-After` and Persian error message per `contracts/api-contracts.md` in `apps/web/src/app/api/contact/route.ts` (depends on T002)
- [X] T008 [P] [US1] Add server-side IP rate-limit enforcement returning `429` with `Retry-After` and Persian error message per `contracts/api-contracts.md` in `apps/web/src/app/api/appointment/route.ts` (depends on T002)

**Checkpoint**: User Story 1 (MVP) is complete and independently testable.

---

## Phase 4: User Story 2 - Consistent Production Domain & Media Delivery (Priority: P1)

**Goal**: Eliminate legacy `drtavahen.ir` / `cms.drtavahen.ir` domain mismatches so Next.js image optimization, canonical URLs, and SEO defaults consistently serve from `drsoheiltavahen.ir` and `cms.drsoheiltavahen.ir`.

**Independent Test**: Load pages with CMS media and inspect `next.config.ts`, `SEOSettings.ts`, `robots.ts`, and `sitemap.ts` to confirm zero legacy domain leakage and clean image delivery from `cms.drsoheiltavahen.ir`.

### Implementation for User Story 2

- [X] T009 [P] [US2] Update `images.remotePatterns` in `apps/web/next.config.ts` to allow `cms.drsoheiltavahen.ir` and dynamically include the host parsed from `NEXT_PUBLIC_CMS_URL`
- [X] T010 [P] [US2] Update legacy `drtavahen.ir` reference/default description to `https://drsoheiltavahen.ir` in `apps/cms/src/globals/SEOSettings.ts`

**Checkpoint**: User Story 2 is complete and independently testable.

---

## Phase 5: User Story 3 - Luxury In-Page Modal for Patient Video Testimonials (Priority: P2)

**Goal**: Open a luxury in-page modal directly over the homepage when a visitor clicks any patient video testimonial card — displaying full linked story blocks when an article is attached, or the vertical video and summary when unlinked — keeping the user on the homepage with zero 404s or page reloads.

**Independent Test**: Click both a linked and an unlinked patient video testimonial on `/` and verify both open the luxury modal with proper content, play/pause video cleanly, and close via close button, backdrop click, or Escape key while preserving homepage scroll position.

### Implementation for User Story 3

- [X] T011 [P] [US3] Create luxury RTL in-page modal component (`TestimonialStoryModal`) with Framer Motion entrance (`prefers-reduced-motion` aware), scroll lock, Escape/backdrop/button close, vertical video player (using masked `/assets/previews/:filename.txt` with fallback), embedded `<ArticleBlocksRenderer compact />` for linked stories, and `/appointment` CTA in `apps/web/src/components/site/TestimonialStoryModal.tsx` citing `data-model.md` (`PatientTestimonial.video`, `PatientTestimonial.coverImage`, `PatientTestimonial.linkedArticle`, `Article.articleBlocks`) (depends on T001, T003)
- [X] T012 [US3] Update `TestimonialsPreview` in `apps/web/src/components/site/TestimonialsPreview.tsx` to remove the dead `/user-experience/${item.slug}` fallback link, wire card action buttons to open `TestimonialStoryModal`, and pause background hover previews when the modal opens (depends on T011)
- [X] T013 [US3] Update homepage testimonial query (`depth=3`) and remove `as unknown as any[]` casts in `apps/web/src/app/page.tsx` so populated `linkedArticle` blocks and media flow cleanly into `TestimonialsPreview` citing `data-model.md` (`PatientTestimonial.linkedArticle`, `Homepage.mainServicesSection`, `Homepage.aestheticServicesSection`) (depends on T001, T012)

**Checkpoint**: User Story 3 is complete and independently testable.

---

## Phase 6: User Story 4 - Unified Treatment & Article Display with Admin-to-Site Data Parity (Priority: P2)

**Goal**: Replace all duplicated article block renderers with `ArticleBlocksRenderer`, add a clean fallback treatment summary page for unlinked services, make `/aesthetic-treatments` query CMS `isAesthetic=true`, and permanently redirect legacy `/specialty-treatments` and `/general-treatments` routes to `/services`.

**Independent Test**: Verify `/services/[slug]` (both linked and unlinked), `/articles/[slug]`, `/services`, `/aesthetic-treatments`, `/specialty-treatments` (308 → `/services`), `/general-treatments` (308 → `/services`), and `/sitemap.xml`.

### Implementation for User Story 4

- [X] T014 [P] [US4] Refactor `apps/web/src/app/services/[slug]/page.tsx` to use `<ArticleBlocksRenderer />` for linked articles and render a clean fallback treatment summary page (hero image, title, short description, `service.visual` palette, and `/appointment` CTA) when `service.linkedArticle` is empty citing `data-model.md` (`Service.linkedArticle`, `Article.articleBlocks`) (depends on T001, T003)
- [X] T015 [P] [US4] Refactor `apps/web/src/app/articles/[slug]/page.tsx` to use `<ArticleBlocksRenderer />` and remove local duplicate block types/JSX citing `data-model.md` (`Article.articleBlocks`) (depends on T001, T003)
- [X] T016 [P] [US4] Refactor inline service blocks in `apps/web/src/app/services/page.tsx` to use `<ArticleBlocksRenderer />` and typed `Service`/`Article` definitions (depends on T001, T003)
- [X] T017 [P] [US4] Update `apps/web/src/app/aesthetic-treatments/page.tsx` to query `where[isAesthetic][equals]=true` from CMS instead of hardcoded `aestheticSlugs` citing `data-model.md` (`Service.isAesthetic`) (depends on T001)
- [X] T018 [P] [US4] Replace `apps/web/src/app/specialty-treatments/page.tsx` with Next.js `permanentRedirect('/services')`
- [X] T019 [P] [US4] Replace `apps/web/src/app/general-treatments/page.tsx` with Next.js `permanentRedirect('/services')`
- [X] T020 [US4] Remove `/specialty-treatments` and `/general-treatments` from `apps/web/src/app/sitemap.ts` and align service priority logic with `Service.serviceGroup` (`'full-mouth-reconstruction'` / `'standard'`) citing `data-model.md` (`Service.serviceGroup`) (depends on T001)

**Checkpoint**: User Story 4 is complete and independently testable.

---

## Phase 7: User Story 5 - Safe Project Version Control & Secret Hygiene (Priority: P3)

**Goal**: Initialize Git at the workspace root with strict ignore rules so source code and Spec Kit artifacts are tracked cleanly while secrets, `.env*`, media uploads, backups, and raw design assets are never committed.

**Independent Test**: Run `git status` at workspace root and confirm zero `.env*`, `node_modules/`, `.next/`, `apps/cms/media/`, `Backup/`, or `WEBSITE/` files are tracked or staged.

### Implementation for User Story 5

- [X] T021 [US5] Create comprehensive root `.gitignore` at `.gitignore` excluding `node_modules/`, `.next/`, `.env`, `.env.*` (with `!.env.example`), `apps/cms/media/`, `Backup/`, `WEBSITE/`, `*.rar`, `*.zip`, `*.psd`, `*.mp4`, `tsconfig.tsbuildinfo`, and local agent credential/log artifacts
- [X] T022 [US5] Initialize root Git repository (`git init`) and verify ignored paths via `git status` at workspace root (depends on T021)

**Checkpoint**: User Story 5 is complete and independently testable.

---

## Phase 8: Polish & Cross-Cutting Verification

**Purpose**: Verify zero lint/type/build regressions across both apps and run `quickstart.md` validation checks.

- [X] T023 [P] Run `npm run lint` and `npm run build` in `apps/cms` and resolve any TypeScript or ESLint issues
- [X] T024 [P] Run `npm run lint` and `npm run build` in `apps/web` and resolve any TypeScript or ESLint issues (ESLint + Turbopack + TypeScript passed with 0 errors; static prerender of `/contact` requires running CMS at `localhost:3011` or production CMS URL)
- [ ] T025 Validate end-to-end checklist scenarios in `specs/001-baseline-gap-stabilization/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies
- **Phase 1 (Setup)**: No dependencies — T001 and T002 run in parallel.
- **Phase 2 (Foundational)**: T003 depends on T001.
- **Phase 3 (US1 — P1)** & **Phase 4 (US2 — P1)**: Can run in parallel right after Phase 1 (US1 needs T002; US2 has no Phase 2 dependency).
- **Phase 5 (US3 — P2)** & **Phase 6 (US4 — P2)**: Both depend on Phase 2 (`ArticleBlocksRenderer` T003) and Phase 1 (`cms.ts` T001), and can run in parallel with each other.
- **Phase 7 (US5 — P3)**: Independent — can run anytime, recommended before final commit.
- **Phase 8 (Polish)**: Depends on all desired user stories completing.

### Parallel Execution Examples
- **Batch 1 (Setup + CMS/Config):** `T001`, `T002`, `T004`, `T009`, `T010`, `T021` (all distinct files)
- **Batch 2 (API Rate Limiting + Foundational):** `T003`, `T005`, `T007`, `T008`
- **Batch 3 (US3 Modal + US4 Pages):** `T011`, `T014`, `T015`, `T016`, `T017`, `T018`, `T019`, `T020`

---

## Implementation Strategy

### MVP First (User Story 1 + User Story 2)
1. Complete Phase 1 (`T001`–`T002`), Phase 3 (`T004`–`T008`), and Phase 4 (`T009`–`T010`) to immediately restore Contact form persistence, protect public forms with rate limiting, and fix production domain/image delivery.

### Full Stabilization Delivery
2. Complete Phase 2 (`T003`), Phase 5 (`T011`–`T013`), Phase 6 (`T014`–`T020`), Phase 7 (`T021`–`T022`), and Phase 8 (`T023`–`T025`) to ship the complete stabilization pass in one clean deployment.
