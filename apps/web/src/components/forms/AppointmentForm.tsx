'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  ClipboardCheck,
  Loader2,
  MessageCircle,
  Send,
  Stethoscope,
} from 'lucide-react'
import { getRelationId } from '@/lib/relations'
import type { AppointmentPageSettings, AppointmentSlot, Service } from '@/types/cms'

type AppointmentFormProps = {
  services: Service[]
  slots: AppointmentSlot[]
  settings?: AppointmentPageSettings
}

type RequestType = 'appointment' | 'treatment-consultation' | 'full-mouth-review'

type SubmitState = {
  status: 'idle' | 'loading' | 'success' | 'error'
  message: string
}

type ExtendedAppointmentFormText = NonNullable<AppointmentPageSettings['form']> & {
  requestTypeLabel?: string
  appointmentTypeLabel?: string
  consultationTypeLabel?: string
  fullMouthTypeLabel?: string
  requestTypeHelp?: string
}

const requestTypeIcons = {
  appointment: CalendarDays,
  'treatment-consultation': MessageCircle,
  'full-mouth-review': Stethoscope,
}

const requestTypeFallbacks: Record<RequestType, { label: string; description: string }> = {
  appointment: {
    label: 'رزرو نوبت',
    description: 'درمان و زمان مراجعه را انتخاب کنید تا برای تایید با شما تماس گرفته شود.',
  },
  'treatment-consultation': {
    label: 'مشاوره درمان',
    description: 'درمان موردنظر را انتخاب کنید و شرایط خود را کوتاه توضیح دهید.',
  },
  'full-mouth-review': {
    label: 'بررسی بازسازی کامل دهان',
    description: 'برای مشکلات چندمرحله‌ای و طراحی یک مسیر درمان کامل مناسب است.',
  },
}

const formatSlotLabel = (slot: AppointmentSlot) => {
  if (slot.jalaliDisplay) return slot.jalaliDisplay

  if (!slot.dateTime) return 'زمان نامشخص'

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(slot.dateTime))
}

const getDateLabel = (slot: AppointmentSlot) => {
  if (!slot.dateTime && slot.jalaliDisplay) {
    return slot.jalaliDisplay.split(' ')[0] || 'زمان‌های آزاد'
  }

  if (!slot.dateTime) return 'زمان‌های آزاد'

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(slot.dateTime))
}

const getTimeLabel = (slot: AppointmentSlot) => {
  if (!slot.dateTime) return formatSlotLabel(slot)

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(slot.dateTime))
}

