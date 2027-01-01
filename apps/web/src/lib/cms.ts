import type { Media } from '@/types/cms'

const normalizeBaseUrl = (url: string) => url.replace(/\/$/, '')

export const getCMSURL = () => {
  const cmsUrl = process.env.NEXT_PUBLIC_CMS_URL

  if (!cmsUrl) {
    return 'http://localhost:3011'
  }

  return normalizeBaseUrl(cmsUrl)
}

type FetchOptions = {
  revalidate?: number
  cache?: RequestCache
}

export async function cmsFetch<T>(path: string, options: FetchOptions = {}) {
  const baseURL = getCMSURL()
  const url = path.startsWith('http') ? path : `${baseURL}${path}`

  const response = await fetch(url, {
    cache: options.cache,
    next: options.cache === 'no-store' ? undefined : { revalidate: options.revalidate ?? 60 },
  })

  if (!response.ok) {
    throw new Error(`CMS request failed: ${response.status} ${url}`)
  }

  return response.json() as Promise<T>
}

export async function getGlobal<T>(slug: string, options?: FetchOptions) {
  return cmsFetch<T>(`/api/globals/${slug}`, options)
}

export async function getCollection<T>(slug: string, query = '', options?: FetchOptions) {
  const queryString = query ? `?${query}` : ''

  return cmsFetch<T>(`/api/${slug}${queryString}`, options)
}

export const getMediaUrl = (media?: Media | string | null) => {
  if (!media || typeof media === 'string') return ''

  if (media.url?.startsWith('http')) {
    return media.url
  }

  if (media.url) {
    return `${getCMSURL()}${media.url}`
  }

  if (media.filename) {
    return `${getCMSURL()}/api/media/file/${media.filename}`
  }

  return ''
}