type RateLimitEntry = {
  timestamps: number[]
}

export type RateLimitOptions = {
  key: string
  limit?: number
  windowMs?: number
}

export type RateLimitResult = {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
}

const DEFAULT_LIMIT = 5
const DEFAULT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_STORE_SIZE = 2000

const store = new Map<string, RateLimitEntry>()

const pruneExpired = (now: number, windowMs: number) => {
  if (store.size < MAX_STORE_SIZE) return

  for (const [entryKey, entry] of store.entries()) {
    const valid = entry.timestamps.filter((ts) => now - ts < windowMs)
    if (valid.length === 0) {
      store.delete(entryKey)
    } else {
      entry.timestamps = valid
    }
  }
}

export const getClientIp = (request: Request): string => {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const firstIp = forwarded.split(',')[0]?.trim()
    if (firstIp) return firstIp
  }

  const realIp = request.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp

  return 'unknown'
}

export const checkRateLimit = ({
  key,
  limit = DEFAULT_LIMIT,
  windowMs = DEFAULT_WINDOW_MS,
}: RateLimitOptions): RateLimitResult => {
  const now = Date.now()
  pruneExpired(now, windowMs)

  const existing = store.get(key)
  const validTimestamps = existing
    ? existing.timestamps.filter((ts) => now - ts < windowMs)
    : []

  if (validTimestamps.length >= limit) {
    const oldest = validTimestamps[0] ?? now
    const retryAfterMs = Math.max(1000, windowMs - (now - oldest))
    store.set(key, { timestamps: validTimestamps })

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    }
  }

  validTimestamps.push(now)
  store.set(key, { timestamps: validTimestamps })

  return {
    allowed: true,
    remaining: Math.max(0, limit - validTimestamps.length),
    retryAfterSeconds: 0,
  }
}

export const RATE_LIMIT_ERROR_MESSAGE =
  'تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً چند دقیقه دیگر دوباره تلاش کنید.'
