import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin } from "lucide-react"
import { brand, images, type RegistrationType } from "../data/content"
import { ParticleField } from "./ui/ParticleField"
import { Countdown } from "./Countdown"

type HeroProps = {
  onRegister: (type: RegistrationType) => void
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero({ onRegister }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section
      id="accueil"
      ref={sectionRef}
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-nuit pt-[72px] text-ivoire lg:pt-[84px]"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: imageY, scale: imageScale }}
      >
        <img
          src={images.hero}
          alt="Couverture officielle Beauty Pharma Nutri Expo 2027"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[58%_50%] lg:object-[24%_50%]"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-nuit/75 via-nuit/55 to-nuit lg:bg-gradient-to-r lg:from-nuit/10 lg:via-nuit/55 lg:to-nuit/95" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_20%,rgba(0,108,72,0.32),transparent_55%)]" />

      <ParticleField className="-z-[5] opacity-80 [mask-image:linear-gradient(to_right,black,transparent_65%)]" />

      <div className="pointer-events-none absolute left-[5%] top-[23%] -z-[4] hidden h-48 w-48 xl:block">
        <div className="animate-spin-slow relative h-full w-full rounded-full border border-or/20">
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-or/80" />
        </div>
        <img
          src={images.medaillon}
          alt=""
          className="absolute inset-8 rounded-full object-cover opacity-25 mix-blend-screen"
        />
      </div>

      <div className="pointer-events-none absolute bottom-[19%] left-[3.5rem] hidden items-center gap-4 [writing-mode:vertical-rl] xl:flex">
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-or/60" />
        <span className="font-brand text-[9px] uppercase tracking-[0.34em] text-ivoire/40">
          23 janvier 2027 · Casablanca
        </span>
      </div>

      <motion.div
        className="wrap relative z-10 flex flex-1 flex-col justify-center py-14 sm:py-16 lg:py-20"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="lg:ml-[35%] lg:w-[65%]"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}
        >
          <motion.p
            variants={fadeUp}
            className="eyebrow text-or-clair"
            style={{ letterSpacing: "0.26em" }}
          >
            La plateforme internationale
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 whitespace-nowrap font-brand text-[clamp(31px,7.6vw,76px)] font-normal leading-[1.05] tracking-[0.015em] lg:text-[min(5.4vw,88px)]"
          >
            <span className="block">BEAUTY PHARMA</span>
            <span className="block">
              NUTRI EXPO <span className="text-or">2027</span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-brand text-[10px] uppercase tracking-[0.24em] text-or-clair sm:text-[11.5px] sm:tracking-[0.3em]"
          >
            {brand.signature.join(" • ")}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-[22ch] font-quote text-[30px] italic leading-[1.18] text-ivoire/95 sm:max-w-[26ch] sm:text-[42px] lg:text-[46px]"
          >
            « {brand.accroche} »
          </motion.p>

          <motion.ul
            variants={fadeUp}
            className="mt-7 flex flex-col gap-2.5 text-[15.5px] sm:flex-row sm:flex-wrap sm:gap-x-8"
          >
            <li className="flex items-center gap-2.5">
              <CalendarDays size={18} strokeWidth={1.4} className="text-or" aria-hidden="true" />
              <strong className="font-semibold">{brand.dateLongue}</strong>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={18} strokeWidth={1.4} className="text-or" aria-hidden="true" />
              <span className="text-ivoire/85">Centre Culturel du Sacré-Cœur, Casablanca</span>
            </li>
          </motion.ul>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <button
              type="button"
              onClick={() => onRegister("visiteur")}
              className="btn btn-gold group"
            >
              Je m’inscris
              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => onRegister("exposant")}
              className="btn btn-outline-light"
            >
              Exposer
            </button>
            <button
              type="button"
              onClick={() => onRegister("partenaire")}
              className="btn btn-outline-light"
            >
              Devenir partenaire fondateur
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="wrap relative z-10"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-col gap-5 border-t border-ivoire/15 pb-6 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[48ch]">
            <p className="text-[14px] leading-relaxed text-ivoire/70 sm:text-[14.5px]">
              {brand.sousTitre}
            </p>
            <a
              href="#participer"
              className="mt-4 inline-flex items-center gap-2 font-brand text-[9.5px] uppercase tracking-[0.24em] text-ivoire/45 transition-colors hover:text-or-clair"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full border border-ivoire/20">
                <ArrowDown size={11} aria-hidden="true" />
              </span>
              Découvrir
            </a>
          </div>
          <div className="sm:text-right">
            <Countdown />
            <p className="mt-2 font-brand text-[9px] uppercase tracking-[0.18em] text-ivoire/35">
              Avant l’ouverture, heure de Casablanca
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
