import { univers } from "../data/content"

const units = [
  ...univers.map((item) => ({ label: item.titre, meta: false })),
  { label: "23 janvier 2027 · Casablanca", meta: true },
]

function Sparkle() {
  return (
    <svg
      viewBox="0 0 10 10"
      className="h-2 w-2 shrink-0 text-or sm:h-2.5 sm:w-2.5"
      aria-hidden="true"
    >
      <path
        d="M5 0 6.1 3.9 10 5 6.1 6.1 5 10 3.9 6.1 0 5 3.9 3.9Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Group({ clone = false }: { clone?: boolean }) {
  return (
    <div className="ticker-group" data-clone={clone || undefined}>
      {units.map((unit) => (
        <span
          key={unit.label}
          className="flex shrink-0 items-center gap-5 pr-5 sm:gap-8 sm:pr-8"
        >
          {unit.meta ? (
            <span className="font-brand text-[10px] uppercase tracking-[0.28em] text-ivoire/70 sm:text-[11px]">
              {unit.label}
            </span>
          ) : (
            <span className="font-quote text-[30px] italic leading-none text-ivoire sm:text-[38px] lg:text-[42px]">
              {unit.label}
            </span>
          )}
          <Sparkle />
        </span>
      ))}
    </div>
  )
}

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="ticker grain relative isolate overflow-hidden border-y border-or/25 bg-foret text-ivoire"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(0,108,72,0.55),transparent_62%)]" />
      <div className="ticker-mask relative overflow-hidden py-4 sm:py-5">
        <div className="ticker-track flex w-max items-center">
          <Group />
          <Group clone />
        </div>
      </div>
    </div>
  )
}
