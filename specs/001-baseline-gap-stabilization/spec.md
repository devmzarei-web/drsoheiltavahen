# Feature Specification: Baseline Codebase Gap Stabilization

**Feature Branch**: `001-baseline-gap-stabilization`

**Created**: 2027-01-01

**Status**: Draft

**Input**: User description: "for all the gaps you found, create 1 spec to handle them all at one, run /speckit-specify then /speckit-clarify right after"

## Clarifications

### Session 2027-01-01

- Q: What should happen to the button on a homepage patient video testimonial card when no full story article is linked to it? → A: Open a luxury in-page modal on the homepage for all patient video testimonials (both linked stories showing full story details and unlinked ones showing the video and summary), keeping the user on the homepage without page navigation or reloads.
- Q: How should the legacy `/specialty-treatments` and `/general-treatments` pages behave now that treatments in the admin panel are grouped into `standard`, `full-mouth-reconstruction`, and an `isAesthetic` flag? → A: Permanently redirect `/specialty-treatments` and `/general-treatments` to `/services` and remove them from the sitemap.
- Q: What should visitors see if they open a published treatment URL (`/services/[slug]`) that does not yet have a detailed article linked to it? → A: Render a clean fallback treatment summary page (hero image, title, short description, and booking CTA).
- Q: Should this stabilization spec stay strictly focused on fixing the existing codebase gaps, or should it also include net-new planned features like the `/financing` installment page and CAPTCHA/rate-limiting? → A: Fix all existing codebase gaps plus add lightweight server-side rate limiting on public forms (Contact and Appointment); defer `/financing` and third-party CAPTCHA to separate follow-up specs.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Reliable Clinic Contact Inquiry Submission & Admin Follow-Up (Priority: P1)

A prospective patient visits the clinic Contact page, fills in their full name, Iranian phone number, optional email, and inquiry message, and submits the form. The clinic receives and stores the inquiry in the administrative panel so reception staff can review it, update its follow-up status, add internal notes, and call the patient back.

**Why this priority**: Currently, patient contact submissions fail because no storage record exists on the administrative side to receive them—causing lost patient leads and broken trust.

**Independent Test**: Can be fully tested by submitting a valid contact inquiry from the public Contact page, verifying the patient sees a Persian confirmation message, and confirming the inquiry appears in the admin panel with editable follow-up status and internal notes while remaining hidden from unauthenticated public visitors.

**Acceptance Scenarios**:

1. **Given** a visitor is on the Contact page, **When** they submit a valid full name, Iranian mobile/landline number, optional email, and message of at least 10 characters, **Then** the inquiry is saved with an initial status of "new" and the visitor receives a clear Persian confirmation message.
2. **Given** a visitor submits a contact inquiry with Persian or Arabic digits in their phone number, **When** the system processes the submission, **Then** the numerals are normalized and accepted without error.
3. **Given** an automated bot fills the hidden anti-spam field, **When** the form is submitted, **Then** the system rejects the request without creating a contact record.
4. **Given** an authenticated clinic administrator logs into the admin panel, **When** they open the Contact Messages section, **Then** they can view all submitted inquiries, filter/sort by status and date, update follow-up status (e.g., new, in review, contacted, closed), and save internal admin notes.
5. **Given** an unauthenticated visitor or external caller attempts to read, modify, or delete submitted contact messages, **When** they request that data, **Then** access is denied so patient personal information remains private.

---

### User Story 2 - Consistent Production Domain & Media Delivery (Priority: P1)

A visitor browses any public page on `drsoheiltavahen.ir` (homepage, treatments, gallery, articles, appointment, contact, and social share previews) and sees all clinic photography, icons, and canonical links load reliably from the official production domain without broken images or references to legacy/incorrect domains.

**Why this priority**: Mismatched domain configurations cause broken optimized images, incorrect canonical URLs, and degraded search engine indexing on the live clinic website.

**Independent Test**: Can be fully tested by loading the homepage, a service detail page, an article page, the gallery, and checking page metadata/canonical tags and sitemap entries to confirm every media asset and URL resolves cleanly under the official production domain.

**Acceptance Scenarios**:

1. **Given** the clinic website is running in production under `drsoheiltavahen.ir` with media served from `cms.drsoheiltavahen.ir`, **When** a visitor loads any page with clinic images, **Then** all images render without domain-rejection errors.
2. **Given** a search engine crawler or social sharing tool inspects any public page, **When** it reads canonical URLs, Open Graph tags, sitemap entries, and robots directives, **Then** all URLs consistently reference the configured production domain with no legacy domain leakage.

---

### User Story 3 - Luxury In-Page Modal for Patient Video Testimonials (Priority: P2)

A visitor scrolls through the vertical patient video testimonials on the homepage and clicks a testimonial card's action button. Instead of navigating away or reloading the page, a luxury in-page modal opens directly over the homepage—showcasing the full linked treatment story details when an article is attached, or the full video and summary when no story article is linked—allowing the visitor to close the modal and stay seamlessly in place on the homepage.

