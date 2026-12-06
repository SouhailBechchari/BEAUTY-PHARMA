# Intégrations du formulaire — BPNE 2027

Le formulaire d’inscription envoie chaque demande vers trois canaux :

1. **Google Sheets** : une ligne est ajoutée dans l’onglet correspondant au
   parcours : **Visiteurs**, **Exposants** ou **Partenaires**.
2. **Notification email** : un email récapitulatif est envoyé à l’organisation.
3. **WhatsApp** : après l’enregistrement, le site ouvre une conversation avec le
   numéro WhatsApp de l’organisation et un message prérempli.

> **À savoir sur WhatsApp.** Le site ouvre `wa.me` avec le message déjà rempli.
> Le visiteur doit encore appuyer sur **Envoyer** dans WhatsApp. L’envoi
> entièrement automatique nécessiterait l’API WhatsApp Business (Meta) et un
> serveur, ce qui n’est pas le cas ici.

## Fonctionnement

```text
Navigateur
  └─ POST vers Google Apps Script (Web App)
       ├─ ajout d’une ligne dans l’onglet Visiteurs, Exposants ou Partenaires
       └─ envoi d’un email de notification

Navigateur
  └─ ouverture de WhatsApp avec le message prérempli
```

Le code du formulaire est dans :

- `src/lib/leads.ts` : construction de la demande, appel du Web App, lien WhatsApp.
- `src/components/RegistrationModal.tsx` : validation, états d’envoi, succès et
  erreurs, ouverture de WhatsApp.
- `integrations/google-apps-script.gs` : script Google Sheets + email.
- `.env.example` : modèle de configuration locale.

## 1. Créer la Google Sheet

1. Créez une Google Sheet, par exemple **« BPNE 2027 — Demandes »**.
2. Ouvrez-la et notez l’identifiant présent dans l’URL :

```text
https://docs.google.com/spreadsheets/d/ID_DE_LA_FEUILLE/edit
```

L’identifiant est la partie entre `/d/` et `/edit`.

Les trois onglets sont des feuilles du même classeur. Le script les crée
automatiquement au premier envoi, ou immédiatement si vous lancez
`setupSheets()` / `testConfiguration()` (étape 4). Chaque onglet possède ses
propres colonnes, adaptées au formulaire :

| Onglet | Champs principaux |
|---|---|
| **Visiteurs** | Nom et prénom, profession, établissement, email, téléphone |
| **Exposants** | Entreprise, secteur, contact, email, type d’espace, message |
| **Partenaires** | Entreprise, responsable, fonction, email, téléphone, message |

Chaque ligne contient aussi la date, la référence, le consentement et la source
de la demande.

> Si un ancien onglet **Demandes** existe, il n’est plus alimenté. Vérifiez son
> contenu avant de le supprimer.

## 2. Coller le script Apps Script

1. Dans la Google Sheet : **Extensions → Apps Script**.
2. Supprimez le contenu par défaut de `Code.gs`.
3. Copiez tout le contenu de `integrations/google-apps-script.gs` et collez-le.
4. Enregistrez le projet.

## 3. Configurer le script

En haut du fichier, modifiez le bloc `CONFIG` :

```js
const CONFIG = {
  NOTIFY_EMAIL: "souhailbechchari@gmail.com",
  SPREADSHEET_ID: "COLLEZ_ICI_L_ID_DE_LA_FEUILLE",
  SHARED_TOKEN: "bpne-2027-leads",
  SITE_NAME: "BPNE 2027",
  TIMEZONE: "Africa/Casablanca",
}
```

- `SPREADSHEET_ID` : remplacez la valeur par l’identifiant noté à l’étape 1.
- `NOTIFY_EMAIL` : adresse qui reçoit les notifications. Elle est déjà réglée
  sur `souhailbechchari@gmail.com`.
- `SHARED_TOKEN` : jeton anti-spam. Changez-le si vous le souhaitez, puis
  reportez exactement la même valeur dans `VITE_LEADS_TOKEN` côté site.

Les noms d’onglets et leurs colonnes sont définis dans `SHEET_CONFIGS`, juste
après `CONFIG`. Vous pouvez personnaliser les noms, mais conservez trois entrées
distinctes (`visiteur`, `exposant`, `partenaire`) et des noms d’onglet uniques.

## 4. Tester la configuration

1. Dans l’éditeur Apps Script, choisissez la fonction `testConfiguration`.
2. Cliquez sur **Exécuter**.
3. Autorisez le script à accéder à Google Sheets et à Gmail si Google le demande.
4. Vérifiez que les trois onglets **Visiteurs**, **Exposants** et
   **Partenaires** ont bien été créés avec leurs en-têtes.
5. Vérifiez que l’email de test arrive dans la boîte `NOTIFY_EMAIL`.

En cas d’erreur, ouvrez **Exécutions** dans la barre latérale d’Apps Script pour
lire le message détaillé.

## 5. Déployer le Web App

