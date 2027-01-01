import Link from 'next/link'
import { CalendarDays } from 'lucide-react'
import { getHomeSectionStyle } from '@/lib/home-section-style'
import type { HomeToggleSection } from '@/types/cms'
import { Reveal } from './Reveal'

type HomeAppointmentCTAProps = {
  section?: HomeToggleSection
}

export function HomeAppointmentCTA({ section }: HomeAppointmentCTAProps) {
  if (section?.enabled === false) return null

  const textColor = section?.textColor || 'var(--color-text)'
  const mutedColor = section?.mutedTextColor || 'var(--color-muted)'
  const accentColor = section?.accentColor || 'var(--color-primary)'
  const cardBg = section?.cardBackgroundColor || 'var(--color-surface)'
  const buttonBg = section?.buttonBackgroundColor || 'var(--color-primary)'
  const buttonText = section?.buttonTextColor || '#ffffff'

  return (
    <section className="py-24" style={{ backgroundColor: section?.backgroundColor || undefined }}>
      <div className="container-soft">
        <Reveal>
          <div
            className="rounded-[2.5rem] border border-black/5 p-8 text-center shadow-sm md:p-12"
            style={{
              ...getHomeSectionStyle(section),
              backgroundColor: cardBg,
            }}
          >
            <p className="mb-3 text-sm font-black" style={{ color: accentColor }}>
              {section?.eyebrow || 'رزرو و مشاوره'}
            </p>

            <h2
              className="font-display mx-auto max-w-3xl text-3xl font-black leading-[1.4] md:text-5xl"
              style={{ color: textColor }}
            >
              {section?.title ||
                'زمان مناسب خود را انتخاب کنید؛ تایید نهایی با ادمین کلینیک انجام می‌شود'}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-9" style={{ color: mutedColor }}>
              {section?.description ||
                'ساعت‌های آزاد از پنل مدیریت تعریف می‌شوند و بیمار فقط زمان‌های قابل انتخاب را می‌بیند.'}
            </p>

            <Link
              href={section?.buttonUrl || '/appointment'}
              className="mt-8 inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-black shadow-lg shadow-black/10 transition hover:-translate-y-1"
              style={{ backgroundColor: buttonBg, color: buttonText }}
            >
              <CalendarDays size={18} />
              {section?.buttonLabel || 'ثبت درخواست نوبت'}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}