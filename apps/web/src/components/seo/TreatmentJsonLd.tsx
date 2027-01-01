import { JsonLd } from './JsonLd'
import type { Service } from '@/types/cms'

type TreatmentJsonLdProps = {
  service: Service
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://drsoheiltavahen.ir'

export function TreatmentJsonLd({ service }: TreatmentJsonLdProps) {
  const url = `${siteUrl}/services/${service.slug}`

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'MedicalProcedure',
        '@id': `${url}#procedure`,
        name: service.title,
        description: service.seo?.description || service.shortDescription || service.intro?.description,
        url,
        provider: {
          '@id': `${siteUrl}/#doctor`,
        },
        medicalSpecialty: 'Dentistry',
        bodyLocation: 'Mouth',
        mainEntityOfPage: url,
      }}
    />
  )
}
