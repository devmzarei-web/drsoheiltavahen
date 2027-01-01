'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import type { ContactPageSettings } from '@/types/cms'

type ContactFormProps = {
  settings?: ContactPageSettings
}

type SubmitState = {
  status: 'idle' | 'loading' | 'success' | 'error'
  message: string
}

export function ContactForm({ settings }: ContactFormProps) {
  const formText = settings?.form || {}
  const visual = settings?.visual || {}

  const formBackgroundColor = visual.formBackgroundColor || '#000000'
  const formTextColor = visual.formTextColor || '#F8F5EE'
  const formMutedTextColor = visual.formMutedTextColor || '#DBCFB6'
  const accentColor = visual.accentColor || '#B5A58B'
  const inputBackgroundColor = visual.inputBackgroundColor || '#FFFFFF14'
  const inputBorderColor = visual.inputBorderColor || '#FFFFFF1A'
  const buttonBackgroundColor = visual.buttonBackgroundColor || '#F8F5EE'
  const buttonTextColor = visual.buttonTextColor || '#000000'

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
    message: '',
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmitState({
      status: 'loading',
      message: 'در حال ارسال پیام...',
    })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName,
          phone,
          email,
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
          message: data.message || 'ثبت پیام با خطا مواجه شد.',
        })
        return
      }

      setSubmitState({
        status: 'success',
        message:
          data.message ||
          formText.successMessage ||
          'پیام شما ثبت شد. پس از بررسی، کلینیک با شما تماس می‌گیرد.',
      })

      setFullName('')
      setPhone('')
      setEmail('')
      setMessage('')
      setWebsite('')
    } catch {
      setSubmitState({
        status: 'error',
        message: 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.',
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2.5rem] p-7 shadow-2xl shadow-black/10 md:p-10"
      style={{
        backgroundColor: formBackgroundColor,
        color: formTextColor,
      }}
      dir="rtl"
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
        <p className="mb-3 text-sm font-black" style={{ color: accentColor }}>
          {formText.eyebrow || 'درخواست مشاوره'}
        </p>

        <h2 className="font-display text-3xl font-black leading-[1.3]">
          {formText.title || 'پیام خود را برای کلینیک ارسال کنید'}
        </h2>

        <p className="mt-4 leading-8" style={{ color: formMutedTextColor }}>
          {formText.description ||
            'در متن پیام بنویسید برای چه موضوعی نیاز به راهنمایی دارید. پس از بررسی، برای هماهنگی با شما تماس گرفته می‌شود.'}
        </p>
      </div>

      <div className="grid gap-5">
        <label className="grid gap-2">
          <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
            {formText.fullNameLabel || 'نام و نام خانوادگی'}
          </span>
          <input
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
            className="rounded-2xl border px-5 py-4 outline-none transition placeholder:text-white/35"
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
            {formText.phoneLabel || 'شماره تماس'}
          </span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            inputMode="tel"
            className="rounded-2xl border px-5 py-4 text-left outline-none transition placeholder:text-white/35"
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
            {formText.emailLabel || 'ایمیل - اختیاری'}
          </span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            inputMode="email"
            className="rounded-2xl border px-5 py-4 text-left outline-none transition placeholder:text-white/35"
            style={{
              backgroundColor: inputBackgroundColor,
              borderColor: inputBorderColor,
              color: formTextColor,
            }}
            placeholder={formText.emailPlaceholder || 'example@email.com'}
            dir="ltr"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-black" style={{ color: formMutedTextColor }}>
            {formText.messageLabel || 'متن درخواست'}
          </span>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            rows={6}
            className="resize-none rounded-2xl border px-5 py-4 outline-none transition placeholder:text-white/35"
            style={{
              backgroundColor: inputBackgroundColor,
              borderColor: inputBorderColor,
              color: formTextColor,
            }}
            placeholder={
              formText.messagePlaceholder ||
              'لطفاً توضیح دهید برای چه موضوعی نیاز به تماس یا مشاوره دارید...'
            }
          />
        </label>

        {submitState.message ? (
          <div
            className="rounded-2xl p-4 leading-8"
            style={{
              backgroundColor:
                submitState.status === 'success'
                  ? 'rgba(34,197,94,0.14)'
                  : submitState.status === 'error'
                    ? 'rgba(239,68,68,0.14)'
                    : 'rgba(255,255,255,0.1)',
              color: submitState.status === 'success' ? '#bbf7d0' : formTextColor,
            }}
          >
            {submitState.status === 'success' ? (
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={18} />
                {submitState.message}
              </span>
            ) : (
              submitState.message
            )}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitState.status === 'loading'}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-black shadow-xl shadow-black/15 transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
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
          {formText.submitButtonLabel || 'ارسال پیام'}
        </button>
      </div>
    </form>
  )
}