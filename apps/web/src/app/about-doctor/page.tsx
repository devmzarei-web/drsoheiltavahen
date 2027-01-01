import Link from 'next/link'
import { ArrowLeft, CalendarDays, CheckCircle2 } from 'lucide-react'
import { notFound } from 'next/navigation'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { PageHero } from '@/components/site/PageHero'
import { getCollection, getGlobal, getMediaUrl } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import type {
  CollectionResponse,
  FooterSettings,
  HeaderSettings,
  Page,
  PageSection,
  Service,
  SiteSettings,
} from '@/types/cms'

export const revalidate = 60

async function getAboutDoctorPage() {
  const response = await getCollection<CollectionResponse<Page>>(
    'pages',
    'where[slug][equals]=about-doctor&where[status][equals]=published&limit=1',
  ).catch(() => ({ docs: [] }))

  return response.docs[0]
}

export async function generateMetadata() {
  const page = await getAboutDoctorPage()

  return buildMetadata({
    title: page?.seo?.title || page?.title || '',
    description: page?.seo?.description || page?.hero?.subtitle || '',
    image: page?.seo?.image,
    path: '/about-doctor',
  })
}

function SectionImage({ section }: { section: PageSection }) {
  const imageUrl = getMediaUrl(section.image)

  if (!imageUrl) return null

  return (
    <div className="overflow-hidden rounded-[2.4rem] border border-black/10 bg-[#DBCFB6] shadow-2xl shadow-black/10">
      <img
        src={imageUrl}
        alt={section.imageAlt || section.title || ''}
        className="h-full min-h-[280px] w-full object-cover"
      />
    </div>
  )
}

function SectionButton({ section }: { section: PageSection }) {
  if (!section.buttonLabel || !section.buttonUrl) return null

  return (
    <Link
      href={section.buttonUrl}
      className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-sm font-black shadow-xl shadow-black/15 transition hover:-translate-y-1"
      style={{ backgroundColor: '#000000', color: '#F8F5EE' }}
    >
      {section.buttonLabel}
      <ArrowLeft size={17} />
    </Link>
  )
}

function FeaturedSection({
  section,
  visual,
}: {
  section: PageSection
  visual: NonNullable<Page['visual']>
}) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background: `radial-gradient(circle at 12% 8%, ${visual.accentColor || '#B5A58B'}33, transparent 32%), radial-gradient(circle at 84% 76%, #DBCFB677, transparent 36%)`,
        }}
      />

      <div className="container-soft relative z-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <article
            className="relative overflow-hidden rounded-[2.8rem] border p-7 shadow-2xl shadow-black/10 backdrop-blur md:p-10 lg:p-12"
            style={{
              backgroundColor: `${visual.surfaceColor || '#FFFFFF'}AA`,
              borderColor: visual.borderColor || 'rgba(0,0,0,0.10)',
            }}
          >
            <div className="relative z-10">
              {section.eyebrow ? (
                <p
                  className="mb-5 w-fit rounded-full border px-5 py-2 text-xs font-black"
                  style={{
                    backgroundColor: '#DBCFB6CC',
                    borderColor: visual.borderColor || 'rgba(0,0,0,0.10)',
                    color: visual.textColor || '#000000',
                  }}
                >
                  {section.eyebrow}
                </p>
              ) : null}

              {section.title ? (
                <h1 className="font-display max-w-4xl text-4xl font-black leading-[1.16] tracking-[-0.045em] md:text-6xl">
                  {section.title}
                </h1>
              ) : null}

              {section.description ? (
                <p
                  className="text-justify-fa mt-8 max-w-3xl text-base leading-9 md:text-lg md:leading-10"
                  style={{ color: visual.mutedTextColor || '#5E554A' }}
                >
                  {section.description}
                </p>
              ) : null}

              <div className="mt-10">
                <SectionButton section={section} />
              </div>
            </div>
          </article>

          <SectionImage section={section} />
        </div>
      </div>
    </section>
  )
}