1. Dans Apps Script : **Déployer → Nouveau déploiement**.
2. Type : **Application web**.
3. Description : par exemple `BPNE 2027 — formulaire v1`.
4. **Exécuter en tant que** : `Moi`.
5. **Qui a accès** : `Tout le monde`.
6. Cliquez sur **Déployer**, puis copiez l’URL qui se termine par `/exec`.

Cette URL ressemble à :

```text
https://script.google.com/macros/s/XXXXXXXXXXXX/exec
```

> Si vous modifiez le script plus tard, créez une **nouvelle version du
> déploiement** (Déployer → Gérer les déploiements → Modifier → Nouvelle
> version). L’URL `/exec` peut rester la même.

## 6. Configurer le site

Créez un fichier `.env.local` à la racine du projet (il est ignoré par Git) :

```env
VITE_WHATSAPP_NUMBER=212659871500
VITE_LEADS_ENDPOINT=https://script.google.com/macros/s/XXXXXXXXXXXX/exec
VITE_LEADS_TOKEN=bpne-2027-leads
```

- `VITE_WHATSAPP_NUMBER` : numéro au format international, sans espaces ni
  signe `+` (les chiffres suffisent). La valeur par défaut est déjà
  `212659871500`.
- `VITE_LEADS_ENDPOINT` : URL `/exec` copiée à l’étape 5.
- `VITE_LEADS_TOKEN` : même valeur que `CONFIG.SHARED_TOKEN`.

Redémarrez ensuite le serveur de développement :

```bash
npm run dev
```

Pour la production, ajoutez ces trois variables dans les réglages de la
plateforme d’hébergement (Vercel, Netlify, GitHub Actions, etc.), puis relancez
le build :

```bash
npm run build
```

## 7. Tester de bout en bout

1. Ouvrez le site et soumettez une demande depuis chaque parcours
   (**Visiteur**, **Exposant**, **Partenaire fondateur**).
2. Vérifiez l’apparition de la référence (`BPNE-VIS-…`, `BPNE-EXP-…`,
   `BPNE-PAR-…`).
3. Vérifiez que l’onglet WhatsApp s’ouvre avec le message prérempli.
4. Vérifiez la nouvelle ligne dans l’onglet correspondant : **Visiteurs**,
   **Exposants** ou **Partenaires**.
5. Vérifiez l’email de notification.
6. Testez avec un bloqueur de pop-ups : le bouton **Continuer sur WhatsApp**
   doit rester disponible sur l’écran de succès.

## Dépannage

| Message / symptôme | Cause probable | Solution |
|---|---|---|
| « L’envoi automatique n’est pas encore activé » | `VITE_LEADS_ENDPOINT` absent | Renseignez `.env.local` et redémarrez le serveur. |
| « Jeton invalide » | `VITE_LEADS_TOKEN` différent de `SHARED_TOKEN` | Alignez les deux valeurs. |
| « Erreur serveur » | Classeur, onglet ou script mal configuré | Vérifiez `SPREADSHEET_ID`, les autorisations et les journaux d’exécution. |
| Erreur CORS dans la console | Le POST est envoyé en `application/json` | Gardez `text/plain;charset=utf-8` dans `src/lib/leads.ts`. |
| L’email n’arrive pas | Spam, quota Gmail ou erreur `MailApp` | Vérifiez les spams et les journaux Apps Script. |
| WhatsApp ne s’ouvre pas | Bloqueur de pop-ups | Utilisez le bouton sur l’écran de succès. |
| Les onglets Visiteurs / Exposants / Partenaires sont absents | `testConfiguration` n’a pas encore été lancé | Lancez `testConfiguration` ou soumettez une première demande. |
| Ligne absente ou onglet non mis à jour | Déploiement non autorisé en « Tout le monde » ou mauvais classeur | Redéployez avec « Qui a accès : Tout le monde » et vérifiez `SPREADSHEET_ID`. |

## Sécurité et limites

- Le jeton `VITE_LEADS_TOKEN` est visible dans le JavaScript du site. Ce n’est
  pas un secret : il sert seulement à filtrer les robots les plus simples.
  Changez-le avant la mise en ligne.
- Le script contient un champ piège (`site_web`) qui rejette les soumissions
  automatisées basiques.
- Le Web App doit être accessible à **Tout le monde**, sinon les visiteurs non
  connectés ne peuvent pas envoyer de demande.
- `MailApp` a des quotas quotidiens (environ 100 emails/jour avec un compte
  Gmail standard, 1 500 avec Google Workspace). Pour un volume important,
  prévoyez un backend ou un service d’emailing.
- Les données personnelles sont traitées conformément à la mention de
  consentement (loi 09-08). La Google Sheet doit rester privée et être
  accessible uniquement aux personnes habilitées.
- Pour un volume élevé ou beaucoup de spam, ajoutez un CAPTCHA et/ou remplacez
  Apps Script par un backend avec une vraie clé serveur. Pour envoyer les
  messages WhatsApp automatiquement, utilisez l’API WhatsApp Business.
