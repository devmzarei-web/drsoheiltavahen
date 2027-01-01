'use client'

/* eslint-disable @next/next/no-img-element */

import { useState } from 'react'

type BeforeAfterSliderProps = {
  beforeSrc?: string
  afterSrc?: string
  beforeAlt?: string
  afterAlt?: string
  className?: string
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = 'تصویر قبل درمان',
  afterAlt = 'تصویر بعد درمان',
  className = '',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50)

  const updatePosition = (clientX: number, element: HTMLDivElement) => {
    const rect = element.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(92, Math.max(8, next)))
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()

    event.currentTarget.setPointerCapture(event.pointerId)
    updatePosition(event.clientX, event.currentTarget)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.buttons !== 1) return

    event.preventDefault()
    event.stopPropagation()

    updatePosition(event.clientX, event.currentTarget)
  }

  if (!beforeSrc || !afterSrc) return null

  return (
    <div
      data-before-after-slider="true"
      className={`before-after-slider group relative isolate w-full cursor-ew-resize overflow-hidden rounded-[2rem] bg-black/10 select-none touch-none ${className || 'aspect-[4/3]'}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onDragStart={(event) => event.preventDefault()}
      dir="ltr"
    >
      <img
        src={beforeSrc}
        alt={beforeAlt}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
        style={{
        clipPath: `inset(0 ${100 - position}% 0 0)`,
        userSelect: 'none',
        }}
      />

      <img
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
        style={{
        clipPath: `inset(0 0 0 ${position}%)`,
        userSelect: 'none',
        }}
      />

      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-1 -translate-x-1/2 bg-white shadow-[0_0_24px_rgba(0,0,0,0.35)]"
        style={{ left: `${position}%` }}
      />

      <div
        className="pointer-events-none absolute top-1/2 z-30 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/90 text-[#000000] shadow-2xl shadow-black/20 backdrop-blur"
        style={{ left: `${position}%` }}
      >
        <span className="text-lg font-black">↔</span>
      </div>

      <div className="pointer-events-none absolute right-4 top-4 z-30 rounded-full bg-black/45 px-4 py-2 text-xs font-black text-white backdrop-blur">
        بعد
      </div>

      <div className="pointer-events-none absolute left-4 top-4 z-30 rounded-full bg-black/45 px-4 py-2 text-xs font-black text-white backdrop-blur">
        قبل
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/28 to-transparent" />
    </div>
  )
}