**Why this priority**: Navigating to a broken 404 route erodes credibility, and forcing full page reloads interrupts browsing flow; an in-page luxury modal eliminates dead links while delivering a smoother, higher-conversion experience.

**Independent Test**: Can be fully tested by clicking two published video testimonials on the homepage—one with a linked story article and one without—and verifying both open a luxury in-page modal with the appropriate content (full story details vs. video + summary) and close cleanly back to the same scroll position without page navigation or 404 errors.

**Acceptance Scenarios**:

1. **Given** a published patient video testimonial has a linked treatment story, **When** a visitor clicks the card's story button on the homepage, **Then** a luxury in-page modal opens over the homepage displaying the full story details without navigating away or reloading the page.
2. **Given** a published patient video testimonial does not have a linked treatment story, **When** a visitor clicks the card's action button on the homepage, **Then** the same luxury in-page modal opens displaying the testimonial's video, patient name, treatment title, and summary without any 404 error.
3. **Given** the testimonial modal is open, **When** the visitor closes it (via close button, backdrop click, or Escape key), **Then** the modal closes smoothly, video playback stops, and the visitor remains at their exact position on the homepage.

---

### User Story 4 - Unified Treatment & Article Display with Admin-to-Site Data Parity (Priority: P2)

A clinic administrator publishes or updates treatments (general, aesthetic, full-mouth reconstruction), homepage sections, or standalone articles in the admin panel, and visitors experience consistent visual presentation, accurate categorization, and identical block rendering across both treatment detail pages and standalone articles.

**Why this priority**: Divergent data definitions between the admin panel and public site, along with duplicated page layouts, cause subtle display bugs, broken filters, and inconsistent styling whenever content is edited.

**Independent Test**: Can be fully tested by editing a treatment's group/aesthetic flag, homepage section settings, and an article containing text, FAQ, media (image and video), and highlight card blocks, then verifying both the treatment route and standalone article route render identically and reflect all admin changes accurately.

**Acceptance Scenarios**:

1. **Given** an article contains text sections with side FAQs, image/video media sections, and highlight cards, **When** viewed either through a linked treatment page or directly as a standalone article, **Then** both pages render with identical layout quality, responsive video sizing, RTL typography, and custom color palettes.
2. **Given** an administrator configures treatments using the active service categories and aesthetic flags, **When** visitors browse the homepage, treatment category pages, and sitemap, **Then** all treatments appear in their intended sections without missing items or stale category mismatches.
3. **Given** an administrator updates homepage sections or video testimonials in the admin panel, **When** the public site loads those records, **Then** all fields (titles, videos, cover images, linked stories, and visual colors) are consumed cleanly without mismatched or dropped properties.

---

### User Story 5 - Safe Project Version Control & Secret Hygiene (Priority: P3)

A developer or maintainer works on the project workspace with proper version control enabled so every stabilization fix and future feature is tracked, reviewable, and reversible—while sensitive credentials, local environment files, large media uploads, and backup archives are strictly excluded from tracking.

**Why this priority**: Without version control and ignore rules, future development risks accidental data loss, difficult rollbacks, or leaking production secrets.

**Independent Test**: Can be fully tested by checking repository status after initialization and confirming all source files are tracked cleanly while environment files, uploaded media, local backups, design exports, and agent credential folders remain untracked/ignored.

**Acceptance Scenarios**:

1. **Given** the project workspace is initialized under version control, **When** a maintainer checks workspace status, **Then** all application source files and specifications are cleanly tracked.
2. **Given** local environment files, database backups, raw media uploads, and dependency caches exist in the workspace, **When** a maintainer checks workspace status, **Then** none of those sensitive or bulky files are staged or eligible for accidental commit.

---

### Edge Cases

