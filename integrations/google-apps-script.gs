/**
 * BPNE 2027 — réception des demandes du site
 *
 * Ce script est prévu pour être collé dans un projet Google Apps Script, puis
 * déployé en Web App. Il écrit dans trois classeurs Google Sheets distincts et
 * envoie chaque notification à l'adresse configurée pour le formulaire.
 *
 * À personnaliser avant le premier test :
 *   1. FORM_CONFIGS : les trois spreadsheetId et les trois notifyEmail.
 *   2. SHARED_TOKEN : un jeton aléatoire, identique à VITE_LEADS_TOKEN
 *      dans le fichier .env.local du site.
 *
 * Voir INTEGRATIONS.md pour la procédure complète.
 */

const CONFIG = {
  SHARED_TOKEN: "bpne-2027-leads",
  SITE_NAME: "BPNE 2027",
  TIMEZONE: "Africa/Casablanca",
}

/**
 * Un classeur Google Sheets par formulaire, avec son propre email de
 * notification.
 *
 * À personnaliser avant le premier test :
 *   - visiteur.spreadsheetId / visiteur.notifyEmail
 *   - exposant.spreadsheetId / exposant.notifyEmail
 *   - partenaire.spreadsheetId / partenaire.notifyEmail
 *
 * Les identifiants se trouvent dans l'URL de chaque classeur :
 * https://docs.google.com/spreadsheets/d/ID_DU_CLASSEUR/edit
 */
const FORM_CONFIGS = {
  visiteur: {
    label: "Visiteur",
    spreadsheetId: "COLLEZ_ICI_ID_CLASSEUR_VISITEURS",
    notifyEmail: "COLLEZ_ICI_EMAIL_VISITEURS",
    sheetName: "Visiteurs",
    headers: [
      "Date",
      "Référence",
      "Nom et prénom",
      "Profession",
      "Établissement ou entreprise",
      "Email professionnel",
      "Téléphone",
      "Consentement",
      "Source",
    ],
    widths: [140, 165, 190, 190, 220, 220, 150, 120, 300],
    row: (base, read) => [
      base.dateLabel,
      base.reference,
      read("nom"),
      read("profession"),
      read("etablissement"),
      read("email"),
      read("tel"),
      base.consent,
      base.source,
    ],
  },
  exposant: {
    label: "Exposant",
    spreadsheetId: "COLLEZ_ICI_ID_CLASSEUR_EXPOSANTS",
    notifyEmail: "COLLEZ_ICI_EMAIL_EXPOSANTS",
    sheetName: "Exposants",
    headers: [
      "Date",
      "Référence",
      "Entreprise",
      "Secteur d’activité",
      "Contact, nom et fonction",
      "Email professionnel",
      "Type d’espace souhaité",
      "Message",
      "Consentement",
      "Source",
    ],
    widths: [140, 165, 220, 220, 220, 220, 190, 300, 120, 300],
    row: (base, read) => [
      base.dateLabel,
      base.reference,
      read("entreprise"),
      read("secteur"),
      read("contact"),
      read("email"),
      read("stand"),
      read("message"),
      base.consent,
      base.source,
    ],
  },
  partenaire: {
    label: "Partenaire fondateur",
    spreadsheetId: "COLLEZ_ICI_ID_CLASSEUR_PARTENAIRES",
    notifyEmail: "COLLEZ_ICI_EMAIL_PARTENAIRES",
    sheetName: "Partenaires",
    headers: [
      "Date",
      "Référence",
      "Entreprise",
      "Nom du responsable",
      "Fonction",
      "Email",
      "Téléphone",
      "Message",
      "Consentement",
      "Source",
    ],
    widths: [140, 165, 220, 190, 190, 220, 150, 300, 120, 300],
    row: (base, read) => [
      base.dateLabel,
      base.reference,
      read("entreprise"),
      read("responsable"),
      read("fonction"),
      read("email"),
      read("tel"),
      read("message"),
      base.consent,
      base.source,
    ],
  },
}

/**
 * Permet de vérifier rapidement dans un navigateur que le Web App répond.
 */
function doGet() {
  const forms = Object.keys(FORM_CONFIGS).map((type) => {
    const form = FORM_CONFIGS[type]
    return {
      type,
      label: form.label,
      spreadsheetConfigured: isConfigured(form.spreadsheetId),
      emailConfigured: isEmail(form.notifyEmail),
    }
  })
  const configured = forms.every(
    (form) => form.spreadsheetConfigured && form.emailConfigured,
  )

  return jsonResponse({
    ok: true,
    service: `${CONFIG.SITE_NAME} — demandes`,
    configured,
    forms,
    message: configured
      ? "Service actif."
      : "Service actif, mais un ou plusieurs classeurs ou emails ne sont pas configurés.",
  })
}

/**
 * Reçoit les demandes du site.
 *
 * Le client envoie un POST en text/plain pour rester une « simple request »
 * et éviter le préflight OPTIONS, que les Web Apps Apps Script ne gèrent pas.
 */
