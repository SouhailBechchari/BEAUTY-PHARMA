import { ArrowUpRight } from "lucide-react"
import { univers } from "../data/content"
import { Reveal } from "./ui/Reveal"

export function Univers() {
  return (
    <section
      id="univers"
      className="grain relative isolate overflow-hidden bg-nuit py-20 text-ivoire sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute -left-32 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,108,72,0.5),transparent_64%)] blur-2xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(186,157,99,0.12),transparent_65%)] blur-2xl" />
      </div>

      <div className="wrap relative">
        <div className="flex flex-col gap-7 border-b border-ivoire/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-or-clair">Les univers</p>
            <h2 className="mt-5 max-w-[16ch] font-title text-[38px] font-light leading-[1.02] tracking-[-0.02em] sm:text-[54px] lg:text-[64px]">
              Quatre univers, une plateforme
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[42ch] lg:text-right">
            <p className="text-[15.5px] leading-[1.7] text-ivoire/65">
              De la peau à la nutrition, de la longévité à l’intelligence
              artificielle.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {univers.map((item, index) => (
            <Reveal
              as="article"
              key={item.id}
              delay={index * 0.07}
              className="group relative isolate min-h-[420px] overflow-hidden bg-nuit lg:min-h-[510px] lg:border-r lg:border-ivoire/12 lg:last:border-r-0"
            >
              <img
                src={item.img}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-nuit via-nuit/60 to-nuit/15 transition-opacity duration-500 group-hover:from-nuit group-hover:via-nuit/70" />
              <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-or transition-transform duration-500 group-hover:scale-x-100" />

              <div className="flex h-full min-h-[420px] flex-col justify-between p-6 sm:p-7 lg:min-h-[510px]">
                <div className="flex items-center justify-between">
                  <span className="font-brand text-[10px] tracking-[0.24em] text-ivoire/55">
                    {item.index}
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-ivoire/20 text-ivoire/60 transition-all duration-500 group-hover:border-or/60 group-hover:text-or-clair">
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-auto">
                  <p
                    className="font-quote text-[19px] italic leading-snug"
                    style={{ color: item.accent }}
                  >
                    {item.sous}
                  </p>
                  <h3 className="mt-1 font-title text-[40px] font-light leading-none tracking-[-0.02em] lg:text-[44px]">
                    {item.titre}
                  </h3>
                  <div className="mt-4 h-px w-10 bg-or/60 transition-all duration-500 group-hover:w-20" />
                  <p className="mt-4 max-w-[30ch] text-[14.5px] leading-[1.65] text-ivoire/70">
                    {item.texte}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 flex justify-end">
          <a
            href="#programme"
            className="inline-flex items-center gap-2 font-brand text-[9.5px] uppercase tracking-[0.24em] text-ivoire/55 transition-colors hover:text-or-clair"
          >
            Découvrir le programme
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
