export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--color-background)] px-6">
      <div className="relative text-center">
        <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-glow)] blur-3xl" />

        <div className="relative mx-auto mb-8 h-20 w-20">
          <div className="absolute inset-0 rounded-full border border-[var(--color-accent)]/20" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[var(--color-accent)]" />
          <div className="absolute inset-4 rounded-full bg-[var(--color-surface)] shadow-xl shadow-black/5" />
        </div>

        <p className="relative font-display text-2xl font-black text-[var(--color-text)]">
          در حال بارگذاری
        </p>

        <p className="relative mt-3 text-sm font-bold text-[var(--color-muted)]">
          لطفاً چند لحظه صبر کنید...
        </p>
      </div>
    </main>
  )
}
