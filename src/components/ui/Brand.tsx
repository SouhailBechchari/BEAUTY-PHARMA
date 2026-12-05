import type { CSSProperties } from "react"

type BrandLockupProps = {
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  align?: "left" | "center"
}

const sizes = {
  sm: "text-[11px] tracking-[0.2em] leading-[1.18]",
  md: "text-[16px] tracking-[0.18em] leading-[1.12]",
  lg: "text-[22px] tracking-[0.16em] leading-[1.08]",
  xl: "text-[clamp(28px,4vw,44px)] tracking-[0.14em] leading-[1.05]",
}

export function BrandLockup({
  className = "",
  size = "md",
  align = "left",
}: BrandLockupProps) {
  return (
    <span
      className={`font-brand ${sizes[size]} ${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      <span className="block whitespace-nowrap">BEAUTY PHARMA</span>
      <span className="block whitespace-nowrap">
        NUTRI EXPO <span className="text-or">2027</span>
      </span>
    </span>
  )
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative inline-grid place-items-center ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inset-0 rounded-full border border-or/40" />
      <span className="absolute inset-[7%] rounded-full border border-or/20" />
      <img
        src="/images/medaillon-bpne.png"
        alt=""
        className="h-full w-full rounded-full object-cover"
      />
    </span>
  )
}

export function GoldLine({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" className={`block h-px bg-or ${className}`} style={style} />
}
