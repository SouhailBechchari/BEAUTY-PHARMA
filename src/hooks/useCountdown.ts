import { useEffect, useState } from "react"
import { brand } from "../data/content"

export type Countdown = {
  termine: boolean
  jours: number
  heures: number
  minutes: number
}

const target = Date.parse(brand.debutISO)

export function useCountdown(): Countdown {
  const [remaining, setRemaining] = useState(() => target - Date.now())

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(target - Date.now())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const value = Math.max(0, remaining)

  return {
    termine: remaining <= 0,
    jours: Math.floor(value / 86_400_000),
    heures: Math.floor((value % 86_400_000) / 3_600_000),
    minutes: Math.floor((value % 3_600_000) / 60_000),
  }
}