export function AppointmentForm({ services, slots, settings }: AppointmentFormProps) {
  const [requestType, setRequestType] = useState<RequestType>('appointment')
  const [service, setService] = useState('')
  const [slot, setSlot] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
    message: '',
  })

  const mobileScrollRef = useRef<HTMLDivElement | null>(null)
  const mobileDirectionRef = useRef(1)
  const mobilePauseRef = useRef(false)

  const formText = (settings?.form || {}) as ExtendedAppointmentFormText
  const guide = settings?.guide || {}
  const visual = settings?.visual || {}

  const backgroundColor = visual.backgroundColor || '#F8F5EE'
  const guideBackgroundColor = visual.guideBackgroundColor || '#DBCFB6'
  const formBackgroundColor = visual.formBackgroundColor || '#000000'
  const textColor = visual.textColor || '#000000'
  const mutedTextColor = visual.mutedTextColor || '#5E554A'
  const formTextColor = visual.formTextColor || '#F8F5EE'
  const formMutedTextColor = visual.formMutedTextColor || 'rgba(248,245,238,0.68)'
  const accentColor = visual.accentColor || '#B5A58B'
  const inputBackgroundColor = visual.inputBackgroundColor || 'rgba(248,245,238,0.08)'
  const inputBorderColor = visual.inputBorderColor || 'rgba(248,245,238,0.14)'
  const buttonBackgroundColor = visual.buttonBackgroundColor || '#F8F5EE'
  const buttonTextColor = visual.buttonTextColor || '#000000'
  const selectedSlotBackgroundColor = visual.selectedSlotBackgroundColor || '#B5A58B'
  const selectedSlotTextColor = visual.selectedSlotTextColor || '#000000'
  const successBackgroundColor = visual.successBackgroundColor || '#F8F5EE'
  const successTextColor = visual.successTextColor || '#000000'
  const successBorderColor = visual.successBorderColor || 'rgba(181,165,139,0.48)'
  const successIconColor = visual.successIconColor || '#047857'

  const filteredSlots = useMemo(() => {
    if (!service) return []

    return slots.filter((item) => {
      const slotServiceId = getRelationId(item.service)
      const capacity = item.capacity || 1
      const reservedCount = item.reservedCount || 0

      return (
        item.status === 'available' &&
        reservedCount < capacity &&
        (!slotServiceId || slotServiceId === service)
      )
    })
  }, [service, slots])

  const groupedSlots = useMemo(() => {
    return filteredSlots.reduce<Record<string, AppointmentSlot[]>>((acc, item) => {
      const dateLabel = getDateLabel(item)

      if (!acc[dateLabel]) {
        acc[dateLabel] = []
      }

      acc[dateLabel].push(item)

      return acc
    }, {})
  }, [filteredSlots])

  useEffect(() => {
    const element = mobileScrollRef.current
    if (!element) return

    const interval = window.setInterval(() => {
      if (window.innerWidth >= 768) return
      if (mobilePauseRef.current) return

      const maxScroll = element.scrollWidth - element.clientWidth
      if (maxScroll <= 20) return

      element.scrollLeft += mobileDirectionRef.current * 0.35

      if (element.scrollLeft >= maxScroll - 2) {
        mobileDirectionRef.current = -1
      }

      if (element.scrollLeft <= 2) {
        mobileDirectionRef.current = 1
      }
    }, 16)

    return () => window.clearInterval(interval)
  }, [])

  const resetSubmitState = () => {
    setSubmitState({ status: 'idle', message: '' })
  }

  const handleRequestTypeChange = (value: RequestType) => {
    setRequestType(value)
    setSlot('')
    resetSubmitState()
  }

  const handleServiceChange = (value: string) => {
    setService(value)
    setSlot('')
    resetSubmitState()
  }

  const pauseMobileHint = () => {
    mobilePauseRef.current = true

    window.setTimeout(() => {
      mobilePauseRef.current = false
    }, 1300)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmitState({
      status: 'loading',
      message: 'در حال ثبت درخواست...',
    })

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requestType,
          fullName,
          phone,
          service,
          slot: requestType === 'appointment' ? slot : '',
          message,
          website,
        }),
      })

      const data = (await response.json()) as {
        ok?: boolean
        message?: string
      }

      if (!response.ok || !data.ok) {
        setSubmitState({
          status: 'error',
          message: data.message || 'ثبت درخواست با خطا مواجه شد.',
        })
        return
      }

      setSubmitState({
        status: 'success',
        message:
          data.message ||
          formText.successMessage ||
          'درخواست شما ثبت شد. برای هماهنگی با شما تماس گرفته می‌شود.',
      })

      setFullName('')
      setPhone('')
      setMessage('')
      setService('')
      setSlot('')
      setRequestType('appointment')
    } catch {
      setSubmitState({
        status: 'error',
        message: 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.',
      })
    }
  }

  const requestTypes: RequestType[] = ['appointment', 'treatment-consultation', 'full-mouth-review']

  return (
    <div
      className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
      dir="rtl"
      style={{ color: textColor }}
    >
      <aside
        className="rounded-[2.5rem] p-7 shadow-[0_22px_80px_rgba(0,0,0,0.08)] md:p-10"
        style={{ backgroundColor: guideBackgroundColor }}
      >
        <p className="mb-3 text-sm font-black" style={{ color: accentColor }}>
          {guide.eyebrow || 'درخواست نوبت و مشاوره'}
        </p>

        <h1 className="font-display text-3xl font-black leading-[1.35] md:text-5xl">
          {guide.title || 'مسیر مناسب درمان خود را انتخاب کنید'}
        </h1>

        <p className="mt-5 leading-9" style={{ color: mutedTextColor }}>
          {guide.description ||
            'فرم زیر برای رزرو نوبت، مشاوره درمان و بررسی بازسازی کامل دهان استفاده می‌شود. ثبت درخواست به معنی تایید نهایی نیست؛ برای هماهنگی با شما تماس گرفته می‌شود.'}
        </p>

        <div className="mt-8 grid gap-4">
          {(guide.steps && guide.steps.length > 0
            ? guide.steps
            : [
                {
                  title: 'انتخاب نوع درخواست',
                  description:
                    'مشخص کنید برای رزرو نوبت، مشاوره درمان یا بررسی بازسازی کامل دهان اقدام می‌کنید.',
                },
                {
                  title: 'انتخاب درمان موردنظر',
                  description:
                    'درمان مرتبط را انتخاب کنید و اگر نیاز بود، توضیح کوتاهی درباره شرایط خود بنویسید.',
                },
                {
                  title: 'هماهنگی توسط مطب',
                  description:
                    'بعد از ثبت، درخواست بررسی می‌شود و برای هماهنگی زمان یا مشاوره با شما تماس می‌گیرند.',
                },
              ]
          ).map((step, index) => (
            <div
              key={step.id || step.title || index}
              className="rounded-[1.7rem] p-5"
              style={{ backgroundColor }}
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="grid h-9 w-9 place-items-center rounded-full text-sm font-black"
                  style={{ backgroundColor: `${accentColor}33`, color: textColor }}
                >
                  {index + 1}
                </span>

                <p className="font-display text-xl font-black">{step.title}</p>
              </div>

              {step.description ? (
                <p className="leading-8" style={{ color: mutedTextColor }}>
                  {step.description}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </aside>

      <form
        onSubmit={handleSubmit}
        className="rounded-[2.5rem] p-7 shadow-2xl shadow-black/10 md:p-10"
        style={{
          backgroundColor: formBackgroundColor,
          color: formTextColor,
        }}
      >
        <input
          type="text"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div className="mb-8">
          <p className="mb-3 text-sm font-black" style={{ color: formMutedTextColor }}>
            فرم درخواست
          </p>
          <h2 className="font-display text-3xl font-black leading-[1.3]">
            اطلاعات مراجعه را وارد کنید
          </h2>
        </div>

        <div className="grid gap-5">
          <div className="grid gap-3">
            <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
              {formText.requestTypeLabel || 'نوع درخواست'}
            </span>

            <div
              ref={mobileScrollRef}
              onTouchStart={pauseMobileHint}
              className="smooth-horizontal-scroll flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
              dir="ltr"
            >
              {requestTypes.map((type) => {
                const active = requestType === type
                const Icon = requestTypeIcons[type]
                const label =
                  type === 'appointment'
                    ? formText.appointmentTypeLabel || requestTypeFallbacks[type].label
                    : type === 'treatment-consultation'
                      ? formText.consultationTypeLabel || requestTypeFallbacks[type].label
                      : formText.fullMouthTypeLabel || requestTypeFallbacks[type].label

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleRequestTypeChange(type)}
                    className="min-w-[78%] rounded-2xl border p-4 text-right transition hover:-translate-y-0.5 sm:min-w-[52%] md:min-w-0"
                    dir="rtl"
                    style={{
                      backgroundColor: active ? selectedSlotBackgroundColor : inputBackgroundColor,
                      borderColor: active ? accentColor : inputBorderColor,
                      color: active ? selectedSlotTextColor : formTextColor,
                    }}
                  >
                    <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                      <Icon size={19} />
                    </span>

                    <span className="block font-display text-base font-black">{label}</span>
                    <span
                      className="mt-2 block text-xs font-bold leading-6"
                      style={{
                        color: active ? selectedSlotTextColor : formMutedTextColor,
                      }}
                    >
                      {requestTypeFallbacks[type].description}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <label className="grid gap-2">
            <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
              {formText.fullNameLabel || 'نام و نام خانوادگی'}
            </span>
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              className="rounded-2xl border px-5 py-4 outline-none transition placeholder:text-white/35 focus:-translate-y-0.5"
              style={{
                backgroundColor: inputBackgroundColor,
                borderColor: inputBorderColor,
                color: formTextColor,
              }}
              placeholder={formText.fullNamePlaceholder || 'مثلاً محمد احمدی'}
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
              {formText.phoneLabel || 'شماره موبایل'}
            </span>
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
              inputMode="tel"
              className="rounded-2xl border px-5 py-4 text-left outline-none transition placeholder:text-white/35 focus:-translate-y-0.5"
              style={{
                backgroundColor: inputBackgroundColor,
                borderColor: inputBorderColor,
                color: formTextColor,
              }}
              placeholder={formText.phonePlaceholder || '09123456789'}
              dir="ltr"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
              {formText.serviceLabel || 'درمان موردنظر'}
            </span>
            <select
              value={service}
              onChange={(event) => handleServiceChange(event.target.value)}
              required
              className="rounded-2xl border px-5 py-4 outline-none transition focus:-translate-y-0.5"
              style={{
                backgroundColor: inputBackgroundColor,
                borderColor: inputBorderColor,
                color: formTextColor,
              }}
            >
              <option value="" style={{ color: '#000000' }}>
                {formText.servicePlaceholder || 'انتخاب کنید'}
              </option>
              {services.map((item) => (
                <option key={item.id} value={item.id} style={{ color: '#000000' }}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>

          {requestType === 'appointment' ? (
            <div className="grid gap-3">
              <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
                {formText.slotLabel || 'زمان‌های آزاد'}
              </span>

              {!service ? (
                <div
                  className="rounded-2xl border p-5 leading-8"
                  style={{
                    backgroundColor: inputBackgroundColor,
                    borderColor: inputBorderColor,
                    color: formMutedTextColor,
                  }}
                >
                  {formText.noServiceMessage || 'ابتدا درمان موردنظر را انتخاب کنید.'}
                </div>
              ) : filteredSlots.length === 0 ? (
                <div
                  className="rounded-2xl border p-5 leading-8"
                  style={{
                    backgroundColor: inputBackgroundColor,
                    borderColor: inputBorderColor,
                    color: formMutedTextColor,
                  }}
                >
                  {formText.noSlotsMessage ||
                    'فعلاً زمان آزادی برای این درمان ثبت نشده است. می‌توانید نوع درخواست را روی مشاوره درمان بگذارید تا برای هماهنگی با شما تماس گرفته شود.'}
                </div>
              ) : (
                <div
                  className="grid max-h-[390px] gap-5 overflow-y-auto rounded-2xl border p-4"
                  style={{
                    backgroundColor: inputBackgroundColor,
                    borderColor: inputBorderColor,
                  }}
                >
                  {Object.entries(groupedSlots).map(([dateLabel, items]) => (
                    <div key={dateLabel}>
                      <p
                        className="mb-3 flex items-center gap-2 text-sm font-black"
                        style={{ color: formMutedTextColor }}
                      >
                        <CalendarDays size={16} />
                        {dateLabel}
                      </p>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {items.map((item) => {
                          const active = slot === item.id

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSlot(item.id)}
                              className="rounded-2xl border px-4 py-3 text-right text-sm font-black transition hover:-translate-y-0.5"
                              style={{
                                borderColor: active ? accentColor : inputBorderColor,
                                backgroundColor: active
                                  ? selectedSlotBackgroundColor
                                  : 'rgba(255,255,255,0.08)',
                                color: active ? selectedSlotTextColor : formTextColor,
                              }}
                            >
                              <span className="flex items-center gap-2">
                                <Clock3 size={15} />
                                {getTimeLabel(item)}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div
              className="rounded-2xl border p-5 leading-8"
              style={{
                backgroundColor: inputBackgroundColor,
                borderColor: inputBorderColor,
                color: formMutedTextColor,
              }}
            >
              <span className="inline-flex items-start gap-2">
                <ClipboardCheck className="mt-1 shrink-0" size={18} />
                برای این نوع درخواست نیازی به انتخاب زمان نیست. بعد از ثبت، برای بررسی و هماهنگی با شما تماس گرفته می‌شود.
              </span>
            </div>
          )}

          <label className="grid gap-2">
            <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
              {formText.messageLabel || 'توضیحات'}
            </span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={4}
              className="resize-none rounded-2xl border px-5 py-4 outline-none transition placeholder:text-white/35 focus:-translate-y-0.5"
              style={{
                backgroundColor: inputBackgroundColor,
                borderColor: inputBorderColor,
                color: formTextColor,
              }}
              placeholder={
                formText.messagePlaceholder ||
                'اگر توضیح خاصی درباره شرایط مراجعه، درد، درمان قبلی یا هدف درمان دارید بنویسید...'
              }
            />
          </label>

          {submitState.message ? (
            <div
              className="rounded-2xl border p-4 leading-8 shadow-lg shadow-black/5"
              style={{
                backgroundColor:
                  submitState.status === 'success'
                    ? successBackgroundColor
                    : submitState.status === 'error'
                      ? 'rgba(239,68,68,0.14)'
                      : 'rgba(255,255,255,0.1)',
                borderColor:
                  submitState.status === 'success'
                    ? successBorderColor
                    : submitState.status === 'error'
                      ? 'rgba(239,68,68,0.28)'
                      : inputBorderColor,
                color:
                  submitState.status === 'success'
                    ? successTextColor
                    : submitState.status === 'error'
                      ? '#fecaca'
                      : formTextColor,
              }}
            >
              {submitState.status === 'success' ? (
                <span className="inline-flex items-start gap-2">
                  <CheckCircle2
                    className="mt-1 shrink-0"
                    size={18}
                    style={{ color: successIconColor }}
                  />
                  <span>{submitState.message}</span>
                </span>
              ) : (
                submitState.message
              )}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitState.status === 'loading'}
            className="luxury-button mt-2 inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-black shadow-xl shadow-black/15 transition disabled:cursor-not-allowed disabled:opacity-60"
            style={{
              backgroundColor: buttonBackgroundColor,
              color: buttonTextColor,
            }}
          >
            {submitState.status === 'loading' ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Send size={18} />
            )}
            {formText.submitButtonLabel || 'ثبت درخواست'}
          </button>
        </div>
      </form>
    </div>
  )
}
