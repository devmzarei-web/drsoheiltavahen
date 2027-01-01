# Interface Contracts: Baseline Codebase Gap Stabilization

**Feature**: `001-baseline-gap-stabilization` | **Date**: 2027-01-01

## 1. `POST /api/contact` (`apps/web/src/app/api/contact/route.ts`)

### Request Body (`application/json`)
```json
{
  "fullName": "محمد احمدی",
  "phone": "۰۹۱۲۳۴۵۶۷۸۹",
  "email": "optional@example.com",
  "message": "توضیحات درخواست مشاوره حداقل ۱۰ کاراکتر",
  "website": ""
}
```

### Responses
- **200 OK**: `{ "ok": true, "message": "پیام شما ثبت شد. پس از بررسی، کلینیک با شما تماس می‌گیرد.", "data": { ... } }`
- **400 Bad Request**: Validation failure (honeypot filled, name < 3 chars, invalid Iranian phone, invalid email, message < 10 chars).
- **429 Too Many Requests**: Rate limit exceeded (with `Retry-After` header):
  `{ "ok": false, "message": "تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً چند دقیقه دیگر دوباره تلاش کنید." }`
- **500 Internal Server Error**: CMS unreachable or unexpected error (Persian user-friendly fallback message).

---

## 2. `POST /api/appointment` (`apps/web/src/app/api/appointment/route.ts`)

- Preserves existing request/response contract for `appointment`, `treatment-consultation`, and `full-mouth-review`.
- **Added Rate-Limit Contract**:
  - Limit: 5 requests per 10-minute sliding window per client IP.
  - **429 Too Many Requests** with `Retry-After` header and Persian error message:
    `{ "ok": false, "message": "تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً چند دقیقه دیگر دوباره تلاش کنید." }`

---

## 3. Payload REST Endpoint: `/api/contact-messages` (`apps/cms`)

| Method | Auth Required | Behavior |
| --- | --- | --- |
| `POST /api/contact-messages` | No (public) | Creates new contact message (`status` defaults to `'new'`) |
| `GET /api/contact-messages` | Yes (Admin) | Returns `403` for unauthenticated callers; lists inquiries for admins |
| `PATCH /api/contact-messages/:id` | Yes (Admin) | Updates `status` / `adminNote` |
| `DELETE /api/contact-messages/:id` | Yes (Admin) | Deletes record |

---

## 4. UI Component Contracts (`apps/web`)

### `ArticleBlocksRenderer` (`src/components/site/ArticleBlocksRenderer.tsx`)
Props:
- `blocks: ArticleBlock[]`
- `palette: { backgroundColor: string; surfaceColor: string; textColor: string; mutedTextColor: string; accentColor: string }`
- `compact?: boolean` (optional tighter spacing when rendered inside `TestimonialStoryModal`)

### `TestimonialStoryModal` (`src/components/site/TestimonialStoryModal.tsx`)
Props:
- `testimonial: PatientTestimonial | null`
- `onClose: () => void`
Behavior:
- Renders when `testimonial !== null`.
- Locks page scroll while open; closes on Escape key, backdrop click, or close button.
- Displays vertical video player (masked URL `/assets/previews/:filename.txt` or fallback `getMediaUrl(video)`) + patient name + treatment title + short summary.
- When `testimonial.linkedArticle` is a populated `Article` with `articleBlocks`, renders full story blocks via `<ArticleBlocksRenderer compact />`.
- Includes a primary CTA linking to `/appointment`.

### Legacy Route Redirects
- `GET /specialty-treatments` → HTTP `308 Permanent Redirect` to `/services`
- `GET /general-treatments` → HTTP `308 Permanent Redirect` to `/services`
- `GET /sitemap.xml` → Excludes `/specialty-treatments` and `/general-treatments`; includes `/services`, `/aesthetic-treatments`, and all published `/services/[slug]` routes.
