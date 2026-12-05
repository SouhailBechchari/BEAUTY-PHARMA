import { ArrowUpRight } from "lucide-react"
import { programmeAxes, type RegistrationType } from "../data/content"
import { Reveal } from "./ui/Reveal"

export function Programme({ onRegister }: { onRegister: (type: RegistrationType) => void }) {
  return (
    <section id="programme" className="relative overflow-hidden bg-papier py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-nuit/10" />
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-or-profond">Le programme</p>
            <h2 className="mt-5 font-title text-[42px] font-light leading-[1] tracking-[-0.025em] sm:text-[62px]">
              Cinq grands axes
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[46ch] lg:pb-2">
            <p className="text-[16px] leading-[1.7] text-nuit/65">
              Tables rondes et workshops réuniront experts, praticiens et
              industriels autour de cinq grands axes. Le programme détaillé sera
              dévoilé prochainement.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid border-l border-t border-nuit/15 sm:grid-cols-2 lg:grid-cols-3">
          {programmeAxes.map((axis, index) => (
            <Reveal
              as="article"
              key={axis.titre}
              delay={index * 0.05}
              className="group relative flex min-h-[260px] flex-col border-b border-r border-nuit/15 bg-papier p-7 transition-colors duration-500 hover:bg-ivoire sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-brand text-[10px] tracking-[0.24em] text-or-profond/70">
                  {axis.numero}
                </span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.4}
                  className="-translate-y-1 translate-x-1 text-or opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-8 block h-px w-10 bg-or transition-all duration-500 group-hover:w-20" />
              <h3 className="mt-6 max-w-[16ch] font-title text-[25px] font-light leading-[1.15] sm:text-[28px]">
                {axis.titre}
              </h3>
              <p className="mt-3 max-w-[36ch] text-[15px] leading-[1.65] text-nuit/60">
                {axis.texte}
              </p>
            </Reveal>
          ))}

          <Reveal
            delay={0.25}
            className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-r border-nuit/15 bg-foret p-7 text-ivoire sm:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(186,157,99,0.25),transparent_70%)] transition-transform duration-700 group-hover:scale-125" />
            <p className="max-w-[24ch] font-title text-[26px] font-light leading-[1.25] sm:text-[29px]">
              Soyez parmi les premiers à découvrir le programme.
            </p>
            <button
              type="button"
              onClick={() => onRegister("visiteur")}
              className="btn btn-gold mt-8 w-full justify-between px-6 sm:w-auto"
            >
              Je m’inscris
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
