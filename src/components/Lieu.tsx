import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react"
import { brand, images, organiser, venue, type RegistrationType } from "../data/content"
import { Reveal } from "./ui/Reveal"
import { Counter } from "./ui/Counter"

export function Lieu({ onRegister }: { onRegister: (type: RegistrationType) => void }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <section id="infos" ref={ref} className="relative bg-ivoire">
      <div className="relative isolate flex min-h-[72svh] items-end overflow-hidden text-ivoire">
        <motion.div
          className="absolute inset-0 -z-20"
          style={reduce ? undefined : { y: imageY }}
        >
          <img
            src={images.nef}
            alt="Nef et vitraux du Centre Culturel du Sacré-Cœur"
            loading="lazy"
            decoding="async"
            className="h-[112%] w-full object-cover object-[50%_55%]"
          />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-nuit via-nuit/45 to-nuit/10" />

        <div className="wrap relative pb-14 pt-40 sm:pb-20 sm:pt-52">
          <Reveal>
            <p className="eyebrow text-or-clair">Un lieu d’exception</p>
            <h2 className="mt-5 font-title text-[clamp(38px,6.6vw,108px)] font-light leading-[1.01] tracking-[-0.03em]">
              Centre Culturel
              <br />
              du Sacré-Cœur
            </h2>
            <p className="mt-7 font-brand text-[10px] uppercase tracking-[0.22em] text-ivoire/85 sm:text-[12px] sm:tracking-[0.26em]">
              Casablanca, Maroc
              <span className="mx-3 text-or">|</span>
              <span className="text-or-clair">{brand.dateCourte}</span>
            </p>
          </Reveal>
        </div>
      </div>

      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="relative pb-10 lg:col-span-7">
          <Reveal className="relative">
            <div className="arch relative overflow-hidden bg-foret">
              <img
                src={images.facade}
                alt="Façade blanche de l’ancienne église du Sacré-Cœur entre les palmiers, Casablanca"
                loading="lazy"
                decoding="async"
                className="h-[430px] w-full object-cover sm:h-[610px]"
              />
            </div>
            <div className="absolute -bottom-2 right-[-1%] hidden w-[31%] border-[6px] border-ivoire bg-foret shadow-[0_30px_60px_-30px_rgba(1,12,6,0.6)] sm:block">
              <img
                src={images.vitrail}
                alt="Vitraux du chœur du Centre Culturel du Sacré-Cœur"
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <span className="absolute -left-3 top-10 hidden h-24 w-px bg-or/70 lg:block" aria-hidden="true" />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex flex-col justify-center lg:col-span-5">
          <p className="font-quote text-[21px] italic text-foret">{venue.surTitre}</p>
          <p className="mt-5 max-w-[45ch] font-title text-[21px] font-light leading-[1.55] text-nuit/90 sm:text-[24px]">
            {venue.texte}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-nuit/15 pt-8">
            {venue.reperes.map((repere) => (
              <div key={repere.valeur}>
                <dt className="font-title text-[46px] font-light leading-none tabular-nums sm:text-[56px]">
                  <Counter value={repere.valeur} />
                </dt>
                <dd className="mt-3 text-[14px] leading-snug text-nuit/60">
                  {repere.texte}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="border-t border-nuit/15 bg-papier">
        <div className="wrap py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow text-or-profond">Informations pratiques</p>
            <h2 className="mt-4 font-title text-[36px] font-light tracking-[-0.02em] sm:text-[46px]">
              Préparer votre visite
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <h3 className="flex items-center gap-2 font-brand text-[10px] uppercase tracking-[0.22em] text-foret">
                <CalendarDays size={14} strokeWidth={1.6} aria-hidden="true" />
                Date
              </h3>
              <p className="mt-4 font-title text-[30px] font-light leading-tight">
                {brand.dateLongue}
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-nuit/60">
                Horaires publiés avec le programme.
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h3 className="flex items-center gap-2 font-brand text-[10px] uppercase tracking-[0.22em] text-foret">
                <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
                Adresse
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-nuit/80">
                {venue.nom}
                <br />
                {venue.adresse}
              </p>
              <a
                href={venue.itineraire}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-4 inline-flex items-center gap-2 text-[13.5px] font-medium"
              >
                Itinéraire Google Maps
                <Navigation size={13} aria-hidden="true" />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="flex items-center gap-2 font-brand text-[10px] uppercase tracking-[0.22em] text-foret">
                <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
                Organisation
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-nuit/80">
                {organiser.nom}, {organiser.role.toLowerCase()}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-nuit/55">
                {organiser.adresse}
              </p>
              <div className="mt-3 grid gap-1.5 text-[14px]">
                <a href={organiser.telHref} className="link-underline inline-flex items-center gap-2">
                  <Phone size={12} aria-hidden="true" />
                  {organiser.tel}
                </a>
                <a
                  href={`mailto:${organiser.email}`}
                  className="link-underline inline-flex items-center gap-2"
                >
                  <Mail size={12} aria-hidden="true" />
                  {organiser.email}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <h3 className="font-brand text-[10px] uppercase tracking-[0.22em] text-foret">
                Inscription
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-nuit/70">
                Choisissez votre parcours : chaque demande est traitée par
                l’équipe d’organisation.
              </p>
              <button
                type="button"
                onClick={() => onRegister("visiteur")}
                className="btn btn-green group mt-5 w-full justify-between px-5 sm:w-auto sm:justify-center"
              >
                Je m’inscris
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