function doPost(e) {
  const lock = LockService.getScriptLock()
  let locked = false

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Corps de requête manquant." })
    }

    let payload
    try {
      payload = JSON.parse(e.postData.contents)
    } catch (parseError) {
      return jsonResponse({ ok: false, error: "JSON invalide." })
    }

    if (!payload || payload.token !== CONFIG.SHARED_TOKEN) {
      return jsonResponse({ ok: false, error: "Jeton invalide." })
    }

    if (payload.honeypot) {
      return jsonResponse({ ok: false, error: "Demande refusée." })
    }

    const type = String(payload.type || "").trim()
    const fields = Array.isArray(payload.fields) ? payload.fields : []

    if (!type || fields.length === 0) {
      return jsonResponse({ ok: false, error: "Demande incomplète." })
    }

    if (!Object.prototype.hasOwnProperty.call(FORM_CONFIGS, type)) {
      return jsonResponse({ ok: false, error: "Type de demande inconnu." })
    }

    const form = FORM_CONFIGS[type]
    if (!isConfigured(form.spreadsheetId) || !isEmail(form.notifyEmail)) {
      console.error(`Configuration incomplète pour le formulaire : ${type}`)
      return jsonResponse({
        ok: false,
        error: "Ce formulaire n’est pas encore configuré.",
      })
    }

    const typeLabel = form.label
    const email = getField(fields, "email")
    const phone = getField(fields, "tel")
    const name =
      getField(fields, "nom") ||
      getField(fields, "contact") ||
      getField(fields, "responsable") ||
      getField(fields, "entreprise") ||
      "Contact"
    const reference = createReference(type)
    const dateLabel = Utilities.formatDate(
      new Date(),
      CONFIG.TIMEZONE,
      "dd/MM/yyyy HH:mm",
    )
    const details = fields
      .filter(
        (field) =>
          field &&
          field.value !== undefined &&
          field.value !== null &&
          String(field.value).trim() !== "",
      )
      .map(
        (field) =>
          `${String(field.label || field.key || "Champ")} : ${String(
            field.value,
          ).trim()}`,
      )
      .join("\n")

    const row = form.row(
      {
        dateLabel,
        reference,
        consent: payload.consent === true ? "Oui" : "Non",
        source: String(payload.source || ""),
      },
      (key) => getField(fields, key),
    )

    lock.waitLock(15000)
    locked = true
    const sheet = getSheet(type)
    sheet.appendRow(row)
    lock.releaseLock()
    locked = false

    let emailSent = false
    try {
      const mailOptions = {
        to: form.notifyEmail,
        subject: `[${CONFIG.SITE_NAME}] ${typeLabel} — ${name}`,
        htmlBody: buildEmailHtml({
          typeLabel,
          reference,
          dateLabel,
          fields,
          consent: payload.consent === true,
          source: String(payload.source || ""),
        }),
        body: buildEmailText({
          typeLabel,
          reference,
          dateLabel,
          name,
          email,
          phone,
          details,
          consent: payload.consent === true,
          source: String(payload.source || ""),
        }),
        name: `Site ${CONFIG.SITE_NAME}`,
      }

      if (isEmail(email)) {
        mailOptions.replyTo = email
      }

      MailApp.sendEmail(mailOptions)
      emailSent = true
    } catch (mailError) {
      console.error(`Erreur email : ${mailError}`)
    }

    return jsonResponse({
      ok: true,
      reference,
      emailSent,
    })
  } catch (error) {
    console.error(`Erreur doPost : ${error}`)
    return jsonResponse({
      ok: false,
      error: "Erreur serveur. Réessayez ou contactez-nous sur WhatsApp.",
    })
  } finally {
    if (locked) {
      try {
        lock.releaseLock()
      } catch (releaseError) {
        console.error(`Erreur libération du verrou : ${releaseError}`)
      }
    }
  }
}

/**
 * À lancer une fois depuis l'éditeur Apps Script pour créer/vérifier les trois
 * classeurs et envoyer un email de test à chaque adresse. Google demandera
 * l'autorisation au premier lancement.
 */
function testConfiguration() {
  const sheets = setupSheets()

  sheets.forEach((entry) => {
    MailApp.sendEmail({
      to: entry.notifyEmail,
      subject: `[${CONFIG.SITE_NAME}] Test — ${entry.label}`,
      body: [
        "La configuration Google Sheets + email fonctionne.",
        "",
        `Formulaire : ${entry.label}`,
        `Classeur : ${entry.spreadsheet}`,
        `Onglet : ${entry.sheet}`,
        `Référence de test : ${createReference(entry.type)}`,
      ].join("\n"),
    })

    Logger.log(
      `${entry.label} → ${entry.notifyEmail} (${entry.spreadsheet} / ${entry.sheet})`,
    )
  })

  Logger.log(
    "Test de configuration terminé : un email a été envoyé pour chaque formulaire.",
  )
}

function setupSheets() {
  const types = Object.keys(FORM_CONFIGS)
  types.forEach((type) => assertFormConfig(type))

  return types.map((type) => {
    const form = FORM_CONFIGS[type]
    const sheet = getSheet(type)
    return {
      type,
      label: form.label,
      notifyEmail: form.notifyEmail,
      spreadsheet: sheet.getParent().getName(),
      sheet: sheet.getName(),
    }
  })
}

