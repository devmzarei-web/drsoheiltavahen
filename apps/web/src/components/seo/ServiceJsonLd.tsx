import { JsonLd } from '@/components/seo/JsonLd'
import { getMediaUrl } from '@/lib/cms'
import { absoluteUrl } from '@/lib/seo'
import type { Service, SiteSettings } from '@/types/cms'

type ServiceJsonLdProps = {
  service: Service
  siteSettings?: SiteSettings
}

export function ServiceJsonLd({ service, siteSettings }: ServiceJsonLdProps) {
  const clinicName = siteSettings?.brand?.clinicName || 'دکتر سهیل تواهن'
  const imageUrl = getMediaUrl(service.seo?.image || service.heroImage || service.intro?.image)

  const data = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': absoluteUrl(`/services/${service.slug || ''}#medical-procedure`),
    name: service.title,
    description: service.seo?.description || service.shortDescription,
    image: imageUrl || undefined,
    url: absoluteUrl(`/services/${service.slug || ''}`),
    procedureType: 'Dental procedure',
    bodyLocation: 'Mouth',
    provider: {
      '@type': 'Dentist',
      '@id': `${absoluteUrl('/')}#dentist`,
      name: clinicName,
      url: absoluteUrl('/'),
      telephone: siteSettings?.contact?.phone || undefined,
      address: siteSettings?.contact?.address
        ? {
            '@type': 'PostalAddress',
            streetAddress: siteSettings.contact.address,
            addressCountry: 'IR',
          }
        : undefined,
    },
  }

  return <JsonLd data={data} />
}