import { JsonLd } from './JsonLd'
import type { SiteSettings } from '@/types/cms'

type DoctorJsonLdProps = {
  siteSettings?: SiteSettings
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://drsoheiltavahen.ir'

export function DoctorJsonLd({ siteSettings }: DoctorJsonLdProps) {
  const contact = siteSettings?.contact || {}
  const name = siteSettings?.brand?.clinicName || 'دکتر سهیل تواهن'

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': ['Person', 'Dentist'],
        '@id': `${siteUrl}/#doctor`,
        name,
        alternateName: 'Dr.Soheil Tavahen',
        url: siteUrl,
        jobTitle: 'دندانپزشک زیبایی و بازسازی لبخند',
        telephone: contact.phone,
        email: contact.email,
        address: contact.address
          ? {
              '@type': 'PostalAddress',
              streetAddress: contact.address,
              addressLocality: 'آبادان',
              addressCountry: 'IR',
            }
          : undefined,
        sameAs: [],
        knowsAbout: [
          'کامپوزیت دندان',
          'لمینت دندان',
          'بلیچینگ دندان',
          'ایمپلنت دندان',
          'ارتودنسی شفاف',
          'جراحی لثه',
          'بازسازی کامل دهان',
          'درمان ریشه',
          'دندانپزشکی اطفال',
        ],
      }}
    />
  )
}
