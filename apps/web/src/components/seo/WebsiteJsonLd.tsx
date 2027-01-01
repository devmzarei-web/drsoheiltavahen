import { JsonLd } from './JsonLd'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://drsoheiltavahen.ir'

export function WebsiteJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'دکتر سهیل تواهن',
        inLanguage: 'fa-IR',
        publisher: {
          '@id': `${siteUrl}/#doctor`,
        },
      }}
    />
  )
}
