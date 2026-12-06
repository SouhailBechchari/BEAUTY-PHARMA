/**
 * BPNE 2027 — réception des demandes du site
 *
 * Ce script est prévu pour être collé dans un Google Apps Script lié à une
 * Google Sheet, puis déployé en Web App.
 *
 * À personnaliser avant le premier test :
 *   1. SPREADSHEET_ID : l'identifiant de la Google Sheet.
 *   2. NOTIFY_EMAIL : l'adresse qui reçoit la notification.
 *   3. SHARED_TOKEN : un jeton aléatoire, identique à VITE_LEADS_TOKEN
 *      dans le fichier .env.local du site.
 *
 * Voir INTEGRATIONS.md pour la procédure complète.
 */

const CONFIG = {
  NOTIFY_EMAIL: "souhailbechchari@gmail.com",
  SPREADSHEET_ID: "COLLEZ_ICI_L_ID_DE_LA_FEUILLE",
  SHEET_NAME: "Demandes",
  SHARED_TOKEN: "bpne-2027-leads",
  SITE_NAME: "BPNE 2027",
  TIMEZONE: "Africa/Casablanca",
}

const HEADERS = [
  "Date",
  "Référence",
  "Type",
  "Nom / contact",
  "Profession",
  "Établissement / entreprise",
  "Secteur",
  "Fonction",
  "Email",
  "Téléphone",
  "Type d’espace",
  "Message",
  "Consentement",
  "Source",
  "Détails",
]

/**
 * Permet de vérifier rapidement dans un navigateur que le Web App répond.
 */
function doGet() {
  const configured =
    Boolean(CONFIG.SPREADSHEET_ID) &&
    CONFIG.SPREADSHEET_ID.indexOf("COLLEZ_ICI") !== 0

  return jsonResponse({
    ok: true,
    service: `${CONFIG.SITE_NAME} — demandes`,
    configured,
    message: configured
      ? "Service actif."
      : "Service actif, mais SPREADSHEET_ID n’est pas encore configuré.",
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

    const typeLabel = String(payload.typeLabel || type).trim()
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

    const row = [
      dateLabel,
      reference,
      typeLabel,
      name,
      getField(fields, "profession"),
      getField(fields, "etablissement") || getField(fields, "entreprise"),
      getField(fields, "secteur"),
      getField(fields, "fonction"),
      email,
      phone,
      getField(fields, "stand"),
      getField(fields, "message"),
      payload.consent === true ? "Oui" : "Non",
      String(payload.source || ""),
      details,
    ]

    lock.waitLock(15000)
    locked = true
    const sheet = getSheet()
    sheet.appendRow(row)
    lock.releaseLock()
    locked = false

    let emailSent = false
    try {
      const mailOptions = {
        to: CONFIG.NOTIFY_EMAIL,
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
 * À lancer une fois depuis l'éditeur Apps Script pour vérifier la feuille
 * et l'envoi d'email. Google demandera l'autorisation au premier lancement.
 */
function testConfiguration() {
  const sheet = getSheet()
  Logger.log(
    `Feuille connectée : ${sheet.getParent().getName()} / ${sheet.getName()}`,
  )

  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    subject: `[${CONFIG.SITE_NAME}] Test de configuration`,
    body: [
      "La configuration Google Sheets + email fonctionne.",
      "",
      `Feuille : ${sheet.getName()}`,
      `Référence de test : ${createReference("visiteur")}`,
    ].join("\n"),
  })

  Logger.log(`Email de test envoyé à ${CONFIG.NOTIFY_EMAIL}`)
}

function getSheet() {
  if (
    !CONFIG.SPREADSHEET_ID ||
    CONFIG.SPREADSHEET_ID.indexOf("COLLEZ_ICI") === 0
  ) {
    throw new Error(
      "SPREADSHEET_ID non configuré : remplacez COLLEZ_ICI_L_ID_DE_LA_FEUILLE par l'identifiant de votre Google Sheet.",
    )
  }

  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
  let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME)

  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME)
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS)

    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length)
    headerRange.setFontWeight("bold")
    headerRange.setBackground("#0C4D25")
    headerRange.setFontColor("#FFFFFF")
    sheet.setFrozenRows(1)
    sheet.setColumnWidth(1, 140)
    sheet.setColumnWidth(2, 165)
    sheet.setColumnWidth(3, 140)
    sheet.setColumnWidth(4, 190)
    sheet.setColumnWidth(9, 220)
    sheet.setColumnWidth(10, 150)
    sheet.setColumnWidth(12, 280)
    sheet.setColumnWidth(15, 400)
  }

  return sheet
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
