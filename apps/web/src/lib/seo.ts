import type { Metadata } from 'next'
import { getMediaUrl } from '@/lib/cms'
import type { Media } from '@/types/cms'

type BuildMetadataInput = {
  title?: string
  description?: string
  image?: Media | string | null
  path?: string
  type?: 'website' | 'article'
  noIndex?: boolean
}

const defaultTitle = 'کلینیک دندانپزشکی دکتر تواهن در آبادان'
const defaultDescription =
  'وب‌سایت شخصی دکتر سهیل تواهن؛ معرفی درمان‌های تخصصی، درمان‌های زیبایی، درمان‌های عمومی، بازسازی کامل دهان و رزرو نوبت آنلاین.'

export const getSiteUrl = () => {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3010'
  return siteUrl.replace(/\/$/, '')
}

export const absoluteUrl = (path = '/') => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${getSiteUrl()}${cleanPath}`
}

const cleanText = (value?: string, fallback = '') => {
  const text = value?.trim()
  return text || fallback
}

const getSeoImageUrl = (image?: Media | string | null) => {
  if (!image) return undefined

  if (typeof image === 'string') {
    return image.startsWith('http') ? image : absoluteUrl(image)
  }

  const mediaUrl = getMediaUrl(image)

  if (!mediaUrl) return undefined

  return mediaUrl.startsWith('http') ? mediaUrl : absoluteUrl(mediaUrl)
}

export const buildMetadata = ({
  title,
  description,
  image,
  path = '/',
  type = 'website',
  noIndex = false,
}: BuildMetadataInput = {}): Metadata => {
  const finalTitle = cleanText(title, defaultTitle)
  const finalDescription = cleanText(description, defaultDescription)
  const canonical = absoluteUrl(path)
  const imageUrl = getSeoImageUrl(image)

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: finalTitle,
      template: '%s | کلینیک دندانپزشکی دکتر تواهن',
    },
    description: finalDescription,
    alternates: {
      canonical,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type,
      locale: 'fa_IR',
      siteName: 'کلینیک دندانپزشکی دکتر تواهن',
      title: finalTitle,
      description: finalDescription,
      url: canonical,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: finalTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title: finalTitle,
      description: finalDescription,
      images: imageUrl ? [imageUrl] : undefined,
    },
  }
}