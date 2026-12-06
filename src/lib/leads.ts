import {
  consentement,
  registrationForms,
  type RegistrationType,
} from "../data/content"

export type LeadField = {
  key: string
  label: string
  value: string
}

export type LeadPayload = {
  token: string
  type: RegistrationType
  typeLabel: string
  fields: LeadField[]
  consent: boolean
  consentText: string
  submittedAt: string
  source: string
  honeypot: string
}

export type LeadResult = {
  reference: string
  emailSent: boolean
}

export type LeadErrorCode = "config" | "network" | "server" | "invalid"

export class LeadError extends Error {
  readonly code: LeadErrorCode

  constructor(code: LeadErrorCode, message: string) {
    super(message)
    this.name = "LeadError"
    this.code = code
  }
}

function normalizeWhatsAppNumber(value: string): string {
  const digits = value.replace(/\D/g, "")
  if (!digits) return ""
  return digits.startsWith("0") ? `212${digits.slice(1)}` : digits
}

const whatsappNumber = normalizeWhatsAppNumber(
  String(import.meta.env.VITE_WHATSAPP_NUMBER ?? "212659871500"),
)
const leadsEndpoint = String(import.meta.env.VITE_LEADS_ENDPOINT ?? "").trim()
const leadsToken = String(import.meta.env.VITE_LEADS_TOKEN ?? "bpne-2027-leads").trim()

export const leadsConfig = {
  whatsappNumber,
  endpoint: leadsEndpoint,
  token: leadsToken,
} as const

export const hasLeadsEndpoint = Boolean(leadsConfig.endpoint)

export function buildLeadPayload({
  type,
  values,
  honeypot,
}: {
  type: RegistrationType
  values: Record<string, string | boolean>
  honeypot: string
}): LeadPayload {
  const config = registrationForms[type]

  return {
    token: leadsConfig.token,
    type,
    typeLabel: config.onglet,
    fields: config.champs.map((field) => ({
      key: field.name,
      label: field.label,
      value: String(values[field.name] ?? "").trim(),
    })),
    consent: values.consentement === true,
    consentText: consentement,
    submittedAt: new Date().toISOString(),
    source: typeof window === "undefined" ? "" : window.location.href,
    honeypot: honeypot.trim(),
  }
}

export function formatLeadMessage(payload: LeadPayload, reference = ""): string {
  const lines = [
    "Bonjour, je viens d’envoyer une demande depuis le site BPNE 2027.",
    "",
    `Type : ${payload.typeLabel}`,
  ]

  if (reference) {
    lines.push(`Référence : ${reference}`)
  }

  lines.push("")

  payload.fields.forEach((field) => {
    if (field.value) {
      lines.push(`${field.label} : ${field.value}`)
    }
  })

  lines.push("", "Merci.")

  return lines.join("\n")
}

export function buildWhatsAppUrl(message: string): string {
  if (!leadsConfig.whatsappNumber) return ""
  return `https://wa.me/${leadsConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

export async function submitLead(
  payload: LeadPayload,
  signal?: AbortSignal,
): Promise<LeadResult> {
  if (!leadsConfig.endpoint) {
    throw new LeadError(
      "config",
      "Le service d’enregistrement n’est pas encore configuré.",
    )
  }

  const timeoutController = new AbortController()
  const timeoutId = window.setTimeout(() => timeoutController.abort(), 15000)
  const onAbort = () => timeoutController.abort()
  signal?.addEventListener("abort", onAbort)

  try {
    const response = await fetch(leadsConfig.endpoint, {
      method: "POST",
      // text/plain garde la requête "simple" et évite le préflight OPTIONS,
      // que les Web Apps Google Apps Script ne gèrent pas.
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal: timeoutController.signal,
      redirect: "follow",
    })

    const text = await response.text()

    if (!response.ok) {
      throw new LeadError(
        "server",
        `Le service a répondu ${response.status}.`,
      )
    }

    let data: unknown
    try {
      data = JSON.parse(text)
    } catch {
      throw new LeadError(
        "invalid",
        "Le service a renvoyé une réponse illisible.",
      )
    }

    if (!isRecord(data) || data.ok !== true) {
      const message =
        isRecord(data) && typeof data.error === "string"
          ? data.error
          : "La demande a été refusée."
      throw new LeadError("server", message)
    }

    const reference =
      typeof data.reference === "string" ? data.reference.trim() : ""

    if (!reference) {
      throw new LeadError(
        "invalid",
        "La référence de la demande est manquante.",
      )
    }

    return {
      reference,
      emailSent: data.emailSent === true,
    }
  } catch (error) {
    if (error instanceof LeadError) throw error
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new LeadError(
        "network",
        "Le service a mis trop de temps à répondre.",
      )
    }
    throw new LeadError(
      "network",
      "Impossible de joindre le service d’enregistrement.",
    )
  } finally {
    window.clearTimeout(timeoutId)
    signal?.removeEventListener("abort", onAbort)
  }
}

export function getLeadErrorMessage(error: unknown): string {
  if (error instanceof LeadError) {
    switch (error.code) {
      case "config":
        return "L’envoi automatique n’est pas encore activé. Contactez-nous sur WhatsApp pour finaliser votre demande."
      case "network":
        return "La connexion a échoué. Vérifiez votre réseau puis réessayez, ou contactez-nous sur WhatsApp."
      case "invalid":
        return "Le service a renvoyé une réponse inattendue. Réessayez ou contactez-nous sur WhatsApp."
      case "server":
        return "L’envoi n’a pas abouti. Réessayez dans un instant ou contactez-nous sur WhatsApp."
    }
  }

  return "Une erreur inattendue est survenue. Réessayez ou contactez-nous sur WhatsApp."
}
