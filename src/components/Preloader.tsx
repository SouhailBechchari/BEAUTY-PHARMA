import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { BrandLockup } from "./ui/Brand"
import { lockBody, unlockBody } from "../lib/bodyLock"

type PreloaderProps = {
  onDone: () => void
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const reduce = useReducedMotion()
  const doneRef = useRef(false)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    lockBody()

    let loaded = document.readyState === "complete"
    const onLoad = () => {
      loaded = true
    }
    window.addEventListener("load", onLoad)

    const start = performance.now()
    const minimum = reduce ? 350 : 1900
    let frame = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const timeRatio = Math.min(1, elapsed / minimum)
      const eased = 1 - Math.pow(1 - timeRatio, 3)
      const ceiling = loaded ? 1 : 0.93
      const next = Math.min(ceiling, eased * ceiling)

      setProgress((current) => Math.max(current, next))

      if (next >= 0.999) {
        if (!doneRef.current) {
          doneRef.current = true
          window.setTimeout(() => onDoneRef.current(), reduce ? 80 : 420)
        }
        return
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("load", onLoad)
      unlockBody()
    }
  }, [reduce])

  const percent = Math.round(progress * 100)

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Chargement du site Beauty Pharma Nutri Expo 2027"
      className="grain fixed inset-0 z-[100] flex flex-col overflow-hidden bg-nuit text-ivoire"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-aurora absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,108,72,0.45),transparent_62%)] blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_90%,rgba(186,157,99,0.12),transparent_50%)]" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid h-56 w-56 place-items-center sm:h-60 sm:w-60"
        >
          <span className="absolute inset-0 rounded-full border border-or/25" />
          <span className="absolute inset-[3px] rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(0,108,72,0.32),rgba(1,12,6,0.78)_72%)]" />
          <motion.span
            className="absolute inset-0 rounded-full border border-transparent border-t-or/80"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 5, ease: "linear", repeat: Infinity }}
          />
          <motion.span
            className="absolute inset-3 rounded-full border border-transparent border-b-reflet/60"
            animate={reduce ? undefined : { rotate: -360 }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
          />
          <img
            src="/images/medaillon-bpne.png"
            alt=""
            fetchPriority="high"
            className="relative z-10 h-[90%] w-[90%] object-contain drop-shadow-[0_0_26px_rgba(186,157,99,0.25)]"
          />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 text-center"
        >
          <BrandLockup size="lg" align="center" className="text-ivoire" />
          <p className="mx-auto mt-5 max-w-[34ch] font-quote text-[17px] italic leading-snug text-ivoire/65 sm:text-[19px]">
            « {`Là où la beauté rencontre la science, la santé et la longévité.`} »
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-xl px-8 pb-10 sm:pb-14">
        <div className="mb-3 flex items-center justify-between font-brand text-[10px] uppercase tracking-[0.24em] text-ivoire/50">
          <span>Préparation de l’expérience</span>
          <span className="tabular-nums text-or-clair">{percent}%</span>
        </div>
        <div className="relative h-px w-full overflow-hidden bg-ivoire/15">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-or via-or-clair to-reflet"
            style={{ width: `${progress * 100}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <div className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-ivoire/35">
          <span className="inline-block h-1 w-1 rounded-full bg-or" />
          <span>Casablanca · 23 janvier 2027</span>
        </div>
      </div>
    </motion.div>
  )
}
