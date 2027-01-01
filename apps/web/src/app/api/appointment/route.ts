import { NextResponse } from 'next/server'
import { getCMSURL } from '@/lib/cms'
import { checkRateLimit, getClientIp, RATE_LIMIT_ERROR_MESSAGE } from '@/lib/rate-limit'
import { getRelationId } from '@/lib/relations'
import type { AppointmentSlot, CollectionResponse } from '@/types/cms'

type RequestType = 'appointment' | 'treatment-consultation' | 'full-mouth-review'

type AppointmentPayload = {
  requestType?: RequestType
  fullName?: string
  phone?: string
  service?: string
  slot?: string
  message?: string
  website?: string
}

const requestTypeLabels: Record<RequestType, string> = {
  appointment: 'رزرو نوبت',
  'treatment-consultation': 'مشاوره درمان',
  'full-mouth-review': 'بررسی بازسازی کامل دهان',
}

const normalizePhone = (phone: string) => {
  return phone
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/\s+/g, '')
    .trim()
}

const isValidIranMobile = (phone: string) => {
  return /^09\d{9}$/.test(phone) || /^\+989\d{9}$/.test(phone)
}

const cleanText = (value?: string) => {
  return value?.trim().replace(/\s+/g, ' ') || ''
}

const cleanRequestType = (value?: string): RequestType => {
  if (
    value === 'appointment' ||
    value === 'treatment-consultation' ||
    value === 'full-mouth-review'
  ) {
    return value
  }

  return 'appointment'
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
    console.error('CMS appointment request failed:', {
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
    const rate = checkRateLimit({ key: `appointment:${ip}` })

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

    const body = (await request.json()) as AppointmentPayload

    if (body.website) {
      return NextResponse.json(
        {
          ok: false,
          message: 'درخواست نامعتبر است.',
        },
        { status: 400 },
      )
    }

    const requestType = cleanRequestType(body.requestType)
    const fullName = cleanText(body.fullName)
    const phone = normalizePhone(cleanText(body.phone))
    const service = cleanText(body.service)
    const slot = cleanText(body.slot)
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

    if (!isValidIranMobile(phone)) {
      return NextResponse.json(
        {
          ok: false,
          message: 'شماره موبایل معتبر نیست. نمونه صحیح: 09123456789',
        },
        { status: 400 },
      )
    }

    if (!service) {
      return NextResponse.json(
        {
          ok: false,
          message: 'درمان موردنظر را انتخاب کنید.',
        },
        { status: 400 },
      )
    }

    if (requestType === 'appointment' && !slot) {
      return NextResponse.json(
        {
          ok: false,
          message: 'برای رزرو نوبت، زمان مراجعه را انتخاب کنید.',
        },
        { status: 400 },
      )
    }

    if (slot) {
      const slotResponse = await cmsJSONFetch<CollectionResponse<AppointmentSlot>>(
        `/api/appointment-slots?where[id][equals]=${encodeURIComponent(
          slot,
        )}&where[status][equals]=available&limit=1&depth=1`,
      )

      const selectedSlot = slotResponse.docs[0]

      if (!selectedSlot) {
        return NextResponse.json(
          {
            ok: false,
            message: 'این زمان دیگر قابل انتخاب نیست. لطفاً زمان دیگری انتخاب کنید.',
          },
          { status: 409 },
        )
      }

      const slotServiceId = getRelationId(selectedSlot.service)

      if (slotServiceId && slotServiceId !== service) {
        return NextResponse.json(
          {
            ok: false,
            message: 'زمان انتخاب‌شده با درمان انتخاب‌شده هماهنگ نیست.',
          },
          { status: 400 },
        )
      }

      const capacity = selectedSlot.capacity || 1
      const reservedCount = selectedSlot.reservedCount || 0

      if (reservedCount >= capacity) {
        return NextResponse.json(
          {
            ok: false,
            message: 'ظرفیت این زمان تکمیل شده است.',
          },
          { status: 409 },
        )
      }
    }

    const created = await cmsJSONFetch('/api/appointment-requests', {
      method: 'POST',
      body: JSON.stringify({
        requestType,
        fullName,
        phone,
        service,
        slot: slot || undefined,
        message,
        status: 'pending',
      }),
    })

    return NextResponse.json({
      ok: true,
      message:
        requestType === 'appointment'
          ? 'درخواست نوبت شما ثبت شد. پس از بررسی، برای هماهنگی با شما تماس گرفته می‌شود.'
          : `درخواست ${requestTypeLabels[requestType]} شما ثبت شد. برای بررسی و هماهنگی با شما تماس گرفته می‌شود.`,
      data: created,
    })
  } catch (error) {
    console.error('Appointment API error:', error)

    return NextResponse.json(
      {
        ok: false,
        message:
          process.env.NODE_ENV === 'development' && error instanceof Error
            ? `خطای ثبت درخواست: ${error.message}`
            : 'ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید.',
      },
      { status: 500 },
    )
  }
}
