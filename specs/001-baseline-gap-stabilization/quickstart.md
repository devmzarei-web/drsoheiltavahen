# Quickstart & Validation Guide: Baseline Codebase Gap Stabilization

**Feature**: `001-baseline-gap-stabilization` | **Date**: 2027-01-01

## Prerequisites
- Local MongoDB running (`mongodb://127.0.0.1:27017/drsoheiltavahen` or configured `DATABASE_URI`)
- `apps/cms/.env` and `apps/web/.env.local` configured
- Node.js 20+ and npm/pnpm installed

## 1. Build & Lint Verification
```powershell
# CMS type generation, lint, and build
cd h:\Work\Website\DrTavahen.ir\apps\cms
npm run generate:types
npm run lint
npm run build

# Web lint and build
cd h:\Work\Website\DrTavahen.ir\apps\web
npm run lint
npm run build
```
**Expected:** Both apps pass ESLint and Next.js 16 production build with 0 errors.

## 2. End-to-End Validation Scenarios

### Scenario A: Contact Form Persistence & Privacy (`US-1`, `FR-001`–`FR-003`)
1. Open `/contact` and submit a valid inquiry using Persian digits in the phone field (e.g., `۰۹۱۲۳۴۵۶۷۸۹`).
2. **Expected:** Persian success message shown; record appears in Payload Admin under **Contact Messages** with status `جدید` (`new`).
3. Verify unauthenticated `GET http://localhost:3011/api/contact-messages` returns `403 Forbidden`.
4. Submit 6 rapid requests to `POST /api/contact` from the same IP; **Expected:** 6th request returns `429 Too Many Requests` with a Persian message.

### Scenario B: Domain & Media Delivery (`US-2`, `FR-004`)
1. Inspect `apps/web/next.config.ts` and `GET /sitemap.xml` + `GET /robots.txt`.
2. **Expected:** `cms.drsoheiltavahen.ir` is allowed in `images.remotePatterns`; no `drtavahen.ir` legacy domain leakage in metadata, sitemap, or robots.

### Scenario C: Luxury Testimonial Story Modal (`US-3`, `FR-005`)
1. Open `/` and scroll to the **تجربه دیگران** video testimonials section.
2. Click the action button on a card **with** a linked article and a card **without** a linked article.
3. **Expected:** Both open the luxury in-page modal without navigating away or reloading; linked card displays full story blocks + video; unlinked card displays video + summary + booking CTA; pressing `Escape`, clicking backdrop, or clicking Close dismisses the modal and preserves scroll position.

### Scenario D: Unified Article Blocks, Service Fallback & Redirects (`US-4`, `FR-006`–`FR-008`)
1. Open a service with a linked article (`/services/[slug]`) and a standalone article (`/articles/[slug]`) — **Expected:** Identical block layout and responsive video sizing.
2. Open a published service **without** a linked article (`/services/[slug]`) — **Expected:** Renders fallback treatment summary page with hero, title, short description, and booking CTA (no 404).
3. Open `/specialty-treatments` and `/general-treatments` — **Expected:** Permanent redirect (`308`) to `/services`.
4. Open `/aesthetic-treatments` — **Expected:** Displays all published services where `isAesthetic === true`.

### Scenario E: Version Control Hygiene (`US-5`, `FR-009`)
1. Run `git status` at `h:\Work\Website\DrTavahen.ir`.
2. **Expected:** Clean Git repo with `.env*`, `node_modules/`, `.next/`, `apps/cms/media/`, `Backup/`, and `WEBSITE/` completely ignored.