function CardSection({
  section,
  index,
  visual,
  dark = false,
}: {
  section: PageSection
  index: number
  visual: NonNullable<Page['visual']>
  dark?: boolean
}) {
  return (
    <article
      className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-[2.4rem] border p-7 transition hover:-translate-y-1"
      style={{
        backgroundColor: dark ? visual.darkBackgroundColor || '#000000' : visual.surfaceColor || '#FFFFFF',
        borderColor: dark ? 'rgba(255,255,255,0.12)' : visual.borderColor || 'rgba(0,0,0,0.10)',
        color: dark ? '#F8F5EE' : visual.textColor || '#000000',
      }}
    >
      {getMediaUrl(section.image) ? (
        <img
          src={getMediaUrl(section.image)}
          alt={section.imageAlt || section.title || ''}
          className="-mx-7 -mt-7 mb-7 h-48 w-[calc(100%+3.5rem)] object-cover"
        />
      ) : null}

      <span
        className="mb-7 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black"
        style={{
          backgroundColor: visual.accentColor || '#B5A58B',
          color: '#000000',
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      {section.eyebrow ? (
        <p className="mb-3 text-xs font-black" style={{ color: visual.accentColor || '#B5A58B' }}>
          {section.eyebrow}
        </p>
      ) : null}

      {section.title ? (
        <h3 className="font-display text-2xl font-black leading-tight">{section.title}</h3>
      ) : null}

      {section.description ? (
        <p
          className="text-justify-fa mt-5 leading-8"
          style={{
            color: dark ? 'rgba(248,245,238,0.68)' : visual.mutedTextColor || '#5E554A',
          }}
        >
          {section.description}
        </p>
      ) : null}

      <div className="mt-7">
        <SectionButton section={section} />
      </div>
    </article>
  )
}

function SplitSection({
  section,
  index,
  visual,
}: {
  section: PageSection
  index: number
  visual: NonNullable<Page['visual']>
}) {
  const imageUrl = getMediaUrl(section.image)
  const reversed = index % 2 === 1

  return (
    <article
      className="grid overflow-hidden rounded-[2.6rem] border shadow-2xl shadow-black/5 lg:grid-cols-2"
      style={{
        backgroundColor: visual.surfaceColor || '#FFFFFF',
        borderColor: visual.borderColor || 'rgba(0,0,0,0.10)',
      }}
    >
      {imageUrl ? (
        <div className={reversed ? 'lg:order-2' : ''}>
          <img
            src={imageUrl}
            alt={section.imageAlt || section.title || ''}
            className="h-full min-h-[300px] w-full object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-col justify-center p-7 md:p-10">
        {section.eyebrow ? (
          <p className="mb-4 text-xs font-black" style={{ color: visual.accentColor || '#B5A58B' }}>
            {section.eyebrow}
          </p>
        ) : null}

        {section.title ? (
          <h3 className="font-display text-3xl font-black leading-tight md:text-5xl">
            {section.title}
          </h3>
        ) : null}

        {section.description ? (
          <p
            className="text-justify-fa mt-6 leading-9"
            style={{ color: visual.mutedTextColor || '#5E554A' }}
          >
            {section.description}
          </p>
        ) : null}

        <div className="mt-7">
          <SectionButton section={section} />
        </div>
      </div>
    </article>
  )
}

function QuoteSection({
  section,
  visual,
}: {
  section: PageSection
  visual: NonNullable<Page['visual']>
}) {
  return (
    <section className="py-10">
      <div className="container-soft">
        <div
          className="rounded-[2.6rem] p-8 text-center shadow-2xl shadow-black/10 md:p-12"
          style={{
            backgroundColor: visual.darkBackgroundColor || '#000000',
            color: '#F8F5EE',
          }}
        >
          {section.eyebrow ? (
            <p className="mb-5 text-sm font-black" style={{ color: visual.accentColor || '#B5A58B' }}>
              {section.eyebrow}
            </p>
          ) : null}

          {section.title ? (
            <h2 className="font-display text-3xl font-black leading-[1.45] md:text-5xl">
              {section.title}
            </h2>
          ) : null}

          {section.description ? (
            <p className="mx-auto mt-6 max-w-4xl text-justify-fa leading-9 text-white/68">
              {section.description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default async function AboutDoctorPage() {
  const [siteSettings, headerSettings, footerSettings, services, page] = await Promise.all([
    getGlobal<SiteSettings>('site-settings'),
    getGlobal<HeaderSettings>('header-settings'),
    getGlobal<FooterSettings>('footer-settings'),
    getCollection<CollectionResponse<Service>>(
      'services',
      'where[status][equals]=published&sort=order&limit=50',
    ),
    getAboutDoctorPage(),
  ])

  if (!page) notFound()

  const visual = page.visual || {}
  const sections = page.sections || []
  const featured = sections.find((section) => section.layout === 'featured') || sections[0]
  const normalSections = sections.filter((section) => section !== featured)
  const cta = page.cta

  return (
    <main style={{ backgroundColor: visual.backgroundColor || '#F8F5EE', color: visual.textColor || '#000000' }}>
      <Header siteSettings={siteSettings} headerSettings={headerSettings} services={services.docs} />

      <PageHero
        eyebrow={page.hero?.eyebrow}
        title={page.hero?.title || page.title}
        subtitle={page.hero?.subtitle}
        image={page.hero?.image}
        imageMobile={page.hero?.imageMobile}
        imageAlt={page.hero?.imageAlt || page.title}
      />

      {featured ? <FeaturedSection section={featured} visual={visual} /> : null}

      {normalSections.length > 0 ? (
        <section
          className="py-20 md:py-24"
          style={{
            backgroundColor: visual.darkBackgroundColor || '#000000',
            color: '#F8F5EE',
          }}
        >
          <div className="container-soft">
            <div className="grid gap-5 md:grid-cols-3">
              {normalSections
                .filter((section) => section.layout === 'card' || section.layout === 'dark-card')
                .map((section, index) => (
                  <CardSection
                    key={section.id || `${section.title}-${index}`}
                    section={section}
                    index={index}
                    visual={visual}
                    dark={section.layout === 'dark-card'}
                  />
                ))}
            </div>
          </div>
        </section>
      ) : null}

      {normalSections.filter((section) => section.layout === 'split').length > 0 ? (
        <section className="py-20 md:py-28">
          <div className="container-soft grid gap-6">
            {normalSections
              .filter((section) => section.layout === 'split')
              .map((section, index) => (
                <SplitSection
                  key={section.id || `${section.title}-${index}`}
                  section={section}
                  index={index}
                  visual={visual}
                />
              ))}
          </div>
        </section>
      ) : null}

      {normalSections
        .filter((section) => section.layout === 'quote')
        .map((section, index) => (
          <QuoteSection
            key={section.id || `${section.title}-${index}`}
            section={section}
            visual={visual}
          />
        ))}

      {cta?.enabled !== false && (cta?.title || cta?.description) ? (
        <section className="pt-14 pb-20 md:pt-20 md:pb-28">
          <div className="container-soft">
            <div
              className="relative overflow-hidden rounded-[2.8rem] p-8 shadow-2xl shadow-black/10 md:p-12"
              style={{ backgroundColor: '#DBCFB6' }}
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
                      style={{ backgroundColor: '#000000', color: '#F8F5EE' }}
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
