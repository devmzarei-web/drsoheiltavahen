import {
  Clock3,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { PageHero } from '@/components/site/PageHero'
import { getCollection, getGlobal } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import type {
  CollectionResponse,
  ContactPageSettings,
  FooterSettings,
  HeaderSettings,
  Service,
  SiteSettings,
  SocialLink,
} from '@/types/cms'

export async function generateMetadata() {
  return buildMetadata({
    title: 'تماس با دکتر سهیل تواهن',
    description: 'اطلاعات تماس، آدرس، ساعت کاری و راه‌های ارتباطی با دکتر سهیل تواهن.',
    path: '/contact',
  })
}

const InstagramGlyph = ({ size = 22 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <circle
      cx="12"
      cy="12"
      r="4"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
  </svg>
)

const socialIconMap = {
  instagram: InstagramGlyph,
  whatsapp: MessageCircle,
  telegram: Send,
  youtube: Globe,
  linkedin: Globe,
  aparat: Globe,
  other: Globe,
}

const getSocialLabel = (link: SocialLink) => {
  if (link.title) return link.title

  switch (link.platform) {
    case 'instagram':
      return 'اینستاگرام'
    case 'whatsapp':
      return 'واتساپ'
    case 'telegram':
      return 'تلگرام'
    case 'youtube':
      return 'یوتیوب'
    case 'linkedin':
      return 'لینکدین'
    case 'aparat':
      return 'آپارات'
    default:
      return 'شبکه اجتماعی'
  }
}

export default async function ContactPage() {
  const [siteSettings, headerSettings, footerSettings, contactSettings, services, socialLinks] =
    await Promise.all([
      getGlobal<SiteSettings>('site-settings'),
      getGlobal<HeaderSettings>('header-settings'),
      getGlobal<FooterSettings>('footer-settings'),
      getGlobal<ContactPageSettings>('contact-page'),
      getCollection<CollectionResponse<Service>>(
        'services',
        'where[status][equals]=published&sort=order&limit=50',
      ),
      getCollection<CollectionResponse<SocialLink>>(
        'social-links',
        'where[active][equals]=true&sort=order&limit=20',
      ).catch(() => ({ docs: [] })),
    ])

  const contact = siteSettings?.contact || {}
  const hero = contactSettings?.hero || {}
  const info = contactSettings?.info || {}
  const visual = contactSettings?.visual || {}

  const backgroundColor = visual.backgroundColor || '#F8F5EE'
  const infoBackgroundColor = visual.infoBackgroundColor || '#DBCFB6'
  const textColor = visual.textColor || '#000000'
  const mutedTextColor = visual.mutedTextColor || '#5E554A'
  const accentColor = visual.accentColor || '#B5A58B'

  const cards = [
    contact.phone
      ? {
          icon: Phone,
          title: 'شماره تماس',
          value: contact.phone,
          href: `tel:${contact.phone}`,
        }
      : null,
    contact.whatsapp
      ? {
          icon: MessageCircle,
          title: 'واتساپ',
          value: contact.whatsapp,
          href: `https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`,
        }
      : null,
    contact.email
      ? {
          icon: Mail,
          title: 'ایمیل',
          value: contact.email,
          href: `mailto:${contact.email}`,
        }
      : null,
    contact.address
      ? {
          icon: MapPin,
          title: 'آدرس',
          value: contact.address,
          href: contact.mapLink || undefined,
        }
      : null,
    contact.workingHours
      ? {
          icon: Clock3,
          title: 'ساعت کاری',
          value: contact.workingHours,
          href: undefined,
        }
      : null,
  ].filter(Boolean) as {
    icon: typeof Phone
    title: string
    value: string
    href?: string
  }[]

  const activeSocialLinks = socialLinks.docs.filter((item) => item.url)

  return (
    <main style={{ backgroundColor, color: textColor }}>
      <Header siteSettings={siteSettings} headerSettings={headerSettings} services={services.docs} />

      <PageHero
        eyebrow={hero.eyebrow || 'تماس'}
        title={hero.title || 'تماس با دکتر سهیل تواهن'}
        subtitle={
          hero.subtitle ||
          'برای هماهنگی نوبت، دریافت اطلاعات مطب و راه‌های ارتباطی از این بخش استفاده کنید.'
        }
        image={hero.image}
        imageMobile={hero.imageMobile}
        imageAlt={hero.imageAlt || 'تماس با دکتر سهیل تواهن'}
      />

      <section className="py-20 md:py-24">
        <div className="container-soft">
          <div className="mb-10 max-w-4xl">
            <p className="mb-3 text-sm font-black" style={{ color: accentColor }}>
              {info.eyebrow || 'راه‌های ارتباطی'}
            </p>

            <h1 className="font-display text-4xl font-black leading-[1.2] tracking-[-0.04em] md:text-6xl">
              {info.title || 'اطلاعات تماس و آدرس'}
            </h1>

            <p className="mt-5 max-w-3xl leading-9" style={{ color: mutedTextColor }}>
              {info.description ||
                'برای هماهنگی نوبت یا دریافت اطلاعات بیشتر، از شماره تماس، آدرس مطب و راه‌های ارتباطی استفاده کنید.'}
            </p>
          </div>

          <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon
              const content = (
                <div
                  className="luxury-card flex h-full items-start gap-4 p-6 transition hover:-translate-y-1"
                  style={{
                    backgroundColor: infoBackgroundColor,
                    color: textColor,
                    borderColor: 'rgba(0,0,0,0.08)',
                  }}
                >
                  <div
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                    style={{
                      backgroundColor: `${accentColor}33`,
                      color: textColor,
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-black">{card.title}</p>
                    <p
                      className="mt-1.5 whitespace-pre-line text-sm font-bold leading-7"
                      style={{ color: mutedTextColor }}
                    >
                      {card.value}
                    </p>
                  </div>
                </div>
              )

              if (card.href) {
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="block h-full"
                  >
                    {content}
                  </a>
                )
              }

              return (
                <div key={card.title} className="h-full">
                  {content}
                </div>
              )
            })}
          </div>

          {activeSocialLinks.length > 0 ? (
            <div className="mt-14">
              <div className="mb-7">
                <p className="mb-3 text-sm font-black" style={{ color: accentColor }}>
                  شبکه‌های اجتماعی
                </p>
                <h2 className="font-display text-3xl font-black md:text-4xl">
                  ارتباط در شبکه‌های اجتماعی
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activeSocialLinks.map((link) => {
                  const Icon = socialIconMap[link.platform || 'other'] || Globe
                  const label = getSocialLabel(link)

                  return (
                    <a
                      key={link.id}
                      href={link.url || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="luxury-card group flex items-center gap-4 p-5 transition hover:-translate-y-1"
                      style={{
                        backgroundColor: infoBackgroundColor,
                        color: textColor,
                        borderColor: 'rgba(0,0,0,0.08)',
                      }}
                    >
                      <span
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                        style={{
                          backgroundColor: `${accentColor}33`,
                          color: textColor,
                        }}
                      >
                        <Icon size={22} />
                      </span>

                      <span>
                        <span className="block font-display text-lg font-black">{label}</span>
                        <span className="mt-1 block text-sm font-bold" style={{ color: mutedTextColor }}>
                          مشاهده صفحه
                        </span>
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>
          ) : null}

          {contact.mapLink ? (
            <div className="mt-10">
              <a
                href={contact.mapLink}
                target="_blank"
                rel="noreferrer"
                className="luxury-button inline-flex rounded-full px-7 py-4 text-sm font-black"
                style={{
                  backgroundColor: '#000000',
                  color: '#F8F5EE',
                }}
              >
                مشاهده مسیر روی نقشه
              </a>
            </div>
          ) : null}
        </div>
      </section>

      <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
    </main>
  )
}
