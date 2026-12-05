import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowDownRight } from "lucide-react"
import { audience, images } from "../data/content"
import { Reveal } from "./ui/Reveal"

export function Evenement() {
  const collageRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ["start end", "end start"],
  })
  const yTop = useTransform(scrollYProgress, [0, 1], [34, -34])
  const yBottom = useTransform(scrollYProgress, [0, 1], [-26, 30])

  return (
    <section id="evenement" className="relative overflow-hidden bg-ivoire py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(186,157,99,0.14),transparent_65%)]" />
      <div className="wrap relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-or-profond">L’événement</p>
            <h2
              id="titre-evenement"
              className="mt-6 font-title text-[clamp(38px,5.4vw,80px)] font-light leading-[1.02] tracking-[-0.025em]"
            >
              <span className="block">Une convergence inédite.</span>
              <span className="mt-1 block text-foret">Une nouvelle vision de la Beauty Health.</span>
            </h2>

            <div className="mt-9 flex gap-5 border-l border-or/70 pl-5 sm:pl-7">
              <p className="max-w-[54ch] font-title text-[21px] font-light leading-[1.55] text-nuit/90 sm:text-[25px]">
                Beauty Pharma Nutri Expo est un rendez-vous professionnel et une
                plateforme stratégique BtoB qui réunit les acteurs de la
                dermocosmétique, de la nutraceutique, de la longévité et de
                l’innovation en santé.
              </p>
            </div>

            <p className="mt-6 max-w-[60ch] text-[16.5px] leading-[1.75] text-nuit/65">
              L’ambition dépasse le salon d’un jour : fédérer un écosystème
              professionnel au Maroc et en Afrique, favoriser les rencontres,
              valoriser les innovations et faire naître des collaborations.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-16 bg-or" aria-hidden="true" />
              <span className="font-brand text-[10px] uppercase tracking-[0.24em] text-nuit/45">
                Casablanca · 23 janvier 2027
              </span>
            </div>
          </Reveal>

          <div
            ref={collageRef}
            className="relative grid grid-cols-2 gap-4 self-start lg:col-span-5"
            aria-hidden="true"
          >
            <div className="pointer-events-none absolute -inset-4 -z-10 border border-or/25" />
            <motion.div
              className="overflow-hidden bg-foret"
              style={reduce ? undefined : { y: yTop }}
            >
              <img
                src={images.peau}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            </motion.div>
            <motion.div
              className="grid gap-4 pt-14"
              style={reduce ? undefined : { y: yBottom }}
            >
              <div className="overflow-hidden bg-foret">
                <img
                  src={images.capsules}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
              <div className="overflow-hidden bg-foret">
                <img
                  src={images.labo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            </motion.div>
            <p className="absolute -bottom-7 right-0 hidden font-quote text-[16px] italic text-nuit/45 sm:block">
              Beauty · Health · Innovation
            </p>
          </div>
        </div>

        <Reveal className="mt-20 lg:mt-28">
          <div className="flex flex-col gap-3 border-t border-nuit/15 pt-7 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-title text-[28px] font-light leading-tight sm:text-[34px]">
              À qui s’adresse l’événement
            </h3>
            <span className="font-brand text-[9.5px] uppercase tracking-[0.24em] text-nuit/40">
              Huit publics
            </span>
          </div>

          <ul className="mt-8 grid border-t border-nuit/15 sm:grid-cols-2 lg:grid-cols-4">
            {audience.map((item) => (
              <li
                key={item}
                className="group flex items-start justify-between gap-3 border-b border-nuit/15 py-4 text-[15.5px] leading-snug text-nuit/80 transition-colors duration-300 hover:text-foret sm:border-r sm:pr-6 sm:last:border-r-0 lg:even:border-r"
              >
                <span>{item}</span>
                <ArrowDownRight
                  size={15}
                  strokeWidth={1.5}
                  className="mt-1 shrink-0 text-or opacity-0 transition-all duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
