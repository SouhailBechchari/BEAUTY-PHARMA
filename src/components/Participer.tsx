import { ArrowUpRight, Check } from "lucide-react"
import { participantPaths, type RegistrationType } from "../data/content"
import { Reveal } from "./ui/Reveal"

type ParticiperProps = {
  onRegister: (type: RegistrationType) => void
}

const themes = {
  light: {
    card: "bg-ivoire text-nuit border border-nuit/10",
    muted: "text-nuit/65",
    soft: "text-nuit/70",
    icon: "text-foret",
    button: "btn-green",
    overlay: "from-nuit/45 via-nuit/10 to-transparent",
    number: "text-ivoire/70",
    rule: "border-nuit/12",
  },
  emerald: {
    card: "bg-foret text-ivoire",
    muted: "text-ivoire/75",
    soft: "text-ivoire/65",
    icon: "text-or-clair",
    button: "btn-gold",
    overlay: "from-nuit/60 via-nuit/15 to-transparent",
    number: "text-ivoire/65",
    rule: "border-ivoire/20",
  },
  night: {
    card: "bg-nuit text-ivoire ring-1 ring-or/35",
    muted: "text-ivoire/75",
    soft: "text-ivoire/60",
    icon: "text-or",
    button: "btn-gold",
    overlay: "from-nuit/65 via-nuit/20 to-transparent",
    number: "text-or/80",
    rule: "border-or/25",
  },
} as const

export function Participer({ onRegister }: ParticiperProps) {
  return (
    <section id="participer" className="relative overflow-hidden bg-papier py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-nuit/10" />
      <div className="wrap">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-or-profond">Trois parcours</p>
          <h2 className="mt-5 font-title text-[38px] font-light leading-[1.02] tracking-[-0.02em] text-nuit sm:text-[56px] lg:text-[64px]">
            Participer à l’édition <span className="text-or-profond">2027</span>
          </h2>
          <p className="mt-5 max-w-[56ch] text-[16.5px] leading-[1.7] text-nuit/65">
            Choisissez votre parcours : chaque demande est traitée par l’équipe
            d’organisation.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {participantPaths.map((path, index) => {
            const theme = themes[path.theme]
            return (
              <Reveal
                as="article"
                key={path.type}
                delay={index * 0.08}
                className={`group relative flex flex-col overflow-hidden ${theme.card} transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-38px_rgba(1,12,6,0.55)]`}
              >
                <div className="relative h-44 overflow-hidden sm:h-48">
                  <img
                    src={path.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.02] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.09]"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${theme.overlay}`} />
                  <span className={`absolute left-6 top-5 font-brand text-[11px] tracking-[0.24em] ${theme.number}`}>
                    {path.numero}
                  </span>
                  <span className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-or transition-transform duration-500 group-hover:scale-x-100" />
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="font-title text-[28px] font-light leading-[1.12] tracking-[-0.01em] sm:text-[31px]">
                    {path.titre}
                  </h3>
                  <p className={`mt-4 text-[15.5px] leading-[1.65] ${theme.muted}`}>
                    {path.texte}
                  </p>

                  <ul className="mt-6 grid gap-2.5">
                    {path.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-snug">
                        <Check
                          size={17}
                          strokeWidth={2}
                          className={`mt-0.5 shrink-0 ${theme.icon}`}
                          aria-hidden="true"
                        />
                        <span className={theme.muted}>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className={`mt-6 border-t ${theme.rule} pt-5 text-[13px] leading-relaxed ${theme.soft}`}>
                    Pour : {path.publics}
                  </p>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => onRegister(path.type)}
                      className={`btn ${theme.button} group/btn w-full justify-between px-6`}
                    >
                      <span>{path.cta}</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.8}
                        className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
