import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useCountdown } from "../hooks/useCountdown"

function Unit({ value, label }: { value: number; label: string }) {
  const reduce = useReducedMotion()
  const display = label === "jours" ? value : String(value).padStart(2, "0")

  return (
    <div className="min-w-[62px]">
      <div className="relative h-[30px] overflow-hidden sm:h-[34px]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={display}
            className="absolute inset-0 font-title text-[30px] font-light leading-none tabular-nums text-ivoire sm:text-[34px]"
            initial={reduce ? false : { y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 block font-brand text-[9px] uppercase tracking-[0.22em] text-ivoire/45">
        {label}
      </span>
    </div>
  )
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const { termine, jours, heures, minutes } = useCountdown()

  if (termine) {
    return <p className="text-[15px] text-ivoire/80">L’édition 2027 est ouverte.</p>
  }

  return (
    <div className={compact ? "flex items-end gap-5" : "flex items-end gap-5 sm:gap-7"}>
      <Unit value={jours} label="jours" />
      <span className="mb-5 h-8 w-px bg-ivoire/15" aria-hidden="true" />
      <Unit value={heures} label="heures" />
      <span className="mb-5 h-8 w-px bg-ivoire/15" aria-hidden="true" />
      <Unit value={minutes} label="minutes" />
    </div>
  )
}
