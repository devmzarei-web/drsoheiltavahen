import Link from 'next/link'
import { ArrowLeft, CalendarDays, Home, Phone, SearchX } from 'lucide-react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { getCollection, getGlobal } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import type {
  CollectionResponse,
  FooterSettings,
  HeaderSettings,
  Service,
  SiteSettings,
} from '@/types/cms'

export const metadata = buildMetadata({
  title: 'صفحه پیدا نشد',
  description:
    'صفحه موردنظر پیدا نشد. می‌توانید به صفحه اصلی، درمان‌ها، رزرو نوبت یا تماس با دکتر سهیل تواهن بروید.',
  path: '/404',
  noIndex: true,
})

export default async function NotFound() {
  const [siteSettings, headerSettings, footerSettings, servicesResponse] = await Promise.all([
    getGlobal<SiteSettings>('site-settings').catch(() => undefined),
    getGlobal<HeaderSettings>('header-settings').catch(() => undefined),
    getGlobal<FooterSettings>('footer-settings').catch(() => undefined),
    getCollection<CollectionResponse<Service>>(
      'services',
      'where[status][equals]=published&sort=order&limit=12',
    ).catch(() => ({ docs: [] })),
  ])

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <div className="relative">
        <Header
          siteSettings={siteSettings}
          headerSettings={headerSettings}
          services={servicesResponse.docs}
        />

        <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#000000] px-4 pb-16 pt-36 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(181,165,139,0.24),transparent_34%),linear-gradient(135deg,rgba(0,0,0,0.92),rgba(17,16,14,0.98))]" />

          <div className="container-soft relative z-10">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto mb-8 grid h-24 w-24 place-items-center rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl shadow-black/20 backdrop-blur">
                <SearchX size={46} className="text-[#d8b47c]" />
              </div>

              <p className="mb-4 text-sm font-black tracking-[0.24em] text-[#d8b47c]">
                404
              </p>

              <h1 className="font-display text-4xl font-black leading-[1.25] md:text-7xl">
                صفحه موردنظر پیدا نشد
              </h1>

              <p className="mx-auto mt-6 max-w-2xl leading-9 text-white/72">
                ممکن است آدرس صفحه تغییر کرده باشد یا لینک واردشده اشتباه باشد. از مسیرهای زیر
                می‌توانید به بخش‌های اصلی سایت برگردید.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1"
                >
                  <Home size={18} />
                  صفحه اصلی
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1"
                >
                  درمان‌ها
                  <ArrowLeft size={18} />
                </Link>

                <Link
                  href="/appointment"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1"
                >
                  <CalendarDays size={18} />
                  رزرو نوبت
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1"
                >
                  <Phone size={18} />
                  تماس
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
    </main>
  )
}