import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { exhibitorPillars, images, type RegistrationType } from "../data/content"
import { Reveal } from "./ui/Reveal"

export function Exposants({ onRegister }: { onRegister: (type: RegistrationType) => void }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.16])

  return (
    <section
      id="exposants"
      ref={ref}
      className="grain relative isolate overflow-hidden bg-nuit text-ivoire"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: imageY, scale: imageScale }}
      >
        <img
          src={images.labo}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-nuit via-nuit/80 to-nuit/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-nuit/80 via-transparent to-nuit/40" />

      <div className="wrap relative py-20 sm:py-28 lg:py-36">
        <div className="max-w-4xl">
          <Reveal>
            <p className="eyebrow text-or-clair">Exposants</p>
            <h2 className="mt-6 max-w-[13ch] font-title text-[clamp(42px,6.2vw,94px)] font-light leading-[1] tracking-[-0.03em]">
              Votre innovation mérite cette scène.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-8 border-t border-ivoire/20 pt-9 md:grid-cols-3 md:gap-10 lg:mt-24">
            {exhibitorPillars.map((pillar, index) => (
              <Reveal key={pillar.titre} delay={index * 0.08} className="group">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-brand text-[20px] tracking-[0.06em] text-or-clair">
                    {pillar.titre}
                  </h3>
                  <span className="font-brand text-[9px] tracking-[0.2em] text-ivoire/30">
                    0{index + 1}
                  </span>
                </div>
                <div className="mt-4 h-px w-full bg-ivoire/15">
                  <span className="block h-px w-0 bg-or transition-all duration-700 group-hover:w-full" />
                </div>
                <p className="mt-4 max-w-[32ch] text-[15px] leading-[1.7] text-ivoire/75">
                  {pillar.texte}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onRegister("exposant")}
              className="btn btn-gold group w-full sm:w-auto"
            >
              Exposer
              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <p className="text-[13.5px] leading-relaxed text-ivoire/60">
              Laboratoires, marques, Beauty Tech, distributeurs, startups.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
