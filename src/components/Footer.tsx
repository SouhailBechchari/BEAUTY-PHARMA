import { ArrowUp, ArrowUpRight } from "lucide-react"
import { brand, navItems, venue, type RegistrationType } from "../data/content"
import { BrandLockup } from "./ui/Brand"
import { Reveal } from "./ui/Reveal"

export function Footer({ onRegister }: { onRegister: (type: RegistrationType) => void }) {
  return (
    <footer className="grain relative isolate overflow-hidden bg-foret text-ivoire">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_0%,rgba(0,108,72,0.5),transparent_55%)]" />
      <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full border border-or/10" />
      <div className="pointer-events-none absolute right-10 top-10 -z-10 h-40 w-40 rounded-full border border-or/10" />

      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <Reveal className="lg:col-span-5">
          <a href="#accueil" className="inline-block transition-colors hover:text-or-clair">
            <BrandLockup size="lg" />
          </a>
          <p className="mt-6 font-brand text-[9.5px] uppercase tracking-[0.28em] text-or-clair">
            La plateforme internationale de la {brand.signature.join(" • ")}
          </p>
          <p className="mt-6 text-[14.5px] text-ivoire/65">
            23 janvier 2027 — Centre Culturel du Sacré-Cœur, Casablanca
          </p>
          <a
            href="#accueil"
            className="mt-8 inline-flex items-center gap-2 font-brand text-[9px] uppercase tracking-[0.24em] text-ivoire/40 transition-colors hover:text-or-clair"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full border border-ivoire/20">
              <ArrowUp size={11} aria-hidden="true" />
            </span>
            Retour en haut
          </a>
        </Reveal>

        <nav className="lg:col-span-3" aria-label="Plan du site">
          <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-ivoire/35">
            Navigation
          </p>
          <ul className="mt-4 grid gap-2.5 text-[14px] text-ivoire/75">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-or-clair"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 lg:col-span-4">
          <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-ivoire/35">
            Prendre part
          </p>
          <button
            type="button"
            onClick={() => onRegister("visiteur")}
            className="btn btn-gold group mt-1 justify-between px-6"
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
            className="btn btn-outline-light justify-between px-6"
          >
            Exposer
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onRegister("partenaire")}
            className="btn btn-outline-light justify-between px-6"
          >
            Devenir partenaire fondateur
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="border-t border-ivoire/15">
        <div className="wrap flex flex-col gap-2 py-6 text-[12px] text-ivoire/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Beauty Pharma Nutri Expo · Organisation EASYCOM</p>
          <p>Mentions légales · Politique de confidentialité · Gestion des cookies</p>
        </div>
        <p className="wrap pb-7 text-[10.5px] leading-relaxed text-ivoire/30">
          {venue.credits}
        </p>
      </div>
    </footer>
  )
}
