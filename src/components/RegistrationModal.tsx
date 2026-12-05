import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Check, ChevronDown, Loader2, X } from "lucide-react"
import {
  consentement,
  registrationForms,
  type FieldConfig,
  type RegistrationType,
} from "../data/content"
import { BrandLockup } from "./ui/Brand"
import { lockBody, unlockBody } from "../lib/bodyLock"

type Values = Record<string, string | boolean>
type Errors = Record<string, string>
type Status = "idle" | "sending" | "success"

type RegistrationModalProps = {
  type: RegistrationType | null
  onClose: () => void
  onChange: (type: RegistrationType) => void
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phonePattern = /^[+0-9 ()./-]{8,20}$/

function validate(config: (typeof registrationForms)[RegistrationType], values: Values): Errors {
  const next: Errors = {}

  config.champs.forEach((field) => {
    const value = String(values[field.name] ?? "").trim()
    if (field.required && !value) {
      next[field.name] = `Renseignez : ${field.label.toLowerCase()}.`
      return
    }
    if (value && field.type === "email" && !emailPattern.test(value)) {
      next[field.name] = "Adresse email invalide, par exemple nom@entreprise.ma."
    }
    if (value && field.type === "tel" && !phonePattern.test(value)) {
      next[field.name] = "Numéro invalide, par exemple +212 6 12 34 56 78."
    }
  })

  if (!values.consentement) {
    next.consentement = "Cochez cette case pour continuer."
  }

  return next
}

function Field({
  config,
  value,
  error,
  onChange,
  onBlur,
}: {
  config: FieldConfig
  value: string
  error?: string
  onChange: (name: string, value: string) => void
  onBlur: (name: string) => void
}) {
  const id = `f-${config.name}`
  const errorId = `${id}-err`

  const shared = {
    id,
    name: config.name,
    value,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      onChange(config.name, event.target.value),
    onBlur: () => onBlur(config.name),
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    autoComplete: config.autoComplete,
  }

  return (
    <div>
      <label htmlFor={id} className="block text-[13.5px] font-medium text-nuit/75">
        {config.label}
        {config.required && (
          <span className="text-or-profond" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      {config.type === "select" ? (
        <div className="relative mt-1">
          <select {...shared} className="field appearance-none pr-9">
            <option value="">Sélectionner</option>
            {config.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            strokeWidth={1.5}
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-nuit/45"
            aria-hidden="true"
          />
        </div>
      ) : config.type === "textarea" ? (
        <textarea {...shared} rows={3} className="field mt-1 resize-none" />
      ) : (
        <input
          {...shared}
          type={config.type ?? "text"}
          inputMode={config.type === "tel" ? "tel" : undefined}
          className="field mt-1"
        />
      )}

      {error && (
        <p id={errorId} className="mt-1.5 text-[13px] leading-snug text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export function RegistrationModal({ type, onClose, onChange }: RegistrationModalProps) {
  const open = type !== null
  const currentType: RegistrationType = type ?? "visiteur"
  const config = registrationForms[currentType]
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  const [values, setValues] = useState<Values>({})
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [reference, setReference] = useState("")

  useEffect(() => {
    if (!open) return
    lockBody()
    setValues({})
    setErrors({})
    setStatus("idle")
    setReference("")

    const previousFocus = document.activeElement as HTMLElement | null
    const focusTimer = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("input:not([type=checkbox]), select, textarea")
        ?.focus()
    }, 380)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeRef.current()
        return
      }
      if (event.key !== "Tab" || !panelRef.current) return

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        ),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener("keydown", onKeyDown)
      unlockBody()
      previousFocus?.focus?.()
    }
  }, [open])

  const handleChange = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }))
    }
  }

  const handleBlur = (name: string) => {
    const next = validate(config, values)
    if (next[name] && String(values[name] ?? "") !== "") {
      setErrors((current) => ({ ...current, [name]: next[name] }))
    }
  }

  const handleConsent = (checked: boolean) => {
    setValues((current) => ({ ...current, consentement: checked }))
    if (errors.consentement) {
      setErrors((current) => ({ ...current, consentement: "" }))
    }
  }

  const handleTab = (nextType: RegistrationType) => {
    onChange(nextType)
    setErrors({})
    setStatus("idle")
    setReference("")
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(config, values)
    setErrors(nextErrors)

    if (Object.values(nextErrors).some(Boolean)) {
      window.setTimeout(() => {
        panelRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"], #f-consentement')
          ?.focus()
      }, 0)
      return
    }

    setStatus("sending")
    await new Promise((resolve) => window.setTimeout(resolve, 900))
    const suffix = Math.floor(1000 + Math.random() * 9000)
    setReference(`DEMO-${currentType.slice(0, 3).toUpperCase()}-${suffix}`)
    setStatus("success")
  }

  const displayName = String(
    values.nom || values.responsable || values.contact || "",
  ).trim()

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <motion.div
            className="absolute inset-0 bg-nuit/70 backdrop-blur-[3px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="titre-formulaire"
            className="relative flex h-full w-full max-w-[620px] flex-col overflow-y-auto bg-papier shadow-[-30px_0_80px_-40px_rgba(1,12,6,0.6)]"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-10 border-b border-nuit/10 bg-papier/95 px-6 pt-5 backdrop-blur-md sm:px-10">
              <div className="flex items-start justify-between gap-4">
                <BrandLockup size="sm" className="text-nuit" />
                <button
                  type="button"
                  onClick={onClose}
                  className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-nuit/70 transition-colors hover:bg-nuit/5 hover:text-nuit"
                  aria-label="Fermer le formulaire"
                >
                  <X size={22} strokeWidth={1.4} />
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Type de demande"
                className="no-scrollbar mt-4 flex gap-6 overflow-x-auto"
              >
                {Object.entries(registrationForms).map(([key, item]) => {
                  const tabType = key as RegistrationType
                  const active = currentType === tabType
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls="panneau-formulaire"
                      onClick={() => handleTab(tabType)}
                      className={`relative min-h-[44px] whitespace-nowrap pb-2 text-[14px] transition-colors ${
                        active
                          ? "font-semibold text-foret"
                          : "text-nuit/55 hover:text-nuit"
                      }`}
                    >
                      {item.onglet}
                      {active && (
                        <motion.span
                          layoutId="form-active-tab"
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-or"
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div
              id="panneau-formulaire"
              role="tabpanel"
              className="flex-1 px-6 py-8 sm:px-10 sm:py-10"
            >
              {status === "success" ? (
                <motion.div
                  role="status"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pt-2"
                >
                  <motion.span
                    className="grid h-16 w-16 place-items-center rounded-full bg-foret text-ivoire"
                    initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.05 }}
                  >
                    <Check size={28} strokeWidth={1.7} aria-hidden="true" />
                  </motion.span>

                  <h2
                    id="titre-formulaire"
                    className="mt-8 font-title text-[38px] font-light leading-[1.05] tracking-[-0.02em] sm:text-[44px]"
                  >
                    {config.succes}
                  </h2>
                  <p className="mt-3 text-[15px] font-semibold text-foret">
                    L’équipe d’organisation vous recontacte rapidement.
                  </p>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-nuit/70">
                    Merci{displayName ? `, ${displayName}` : ""}. Un email de confirmation
                    serait envoyé à <strong className="text-nuit">{String(values.email ?? "")}</strong>.
                  </p>
                  <p className="mt-3 text-[13px] text-nuit/50">
                    Référence : <span className="tabular-nums">{reference}</span>
                  </p>
                  <p className="mt-8 border-l-2 border-or bg-ivoire px-4 py-3 text-[13px] leading-relaxed text-nuit/65">
                    Mode démonstration : aucune donnée n’a été envoyée ni enregistrée.
                  </p>
                  <button type="button" onClick={onClose} className="btn btn-green mt-10 w-full sm:w-auto">
                    Revenir au site
                  </button>
                </motion.div>
              ) : (
                <form noValidate onSubmit={handleSubmit}>
                  <h2
                    id="titre-formulaire"
                    className="font-title text-[34px] font-light leading-[1.08] tracking-[-0.02em] sm:text-[40px]"
                  >
                    {config.titre}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-nuit/60">
                    {config.intro}
                  </p>

                  <p className="mt-5 border-l-2 border-or bg-ivoire px-4 py-2.5 text-[12.5px] leading-relaxed text-nuit/65">
                    Formulaire de démonstration : aucune donnée n’est transmise.
                  </p>

                  {errorCount > 0 && (
                    <div
                      role="alert"
                      className="mt-6 border-l-2 border-danger bg-danger/[0.06] px-4 py-3 text-[14px] leading-relaxed text-danger"
                    >
                      {errorCount === 1
                        ? "Un élément est à compléter avant l’envoi."
                        : `${errorCount} éléments sont à compléter avant l’envoi.`}{" "}
                      Ils sont signalés en rouge ci-dessous.
                    </div>
                  )}

                  <div className="mt-8 grid gap-6">
                    {config.champs.map((field) => (
                      <Field
                        key={field.name}
                        config={field}
                        value={String(values[field.name] ?? "")}
                        error={errors[field.name] || undefined}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    ))}

                    <div>
                      <label className="flex cursor-pointer gap-3 text-[13.5px] leading-relaxed text-nuit/70">
                        <input
                          id="f-consentement"
                          type="checkbox"
                          checked={Boolean(values.consentement)}
                          onChange={(event) => handleConsent(event.target.checked)}
                          aria-invalid={errors.consentement ? true : undefined}
                          aria-describedby={
                            errors.consentement ? "f-consentement-err" : undefined
                          }
                          className="mt-0.5 h-5 w-5 shrink-0 accent-[#0C4D25]"
                        />
                        <span>{consentement}</span>
                      </label>
                      {errors.consentement && (
                        <p
                          id="f-consentement-err"
                          className="mt-1.5 pl-8 text-[13px] text-danger"
                        >
                          {errors.consentement}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-green mt-9 w-full disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        Envoi en cours
                      </>
                    ) : (
                      config.bouton
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