- What happens when a patient submits the Contact form while the content backend is temporarily unreachable? The visitor MUST see a friendly Persian error message without losing their typed form inputs.
- What happens when a video testimonial has a cover image but its video file is missing or not in a supported preview format? The card MUST gracefully display the cover image without console/runtime crashes or broken player controls.
- What happens when a service has no linked article (`linkedArticle` is empty) and a visitor navigates directly to its slug? The page MUST render a clean fallback treatment summary page using the service's own hero image, title, short description, visual palette, and a booking CTA button instead of returning a 404.
- What happens when an article media block contains a vertical (9:16) video versus a horizontal (16:9) image? Both media formats MUST scale cleanly inside their containers on mobile and desktop without awkward cropping or horizontal overflow.
- What happens when an administrator leaves optional color or SEO fields blank on a page, service, or article? The public site MUST fall back cleanly to the global theme and default clinic SEO values.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The administrative panel MUST provide a Contact Messages record type capable of storing patient inquiries with full name, phone number, optional email, message body, follow-up status (`new`, `in-review`, `contacted`, `closed`), and internal admin notes.
- **FR-002**: Public visitors MUST be able to create new Contact Messages via the public Contact form, while reading, updating, and deleting Contact Messages MUST be restricted exclusively to authenticated clinic administrators.
- **FR-003**: The Contact submission flow MUST validate required fields (full name minimum 3 characters, valid Iranian mobile or landline number after Persian/Arabic numeral normalization, valid optional email format, message minimum 10 characters) and reject honeypot-triggered spam requests server-side; both public form submission endpoints (Contact and Appointment) MUST enforce lightweight server-side rate limiting per client IP, returning a clear Persian "too many requests" error when exceeded.
- **FR-004**: All media delivery rules, default metadata values, canonical URLs, and sitemap/robots outputs MUST support and consistently reference the official production domain (`drsoheiltavahen.ir` and `cms.drsoheiltavahen.ir`) via environment configuration with zero hardcoded legacy domain mismatches.
- **FR-005**: Clicking a patient video testimonial card's action button on the homepage MUST open a luxury in-page modal directly over the homepage—displaying full linked story content when an article is attached, or the video and summary when no story article is linked—keeping the visitor on the homepage without page navigation, reloads, or 404 errors, with accessible close controls (close button, backdrop click, Escape key).
- **FR-006**: Treatment detail pages and standalone article pages MUST share a single unified content block presentation for text sections (with optional side FAQs), media sections (images and videos), and highlight card sections so visual behavior and updates remain consistent across both routes; when a published treatment has no linked article, `/services/[slug]` MUST render a clean fallback treatment summary page with its hero image, title, short description, and a booking CTA button.
- **FR-007**: All shared data definitions between the administrative content model and the public site MUST accurately reflect the active fields for treatments (including standard vs. full-mouth reconstruction grouping, aesthetic flag, and linked article), homepage sections (main services and aesthetic services), and video testimonials (video, cover image, slug, short summary, linked story).
- **FR-008**: Treatment category listings and sitemap generation MUST accurately reflect the active treatment categorization model (`standard`, `full-mouth-reconstruction`, and `isAesthetic`); legacy `/specialty-treatments` and `/general-treatments` routes MUST permanently redirect to `/services` and be excluded from the sitemap.
- **FR-009**: The project workspace MUST be initialized with version control and comprehensive ignore rules that exclude secrets, local environment files, dependency directories, build artifacts, uploaded media binaries, backup archives, and raw design assets.
- **FR-010**: All stabilized flows MUST pass automated quality checks (linting and full production builds for both the administrative app and the public website) with zero errors.

### Key Entities *(include if feature involves data)*

- **Contact Message**: Represents a general inquiry or consultation message submitted through the Contact page. Attributes: full name, phone number, optional email, message text, follow-up status (`new`, `in-review`, `contacted`, `closed`), internal admin note, created/updated timestamps.
- **Patient Video Testimonial**: Represents a short vertical patient experience video displayed on the homepage. Attributes: patient name, slug, treatment title, short summary, vertical video asset, cover image, optional linked story article, display order, publication status, visual text/accent colors.
- **Treatment (Service)**: Represents a dental treatment offered by the clinic. Attributes: title, slug, short description, hero image, optional icon, service group (`standard` or `full-mouth-reconstruction`), aesthetic indicator, homepage visibility flag, display order, publication status, optional linked detailed article, visual palette, SEO metadata.
- **Article**: Represents a modular long-form educational page or patient success story. Attributes: title, slug, hero configuration (desktop/mobile images, eyebrow, title, subtitle), ordered content blocks (text + FAQs, media items, highlight cards), custom visual palette, SEO metadata.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of valid Contact form submissions are persisted and immediately visible to authenticated clinic administrators in the admin panel, while 100% of unauthenticated read/modify attempts are rejected.
- **SC-002**: 0 broken media assets or legacy-domain canonical/Open Graph URLs appear across all public routes on `drsoheiltavahen.ir`.
- **SC-003**: 100% of patient video testimonial cards open a responsive luxury in-page modal directly on the homepage (with full story details when linked, or video + summary when unlinked) with 0 dead links, 0 404 errors, and 0 unnecessary page reloads.
- **SC-004**: 100% of modular article block types (text with FAQs, images/videos, highlight cards) render with identical layout and styling across both treatment detail pages and standalone article pages.
- **SC-005**: Both the administrative application and the public website complete clean builds and lint checks with 0 errors and 0 mismatched data-contract warnings.
- **SC-006**: 0 secret files, environment files, media uploads, or backup directories are tracked by version control after repository initialization.

## Assumptions

- This specification focuses on stabilizing all existing codebase gaps discovered during the initial audit plus adding lightweight server-side rate limiting on the public Contact and Appointment forms. Larger net-new product features from the original clinic plan (the `/financing` installment consultation flow and third-party Iranian CAPTCHA integration) remain scoped for separate follow-up specifications.
- Production domain is `https://drsoheiltavahen.ir` and CMS domain is `https://cms.drsoheiltavahen.ir`, with local development remaining configurable via environment variables.
- Existing published content in the production MongoDB database must remain intact and compatible after these changes (no destructive schema drops).
