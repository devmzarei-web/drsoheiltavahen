import type { MetadataRoute } from 'next'
import { getCollection } from '@/lib/cms'
import type { Article, CollectionResponse, Service } from '@/types/cms'

export const revalidate = 3600

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://drsoheiltavahen.ir').replace(/\/$/, '')

const absoluteUrl = (path: string) => {
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: absoluteUrl('/about-doctor'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/services'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/aesthetic-treatments'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/gallery'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/articles'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/contact'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: absoluteUrl('/faqs'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
  ]

  try {
    const [services, articles] = await Promise.all([
      getCollection<CollectionResponse<Service>>(
        'services',
        'where[status][equals]=published&sort=order&limit=100',
      ),
      getCollection<CollectionResponse<Article>>(
        'articles',
        'sort=-updatedAt&limit=100',
      ).catch(() => ({ docs: [] })),
    ])

    const serviceRoutes: MetadataRoute.Sitemap = services.docs
      .filter((service) => service.slug && !service.slug.startsWith('inline-'))
      .map((service) => ({
        url: absoluteUrl(`/services/${service.slug}`),
        lastModified: service.updatedAt ? new Date(service.updatedAt) : now,
        changeFrequency: 'monthly',
        priority:
          service.serviceGroup === 'full-mouth-reconstruction' ||
          service.slug === 'full-mouth-reconstruction'
            ? 0.9
            : service.isAesthetic
              ? 0.85
              : 0.8,
      }))

    const articleRoutes: MetadataRoute.Sitemap = articles.docs
      .filter((article) => article.slug)
      .map((article) => ({
        url: absoluteUrl(`/articles/${article.slug}`),
        lastModified: article.updatedAt ? new Date(article.updatedAt) : now,
        changeFrequency: 'monthly',
        priority: 0.75,
      }))

    return [...staticRoutes, ...serviceRoutes, ...articleRoutes]
  } catch {
    return staticRoutes
  }
}
