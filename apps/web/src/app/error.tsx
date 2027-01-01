'use client'

import Link from 'next/link'
import { AlertTriangle, Home, RefreshCcw } from 'lucide-react'
import { useEffect } from 'react'

type ErrorPageProps = {
  error: Error & {
    digest?: string
  }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('App error:', error)
  }, [error])

  return (
    <main className="grid min-h-screen place-items-center bg-[#000000] px-6 py-20 text-white">
      <section className="relative w-full max-w-3xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/10 p-8 text-center shadow-2xl shadow-black/25 backdrop-blur md:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(216,180,124,0.22),transparent_32%)]" />

        <div className="relative z-10">
          <div className="mx-auto mb-8 grid h-24 w-24 place-items-center rounded-[2rem] bg-white/10 text-[#d8b47c]">
            <AlertTriangle size={46} />
          </div>

          <p className="mb-4 text-sm font-black tracking-[0.24em] text-[#d8b47c]">
            خطای موقت
          </p>

          <h1 className="font-display text-4xl font-black leading-[1.3] md:text-6xl">
            مشکلی در نمایش این صفحه پیش آمد
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-9 text-white/72">
            ممکن است ارتباط با سرور یا دریافت اطلاعات از CMS موقتاً با مشکل مواجه شده باشد.
            صفحه را دوباره تلاش کنید یا به صفحه اصلی برگردید.
          </p>

          {process.env.NODE_ENV === 'development' ? (
            <div className="mt-8 rounded-2xl bg-black/25 p-4 text-left text-xs leading-6 text-white/70" dir="ltr">
              <p className="font-bold text-white">Development error:</p>
              <p className="mt-2 break-words">{error.message}</p>
              {error.digest ? <p className="mt-2 break-words">Digest: {error.digest}</p> : null}
            </div>
          ) : null}

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-black text-[#000000] shadow-xl shadow-black/20 transition hover:-translate-y-1"
            >
              <RefreshCcw size={18} />
              تلاش دوباره
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1"
            >
              <Home size={18} />
              صفحه اصلی
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}