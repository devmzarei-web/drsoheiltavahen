import { JsonLd } from '@/components/seo/JsonLd'
import type { FAQ } from '@/types/cms'

type FAQPageJsonLdProps = {
  faqs: FAQ[]
}

export function FAQPageJsonLd({ faqs }: FAQPageJsonLdProps) {
  const validFaqs = faqs.filter((faq) => faq.question && faq.answer)

  if (validFaqs.length === 0) return null

  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: validFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return <JsonLd data={data} />
}