function getSheet(type) {
  const form = FORM_CONFIGS[type]

  if (!form) {
    throw new Error(`Type de demande inconnu : ${type}.`)
  }

  assertSpreadsheetConfig(type)

  const spreadsheet = SpreadsheetApp.openById(form.spreadsheetId)
  let sheet = spreadsheet.getSheetByName(form.sheetName)

  if (!sheet) {
    sheet = spreadsheet.insertSheet(form.sheetName)
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(form.headers)

    const headerRange = sheet.getRange(1, 1, 1, form.headers.length)
    headerRange.setFontWeight("bold")
    headerRange.setBackground("#0C4D25")
    headerRange.setFontColor("#FFFFFF")
    sheet.setFrozenRows(1)
    form.widths.forEach((width, index) => {
      sheet.setColumnWidth(index + 1, width)
    })
  }

  return sheet
}

function assertFormConfig(type) {
  assertSpreadsheetConfig(type)
  const form = FORM_CONFIGS[type]

  if (!isEmail(form.notifyEmail)) {
    throw new Error(
      `NOTIFY_EMAIL manquant ou invalide pour ${form.label} : remplacez COLLEZ_ICI_EMAIL_... par une adresse email réelle.`,
    )
  }
}

function assertSpreadsheetConfig(type) {
  const form = FORM_CONFIGS[type]

  if (!form) {
    throw new Error(`Type de demande inconnu : ${type}.`)
  }

  if (!isConfigured(form.spreadsheetId)) {
    throw new Error(
      `SPREADSHEET_ID manquant pour ${form.label} : remplacez COLLEZ_ICI_ID_CLASSEUR_... par l'identifiant du classeur.`,
    )
  }
}

function createReference(type) {
  const prefixes = {
    visiteur: "VIS",
    exposant: "EXP",
    partenaire: "PAR",
  }
  const prefix = prefixes[type] || "DEM"
  const date = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, "yyMMdd")
  const suffix = Utilities.getUuid().replace(/-/g, "").slice(0, 4).toUpperCase()

  return `BPNE-${prefix}-${date}-${suffix}`
}

function getField(fields, key) {
  for (let index = 0; index < fields.length; index += 1) {
    const field = fields[index]
    if (field && field.key === key) {
      return String(field.value === undefined || field.value === null ? "" : field.value).trim()
    }
  }

  return ""
}

function isConfigured(value) {
  return Boolean(value) && String(value).indexOf("COLLEZ_ICI") !== 0
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || ""))
}

function buildEmailText({
  typeLabel,
  reference,
  dateLabel,
  name,
  email,
  phone,
  details,
  consent,
  source,
}) {
  return [
    `Nouvelle demande — ${CONFIG.SITE_NAME}`,
    "",
    `Type : ${typeLabel}`,
    `Référence : ${reference}`,
    `Date : ${dateLabel}`,
    `Nom / contact : ${name}`,
    `Email : ${email || "—"}`,
    `Téléphone : ${phone || "—"}`,
    `Consentement : ${consent ? "Oui" : "Non"}`,
    "",
    details || "Aucun détail complémentaire.",
    "",
    `Source : ${source || "—"}`,
  ].join("\n")
}

function buildEmailHtml({
  typeLabel,
  reference,
  dateLabel,
  fields,
  consent,
  source,
}) {
  const rows = fields
    .filter(
      (field) =>
        field &&
        field.value !== undefined &&
        field.value !== null &&
        String(field.value).trim() !== "",
    )
    .map(
      (field) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e1d8;color:#5b625e;font-size:13px;vertical-align:top;white-space:nowrap;">${escapeHtml(
            field.label || field.key || "Champ",
          )}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e1d8;color:#010c06;font-size:14px;">${escapeHtml(
            field.value,
          )}</td>
        </tr>`,
    )
    .join("")

  return `<div style="margin:0;padding:24px;background:#faf8f2;font-family:Arial,Helvetica,sans-serif;color:#010c06;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border-top:4px solid #ba9d63;padding:28px;">
      <h1 style="margin:0 0 4px;font-size:22px;font-weight:600;">Nouvelle demande — ${escapeHtml(
        CONFIG.SITE_NAME,
      )}</h1>
      <p style="margin:0 0 20px;color:#5b625e;font-size:14px;">
        <strong style="color:#0c4d25;">${escapeHtml(typeLabel)}</strong><br />
        Référence : ${escapeHtml(reference)}<br />
        Date : ${escapeHtml(dateLabel)}
      </p>
      <table style="width:100%;border-collapse:collapse;">${rows}</table>
      <p style="margin:20px 0 0;color:#5b625e;font-size:13px;">
        Consentement loi 09-08 : <strong>${consent ? "Oui" : "Non"}</strong><br />
        Source : ${escapeHtml(source || "—")}
      </p>
      <p style="margin:20px 0 0;color:#5b625e;font-size:12px;">
        Répondez directement à cet email pour contacter le demandeur lorsque son adresse email est renseignée.
      </p>
    </div>
  </div>`
}

function escapeHtml(value) {
  return String(value === undefined || value === null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
