import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { PageHero } from '@/components/site/PageHero'
import { ServicesPreview } from '@/components/site/ServicesPreview'
import { getCollection, getGlobal } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import type {
  CollectionResponse,
  FooterSettings,
  HeaderSettings,
  Service,
  SiteSettings,
} from '@/types/cms'

export async function generateMetadata() {
  return buildMetadata({
    title: 'درمان‌های زیبایی دندان | دکتر سهیل تواهن',
    description:
      'درمان‌های زیبایی دندان شامل کامپوزیت، لمینت و بلیچینگ با تمرکز بر لبخند طبیعی و هماهنگ با چهره.',
    path: '/aesthetic-treatments',
  })
}

export default async function AestheticTreatmentsPage() {
  const [siteSettings, headerSettings, footerSettings, headerServices, aestheticServices] =
    await Promise.all([
      getGlobal<SiteSettings>('site-settings'),
      getGlobal<HeaderSettings>('header-settings'),
      getGlobal<FooterSettings>('footer-settings'),
      getCollection<CollectionResponse<Service>>(
        'services',
        'where[status][equals]=published&sort=order&limit=50',
      ),
      getCollection<CollectionResponse<Service>>(
        'services',
        'where[status][equals]=published&where[isAesthetic][equals]=true&sort=order&limit=100',
      ),
    ])

  return (
    <main>
      <Header
        siteSettings={siteSettings}
        headerSettings={headerSettings}
        services={headerServices.docs}
      />

      <PageHero
        eyebrow="درمان‌های زیبایی"
        title="زیبایی"
        subtitle="کامپوزیت، لمینت و بلیچینگ برای طراحی لبخندی طبیعی، تمیز و هماهنگ با چهره"
        imageAlt="درمان‌های زیبایی دندان دکتر سهیل تواهن"
      />

      <ServicesPreview
        services={aestheticServices.docs}
        section={{
          enabled: true,
          title: 'زیبایی',
          layout: 'grid',
          backgroundColor: '#F8F5EE',
          textColor: '#000000',
          mutedTextColor: '#5E554A',
          accentColor: '#B5A58B',
          cardBackgroundColor: '#DBCFB6',
          buttonBackgroundColor: '#000000',
          buttonTextColor: '#F8F5EE',
        }}
      />

      <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
    </main>
  )
}
