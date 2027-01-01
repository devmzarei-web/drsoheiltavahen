import { JsonLd } from './JsonLd'
import type { Service } from '@/types/cms'

type TreatmentFAQJsonLdProps = {
  service: Service
}

export function TreatmentFAQJsonLd({ service }: TreatmentFAQJsonLdProps) {
  const faq = service.faq?.filter((item) => item.question && item.answer) || []

  if (faq.length === 0) return null

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }}
    />
  )
}
