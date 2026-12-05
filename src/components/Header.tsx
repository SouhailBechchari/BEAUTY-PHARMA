import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { brand, navItems, type RegistrationType, type SectionId } from "../data/content"
import { BrandLockup } from "./ui/Brand"
import { useScrolled } from "../hooks/useScrolled"
import { lockBody, unlockBody } from "../lib/bodyLock"

type HeaderProps = {
  active: SectionId
  onRegister: (type: RegistrationType) => void
}

export function Header({ active, onRegister }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(40)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    lockBody()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      unlockBody()
    }
  }, [open])

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-ivoire focus:px-4 focus:py-2 focus:text-nuit"
      >
        Aller au contenu
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-ivoire/10 bg-nuit/85 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-nuit/55 to-transparent"
        }`}
      >
        <nav
          className="wrap flex h-[72px] items-center justify-between gap-5 lg:h-[84px]"
          aria-label="Navigation principale"
        >
          <a
            href="#accueil"
            className="group shrink-0 text-ivoire transition-colors hover:text-or-clair"
            aria-label="Beauty Pharma Nutri Expo 2027, retour à l’accueil"
          >
            <BrandLockup size="sm" className="text-ivoire group-hover:text-or-clair" />
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block whitespace-nowrap px-3 py-2 text-[13.5px] transition-colors duration-300 xl:px-4 ${
                      isActive ? "text-or-clair" : "text-ivoire/75 hover:text-ivoire"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-[1px] h-px bg-or xl:inset-x-4"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onRegister("visiteur")}
              className="btn btn-gold min-h-[44px] px-4 text-[10.5px] tracking-[0.14em] sm:px-6"
            >
              S’inscrire
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center text-ivoire xl:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {open ? <X size={25} strokeWidth={1.4} /> : <Menu size={25} strokeWidth={1.4} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-nuit text-ivoire lg:top-[84px] xl:hidden"
            initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wrap flex min-h-full flex-col pb-10 pt-6">
              <ul>
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    className="border-b border-ivoire/10"
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.04, duration: 0.35 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[62px] items-center justify-between gap-4 font-title text-[29px] font-light leading-none ${
                        active === item.id ? "text-or-clair" : "text-ivoire"
                      }`}
                    >
                      {item.label}
                      <span className="font-brand text-[10px] tracking-[0.2em] text-ivoire/30">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 grid gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onRegister("visiteur")
                  }}
                  className="btn btn-gold"
                >
                  Je m’inscris
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onRegister("exposant")
                  }}
                  className="btn btn-outline-light"
                >
                  Exposer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onRegister("partenaire")
                  }}
                  className="btn btn-outline-light"
                >
                  Devenir partenaire fondateur
                </button>
              </div>

              <div className="mt-auto pt-10">
                <p className="font-brand text-[10px] uppercase tracking-[0.22em] text-ivoire/35">
                  {brand.dateLongue} · Casablanca
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
