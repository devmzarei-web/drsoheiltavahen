# Data Model: Baseline Codebase Gap Stabilization

**Feature**: `001-baseline-gap-stabilization` | **Date**: 2027-01-01

## 1. New CMS Collection: `ContactMessages` (`contact-messages`)

Location: `apps/cms/src/collections/ContactMessages.ts` (registered in `apps/cms/src/payload.config.ts`)

| Field | Type | Required | Default | Admin / Validation Notes |
| --- | --- | --- | --- | --- |
| `fullName` | `text` | Yes | — | Title field (`useAsTitle`), min 3 chars enforced in API |
| `phone` | `text` | Yes | — | Normalized Iranian mobile/landline number |
| `email` | `email` | No | — | Optional valid email |
| `message` | `textarea` | Yes | — | Patient inquiry message |
| `status` | `select` | Yes | `'new'` | Options: `'new'` (جدید), `'in-review'` (در حال بررسی), `'contacted'` (تماس گرفته شد), `'closed'` (بسته شده) |
| `adminNote` | `textarea` | No | — | Internal staff follow-up notes |

### Access Control
- `create`: Public (`() => true`) — allows `apps/web/src/app/api/contact/route.ts` to persist inquiries.
- `read`: `adminOnly` (`Boolean(req.user)`) — protects patient PII.
- `update`: `adminOnly`
- `delete`: `adminOnly`

### State Transitions (`status`)
`new` → `in-review` → `contacted` → `closed` (admins may also transition directly between any statuses during follow-up).

---

## 2. Aligned Frontend TypeScript Contracts (`apps/web/src/types/cms.ts`)

### `ArticleBlock` & `Article` (New canonical shared types)
- `ArticleBlock`: discriminated union or structured block type supporting:
  - `blockType: 'textSection'` (`title`, `subtitle?`, `body`, `faqs?: Array<{ id?: string; question: string; answer: string }>`)
  - `blockType: 'mediaSection'` (`title?`, `mediaItems: Array<{ id?: string; mediaType: 'image' | 'video'; file: Relation<Media> }>`, `caption?`)
  - `blockType: 'glassCardsSection'` (`title`, `cards: Array<{ id?: string; title: string; description: string }>`)
- `Article`: `id`, `title`, `slug`, `hero?` (`eyebrow?`, `title?`, `subtitle?`, `image?`, `imageMobile?`), `articleBlocks?: ArticleBlock[]`, `visual?` (`backgroundColor?`, `surfaceColor?`, `textColor?`, `mutedTextColor?`, `accentColor?`), `seo?` (`title?`, `description?`, `image?`).

### `Service` (Aligned with `apps/cms/src/collections/Services.ts`)
- `serviceGroup`: `'standard' | 'full-mouth-reconstruction'` (replaces stale `'specialty' | 'general'`)
- `isAesthetic?: boolean`
- `linkedArticle?: Relation<Article> | null`
- `visual?.backgroundEffect?: 'none' | 'particles'`

### `PatientTestimonial` (Aligned with `apps/cms/src/collections/PatientTestimonials.ts`)
- `id`, `fullName`, `slug`, `treatmentTitle?`, `shortSummary?`
- `video?: Relation<Media> | null`
- `coverImage?: Relation<Media> | null`
- `linkedArticle?: Relation<Article> | null`
- `order?`, `status?: 'published' | 'draft'`
- `visual?: { textColor?: string; mutedTextColor?: string; accentColor?: string }`

### `Homepage` (Aligned with `apps/cms/src/globals/Homepage.ts`)
- `mainServicesSection?: HomeServicesSection`
- `aestheticServicesSection?: HomeServicesSection`
- `hero` extended with `heroTitle?`, `heroSubtitle?`, `heroSubtitleColor?`, `heroTitleColor?`, `heroDescription?`, `heroDescriptionColor?`.

### `ContactMessage` (New frontend type)
- `id`, `fullName`, `phone`, `email?`, `message`, `status: 'new' | 'in-review' | 'contacted' | 'closed'`, `adminNote?`, `createdAt?`, `updatedAt?`.
