import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { AppointmentForm } from '@/components/forms/AppointmentForm'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { PageHero } from '@/components/site/PageHero'
import { getCollection, getGlobal } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import type {
  AppointmentPageSettings,
  AppointmentSlot,
  CollectionResponse,
  FooterSettings,
  HeaderSettings,
  Service,
  SiteSettings,
} from '@/types/cms'

export async function generateMetadata() {
  const settings = await getGlobal<AppointmentPageSettings>('appointment-page', {
    cache: 'no-store',
  }).catch(() => null)

  return buildMetadata({
    title: settings?.hero?.title || 'رزرو نوبت و مشاوره درمان',
    description:
      settings?.hero?.subtitle ||
      'ثبت درخواست رزرو نوبت، مشاوره درمان و بررسی شرایط درمان با دکتر سهیل تواهن.',
    image: settings?.hero?.image,
    path: '/appointment',
  })
}

export default async function AppointmentPage() {
  const now = encodeURIComponent(new Date().toISOString())

  const [
    siteSettings,
    headerSettings,
    footerSettings,
    appointmentSettings,
    servicesResponse,
    slotsResponse,
  ] = await Promise.all([
    getGlobal<SiteSettings>('site-settings'),
    getGlobal<HeaderSettings>('header-settings'),
    getGlobal<FooterSettings>('footer-settings'),
    getGlobal<AppointmentPageSettings>('appointment-page', { cache: 'no-store' }),
    getCollection<CollectionResponse<Service>>(
      'services',
      'where[status][equals]=published&sort=order&limit=50',
      { cache: 'no-store' },
    ),
    getCollection<CollectionResponse<AppointmentSlot>>(
      'appointment-slots',
      `where[status][equals]=available&where[dateTime][greater_than]=${now}&sort=dateTime&limit=200&depth=1`,
      { cache: 'no-store' },
    ),
  ])

  const visual = appointmentSettings.visual || {}

  return (
    <main style={{ backgroundColor: visual.backgroundColor || '#F8F5EE' }}>
      <BreadcrumbJsonLd
        items={[
          { name: 'خانه', path: '/' },
          { name: 'رزرو نوبت', path: '/appointment' },
        ]}
      />

      <div className="relative">
        <Header
          siteSettings={siteSettings}
          headerSettings={headerSettings}
          services={servicesResponse.docs}
        />

        <PageHero
  eyebrow={appointmentSettings.hero?.eyebrow || 'رزرو و مشاوره'}
  title={appointmentSettings.hero?.title || 'رزرو نوبت و مشاوره درمان'}
  subtitle={
    appointmentSettings.hero?.subtitle ||
    'خدمت موردنظر و زمان مناسب خود را انتخاب کنید تا درخواست نوبت شما برای بررسی ادمین ثبت شود.'
  }
  image={appointmentSettings.hero?.image}
  imageMobile={appointmentSettings.hero?.imageMobile}
  imageAlt={appointmentSettings.hero?.imageAlt}
/>
      </div>

      <section className="py-24">
        <div className="container-soft">
          <AppointmentForm
            services={servicesResponse.docs}
            slots={slotsResponse.docs}
            settings={appointmentSettings}
          />
        </div>
      </section>

      <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
    </main>
  )
}