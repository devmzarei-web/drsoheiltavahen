import { NextResponse } from 'next/server'
import { getCMSURL } from '@/lib/cms'
import { checkRateLimit, getClientIp, RATE_LIMIT_ERROR_MESSAGE } from '@/lib/rate-limit'

type ContactPayload = {
  fullName?: string
  phone?: string
  email?: string
  message?: string
  website?: string
}

const normalizePhone = (phone: string) => {
  return phone
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/\s+/g, '')
    .trim()
}

const cleanText = (value?: string) => {
  return value?.trim().replace(/\s+/g, ' ') || ''
}

const isValidIranPhone = (phone: string) => {
  return /^09\d{9}$/.test(phone) || /^\+989\d{9}$/.test(phone) || /^0\d{2,3}\d{7,8}$/.test(phone)
}

const isValidEmail = (email: string) => {
  if (!email) return true
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const cmsJSONFetch = async <T>(path: string, init?: RequestInit) => {
  const url = `${getCMSURL()}${path}`

  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    cache: 'no-store',
  })

  const text = await response.text()
  let data: unknown = null

  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = text
  }

  if (!response.ok) {
    console.error('CMS contact request failed:', {
      status: response.status,
      url,
      data,
    })

    throw new Error(
      typeof data === 'object' && data && 'message' in data
        ? String((data as { message?: string }).message)
        : `CMS request failed: ${response.status}`,
    )
  }

  return data as T
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    const rate = checkRateLimit({ key: `contact:${ip}` })

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message: RATE_LIMIT_ERROR_MESSAGE,
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rate.retryAfterSeconds),
          },
        },
      )
    }

    const body = (await request.json()) as ContactPayload

    if (body.website) {
      return NextResponse.json(
        {
          ok: false,
          message: 'درخواست نامعتبر است.',
        },
        { status: 400 },
      )
    }

    const fullName = cleanText(body.fullName)
    const phone = normalizePhone(cleanText(body.phone))
    const email = cleanText(body.email)
    const message = body.message?.trim() || ''

    if (fullName.length < 3) {
      return NextResponse.json(
        {
          ok: false,
          message: 'نام و نام خانوادگی را کامل وارد کنید.',
        },
        { status: 400 },
      )
    }

    if (!isValidIranPhone(phone)) {
      return NextResponse.json(
        {
          ok: false,
          message: 'شماره تماس معتبر نیست.',
        },
        { status: 400 },
      )
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          ok: false,
          message: 'ایمیل واردشده معتبر نیست.',
        },
        { status: 400 },
      )
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          message: 'متن درخواست را کمی کامل‌تر بنویسید.',
        },
        { status: 400 },
      )
    }

    const created = await cmsJSONFetch('/api/contact-messages', {
      method: 'POST',
      body: JSON.stringify({
        fullName,
        phone,
        email: email || undefined,
        message,
        status: 'new',
      }),
    })

    return NextResponse.json({
      ok: true,
      message: 'پیام شما ثبت شد. پس از بررسی، کلینیک با شما تماس می‌گیرد.',
      data: created,
    })
  } catch (error) {
    console.error('Contact API error:', error)

    return NextResponse.json(
      {
        ok: false,
        message:
          process.env.NODE_ENV === 'development' && error instanceof Error
            ? `خطای ثبت پیام: ${error.message}`
            : 'ثبت پیام با خطا مواجه شد. لطفاً دوباره تلاش کنید.',
      },
      { status: 500 },
    )
  }
}