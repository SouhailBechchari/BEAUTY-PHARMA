import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { partnerBenefits, type RegistrationType } from "../data/content"
import { Reveal } from "./ui/Reveal"

export function Partenaires({ onRegister }: { onRegister: (type: RegistrationType) => void }) {
  const reduce = useReducedMotion()

  return (
    <section
      id="partenaires"
      className="grain relative isolate overflow-hidden bg-nuit py-20 text-ivoire sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_82%_-10%,rgba(12,77,37,0.9),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_100%,rgba(186,157,99,0.1),transparent_48%)]" />

      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 1440 1300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="partner-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#BA9D63" stopOpacity="0" />
            <stop offset="45%" stopColor="#BA9D63" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7CC4BA" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <motion.path
          d="M -30 290 C 360 110, 640 560, 970 370 S 1350 130, 1470 310"
          fill="none"
          stroke="url(#partner-line)"
          strokeWidth="1"
          initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={reduce ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M -30 900 C 300 760, 700 1120, 1040 900 S 1380 760, 1470 870"
          fill="none"
          stroke="url(#partner-line)"
          strokeWidth="1"
          initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={reduce ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 2.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="pointer-events-none absolute -right-10 top-10 select-none font-title text-[clamp(160px,24vw,340px)] font-light leading-none text-ivoire/[0.025]">
        2027
      </div>

      <div className="wrap relative">
        <Reveal>
          <p className="eyebrow text-or-clair">Partenaires fondateurs</p>
          <h2 className="mt-7 max-w-[19ch] font-title text-[clamp(36px,5.8vw,92px)] font-light leading-[1.03] tracking-[-0.03em]">
            Ne rejoignez pas simplement un événement.
            <span className="mt-2 block text-or-clair">
              Participez à la construction d’un écosystème.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p className="max-w-[38ch] font-title text-[23px] font-light leading-[1.5] text-ivoire/90">
              Beauty Pharma Nutri Expo se construit comme une plateforme de
              rencontre BtoB appelée à connecter les acteurs de la beauté, de la
              santé et de la longévité au Maroc et en Afrique.
            </p>
            <p className="mt-6 max-w-[42ch] text-[14.5px] leading-[1.75] text-ivoire/55">
              Les partenaires fondateurs en posent les premières pierres. Les
              contreparties sont définies avec chaque partenaire et présentées
              lors d’un échange dédié.
            </p>
            <button
              type="button"
              onClick={() => onRegister("partenaire")}
              className="btn btn-gold group mt-9 w-full justify-between px-6 sm:w-auto sm:justify-center"
            >
              Devenir partenaire fondateur
              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </Reveal>

          <dl className="border-t border-or/30 lg:col-span-7 lg:col-start-6">
            {partnerBenefits.map((benefit, index) => (
              <Reveal
                key={benefit.titre}
                delay={index * 0.04}
                className="group grid gap-2 border-b border-or/30 py-6 transition-colors duration-500 hover:bg-ivoire/[0.03] sm:grid-cols-[1fr_1.1fr] sm:gap-8 sm:px-3"
              >
                <dt className="flex gap-4 font-title text-[23px] font-light leading-tight sm:text-[26px]">
                  <span className="mt-1 font-brand text-[9px] tracking-[0.18em] text-or/70">
                    0{index + 1}
                  </span>
                  <span className="transition-colors duration-300 group-hover:text-or-clair">
                    {benefit.titre}
                  </span>
                </dt>
                <dd className="text-[14.5px] leading-[1.7] text-ivoire/60 sm:pt-1.5">
                  {benefit.texte}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <p className="mt-16 font-brand text-[9.5px] uppercase tracking-[0.2em] text-ivoire/30">
          Les partenaires fondateurs seront annoncés ici après confirmation.
        </p>
      </div>
    </section>
  )
}
