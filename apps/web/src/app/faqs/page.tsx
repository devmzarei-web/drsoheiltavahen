import Link from 'next/link'
import { ArrowLeft, CalendarDays, ChevronDown } from 'lucide-react'
import { notFound } from 'next/navigation'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { PageHero } from '@/components/site/PageHero'
import { FAQPageJsonLd } from '@/components/seo/FAQPageJsonLd'
import { getCollection, getGlobal } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import type {
  CollectionResponse,
  FAQ,
  FooterSettings,
  HeaderSettings,
  Page,
  Service,
  SiteSettings,
} from '@/types/cms'

export const revalidate = 60

async function getFaqPage() {
  const response = await getCollection<CollectionResponse<Page>>(
    'pages',
    'where[slug][equals]=faqs&where[status][equals]=published&limit=1',
  ).catch(() => ({ docs: [] }))

  return response.docs[0]
}

export async function generateMetadata() {
  const page = await getFaqPage()

  return buildMetadata({
    title: page?.seo?.title || page?.title || '',
    description: page?.seo?.description || page?.hero?.subtitle || '',
    image: page?.seo?.image,
    path: '/faqs',
  })
}

export default async function FAQsPage() {
  const [siteSettings, headerSettings, footerSettings, services, page, faqs] = await Promise.all([
    getGlobal<SiteSettings>('site-settings'),
    getGlobal<HeaderSettings>('header-settings'),
    getGlobal<FooterSettings>('footer-settings'),
    getCollection<CollectionResponse<Service>>(
      'services',
      'where[status][equals]=published&sort=order&limit=50',
    ),
    getFaqPage(),
    getCollection<CollectionResponse<FAQ>>(
      'faqs',
      'where[status][equals]=published&sort=order&limit=100',
    ),
  ])

  if (!page) notFound()

  const visual = page.visual || {}
  const section = page.sections?.[0]
  const cta = page.cta

  const backgroundColor = visual.backgroundColor || '#F8F5EE'
  const surfaceColor = visual.surfaceColor || '#FFFFFF'
  const darkBackgroundColor = visual.darkBackgroundColor || '#000000'
  const textColor = visual.textColor || '#000000'
  const mutedTextColor = visual.mutedTextColor || '#5E554A'
  const accentColor = visual.accentColor || '#B5A58B'
  const borderColor = visual.borderColor || 'rgba(0,0,0,0.10)'

  return (
    <main style={{ backgroundColor, color: textColor }}>
      <FAQPageJsonLd faqs={faqs.docs} />

      <Header siteSettings={siteSettings} headerSettings={headerSettings} services={services.docs} />

      <PageHero
        eyebrow={page.hero?.eyebrow}
        title={page.hero?.title || page.title}
        subtitle={page.hero?.subtitle}
        image={page.hero?.image}
        imageMobile={page.hero?.imageMobile}
        imageAlt={page.hero?.imageAlt || page.title}
      />

      <section className="py-20 md:py-24">
        <div className="container-soft">
          {section ? (
            <div className="mb-10 max-w-4xl">
              {section.eyebrow ? (
                <p className="mb-3 text-sm font-black" style={{ color: accentColor }}>
                  {section.eyebrow}
                </p>
              ) : null}

              {section.title ? (
                <h1 className="font-display text-4xl font-black leading-[1.2] tracking-[-0.04em] md:text-6xl">
                  {section.title}
                </h1>
              ) : null}

              {section.description ? (
                <p className="text-justify-fa mt-5 max-w-3xl leading-9" style={{ color: mutedTextColor }}>
                  {section.description}
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="grid gap-4">
            {faqs.docs.map((item, index) => (
              <details
                key={item.id}
                className="group rounded-[2rem] border p-6 shadow-xl shadow-black/5 transition open:bg-white/90 md:p-7"
                style={{
                  backgroundColor: surfaceColor,
                  borderColor,
                }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                  <span className="flex items-start gap-4">
                    <span
                      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black"
                      style={{
                        backgroundColor: accentColor,
                        color: '#000000',
                      }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="font-display text-xl font-black leading-8 md:text-2xl">
                      {item.question}
                    </span>
                  </span>

                  <ChevronDown
                    className="shrink-0 transition group-open:rotate-180"
                    size={22}
                    style={{ color: accentColor }}
                  />
                </summary>

                {item.answer ? (
                  <p className="text-justify-fa mt-5 pr-12 leading-9" style={{ color: mutedTextColor }}>
                    {item.answer}
                  </p>
                ) : null}
              </details>
            ))}
          </div>
        </div>
      </section>

      {cta?.enabled !== false && (cta?.title || cta?.description) ? (
        <section className="pb-20 md:pb-28">
          <div className="container-soft">
            <div
              className="relative overflow-hidden rounded-[2.8rem] p-8 shadow-2xl shadow-black/10 md:p-12"
              style={{
                backgroundColor: '#DBCFB6',
                color: '#000000',
              }}
            >
              <div className="relative z-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  {cta.eyebrow ? (
                    <p className="mb-3 text-sm font-black text-black/52">{cta.eyebrow}</p>
                  ) : null}

                  {cta.title ? (
                    <h2 className="font-display text-4xl font-black leading-tight tracking-[-0.04em] md:text-5xl">
                      {cta.title}
                    </h2>
                  ) : null}

                  {cta.description ? (
                    <p className="text-justify-fa mt-5 max-w-3xl leading-8 text-[#5E554A]">
                      {cta.description}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-3">
                  {cta.primaryButtonLabel && cta.primaryButtonUrl ? (
                    <Link
                      href={cta.primaryButtonUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-5 text-base font-black transition hover:-translate-y-1"
                      style={{ backgroundColor: darkBackgroundColor, color: '#F8F5EE' }}
                    >
                      <CalendarDays size={20} />
                      {cta.primaryButtonLabel}
                    </Link>
                  ) : null}

                  {cta.secondaryButtonLabel && cta.secondaryButtonUrl ? (
                    <Link
                      href={cta.secondaryButtonUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white/65 px-8 py-5 text-base font-black text-black transition hover:-translate-y-1"
                    >
                      {cta.secondaryButtonLabel}
                      <ArrowLeft size={18} />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
    </main>
  )
}
