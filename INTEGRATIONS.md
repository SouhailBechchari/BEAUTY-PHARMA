# Intégrations du formulaire — BPNE 2027

Le formulaire d’inscription envoie chaque demande vers trois canaux :

1. **Google Sheets** : chaque parcours possède son propre classeur Google
   Sheets : **Visiteurs**, **Exposants** ou **Partenaires**.
2. **Notification email** : chaque classeur possède sa propre adresse de
   notification. Une demande visiteur ne part que vers l’adresse visiteurs,
   etc.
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
       ├─ Visiteur   → classeur Visiteurs   + email Visiteurs
       ├─ Exposant   → classeur Exposants   + email Exposants
       └─ Partenaire → classeur Partenaires + email Partenaires

Navigateur
  └─ ouverture de WhatsApp avec le message prérempli
```

Le code du formulaire est dans :

- `src/lib/leads.ts` : construction de la demande, appel du Web App, lien WhatsApp.
- `src/components/RegistrationModal.tsx` : validation, états d’envoi, succès et
  erreurs, ouverture de WhatsApp.
- `integrations/google-apps-script.gs` : script Google Sheets + email, avec un
  classeur et une adresse de notification par formulaire.
- `.env.example` : modèle de configuration locale.

## 1. Créer les trois classeurs Google Sheets

1. Créez trois Google Sheets distincts, par exemple :
   - **BPNE 2027 — Visiteurs**
   - **BPNE 2027 — Exposants**
   - **BPNE 2027 — Partenaires**
2. Ouvrez chaque classeur et notez son identifiant présent dans l’URL :

```text
https://docs.google.com/spreadsheets/d/ID_DU_CLASSEUR/edit
```

L’identifiant est la partie entre `/d/` et `/edit`.

3. Préparez également les trois adresses email qui doivent recevoir les
   notifications :

| Formulaire | Clé dans le script | Classeur | Adresse de notification |
|---|---|---|---|
| Visiteur | `visiteur` | **BPNE 2027 — Visiteurs** | adresse dédiée visiteurs |
| Exposant | `exposant` | **BPNE 2027 — Exposants** | adresse dédiée exposants |
| Partenaire fondateur | `partenaire` | **BPNE 2027 — Partenaires** | adresse dédiée partenaires |

Chaque classeur reçoit un onglet unique, avec ses propres colonnes :

| Classeur | Onglet créé | Champs principaux |
|---|---|---|
| Visiteurs | **Visiteurs** | Nom et prénom, profession, établissement, email, téléphone |
| Exposants | **Exposants** | Entreprise, secteur, contact, email, type d’espace, message |
| Partenaires | **Partenaires** | Entreprise, responsable, fonction, email, téléphone, message |

Chaque ligne contient aussi la date, la référence, le consentement et la source
de la demande. L’onglet et les en-têtes sont créés automatiquement au premier
envoi, ou immédiatement en lançant `testConfiguration()`.

> L’ancien classeur unique et l’ancien onglet **Demandes** ne sont plus utilisés.

## 2. Coller le script Apps Script

1. Ouvrez [script.google.com](https://script.google.com) et créez un nouveau
   projet, ou ouvrez **Extensions → Apps Script** depuis l’un des classeurs.
2. Supprimez le contenu par défaut de `Code.gs`.
3. Copiez tout le contenu de `integrations/google-apps-script.gs` et collez-le.
4. Enregistrez le projet.

## 3. Configurer le script

Le script contient deux blocs à personnaliser.

### `CONFIG`

```js
const CONFIG = {
  SHARED_TOKEN: "bpne-2027-leads",
  SITE_NAME: "BPNE 2027",
  TIMEZONE: "Africa/Casablanca",
}
```

- `SHARED_TOKEN` : jeton anti-spam. Changez-le si vous le souhaitez, puis
  reportez exactement la même valeur dans `VITE_LEADS_TOKEN` côté site.

### `FORM_CONFIGS`

Chaque formulaire a son propre `spreadsheetId` et son propre `notifyEmail` :

```js
const FORM_CONFIGS = {
  visiteur: {
    spreadsheetId: "ID_DU_CLASSEUR_VISITEURS",
    notifyEmail: "email-visiteurs@exemple.com",
    // le reste est déjà configuré
  },
  exposant: {
    spreadsheetId: "ID_DU_CLASSEUR_EXPOSANTS",
    notifyEmail: "email-exposants@exemple.com",
  },
  partenaire: {
    spreadsheetId: "ID_DU_CLASSEUR_PARTENAIRES",
    notifyEmail: "email-partenaires@exemple.com",
  },
}
```

> Ne remplacez pas tout le bloc `FORM_CONFIGS` : modifiez uniquement les six
> valeurs `spreadsheetId` et `notifyEmail` dans le script fourni. Les propriétés
> `sheetName`, `headers`, `widths` et `row` sont déjà prêtes.

- `spreadsheetId` : identifiant du classeur noté à l’étape 1.
- `notifyEmail` : adresse qui reçoit les notifications de ce formulaire
  uniquement.
- Les anciennes clés globales `SPREADSHEET_ID` et `NOTIFY_EMAIL` n’existent plus.

## 4. Tester la configuration

1. Dans l’éditeur Apps Script, choisissez la fonction `testConfiguration`.
2. Cliquez sur **Exécuter**.
3. Autorisez le script à accéder à Google Sheets et à Gmail si Google le demande.
4. Vérifiez que l’onglet et les en-têtes ont bien été créés dans chacun des trois
   classeurs.
5. Vérifiez que **trois emails de test** arrivent, chacun à l’adresse
   `notifyEmail` de son formulaire.

En cas d’erreur, ouvrez **Exécutions** dans la barre latérale d’Apps Script pour
lire le message détaillé. Les erreurs les plus fréquentes sont un identifiant de
classeur encore remplacé par `COLLEZ_ICI...` ou une adresse email invalide.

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

Un seul Web App suffit : il reçoit les trois types de demande et les dispatche
vers le bon classeur et la bonne adresse email.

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
4. Vérifiez la nouvelle ligne dans le **bon classeur** :
   - Visiteur → **BPNE 2027 — Visiteurs**
   - Exposant → **BPNE 2027 — Exposants**
   - Partenaire → **BPNE 2027 — Partenaires**
5. Vérifiez que la notification arrive uniquement à l’adresse configurée pour
   ce formulaire.
6. Testez avec un bloqueur de pop-ups : le bouton **Continuer sur WhatsApp**
   doit rester disponible sur l’écran de succès.

## Dépannage

| Message / symptôme | Cause probable | Solution |
|---|---|---|
| « Ce formulaire n’est pas encore configuré » | `spreadsheetId` ou `notifyEmail` encore vide/placeholder | Renseignez les deux valeurs dans la bonne entrée de `FORM_CONFIGS`. |
| « L’envoi automatique n’est pas encore activé » | `VITE_LEADS_ENDPOINT` absent | Renseignez `.env.local` et redémarrez le serveur. |
| « Jeton invalide » | `VITE_LEADS_TOKEN` différent de `SHARED_TOKEN` | Alignez les deux valeurs. |
| « Erreur serveur » | Identifiant de classeur invalide, accès refusé ou script mal configuré | Vérifiez le `spreadsheetId` du formulaire concerné, les autorisations et les journaux d’exécution. |
| Erreur CORS dans la console | Le POST est envoyé en `application/json` | Gardez `text/plain;charset=utf-8` dans `src/lib/leads.ts`. |
| Aucun email de test | `notifyEmail` invalide, spam ou quota Gmail | Vérifiez l’adresse dans `FORM_CONFIGS`, les spams et les journaux Apps Script. |
| Email envoyé à la mauvaise adresse | `notifyEmail` placé dans la mauvaise entrée | Vérifiez les trois couples `visiteur` / `exposant` / `partenaire`. |
| WhatsApp ne s’ouvre pas | Bloqueur de pop-ups | Utilisez le bouton sur l’écran de succès. |
| Ligne absente ou classeur non mis à jour | Déploiement non autorisé en « Tout le monde » ou mauvais `spreadsheetId` | Redéployez avec « Qui a accès : Tout le monde » et vérifiez le classeur concerné. |
| Onglet absent dans un classeur | `testConfiguration` n’a pas encore été lancé | Lancez `testConfiguration` ou soumettez une première demande pour ce formulaire. |

## Sécurité et limites

- Le jeton `VITE_LEADS_TOKEN` est visible dans le JavaScript du site. Ce n’est
  pas un secret : il sert seulement à filtrer les robots les plus simples.
  Changez-le avant la mise en ligne.
- Le script contient un champ piège (`site_web`) qui rejette les soumissions
  automatisées basiques.
- Le Web App doit être accessible à **Tout le monde**, sinon les visiteurs non
  connectés ne peuvent pas envoyer de demande.
- Les trois classeurs doivent rester privés et être partagés uniquement avec les
  personnes habilitées. Chaque adresse `notifyEmail` ne reçoit que les demandes
  de son formulaire.
- `MailApp` a des quotas quotidiens (environ 100 emails/jour avec un compte
  Gmail standard, 1 500 avec Google Workspace), tous formulaires confondus. Pour
  un volume important, prévoyez un backend ou un service d’emailing.
- Les données personnelles sont traitées conformément à la mention de
  consentement (loi 09-08).
- Pour un volume élevé ou beaucoup de spam, ajoutez un CAPTCHA et/ou remplacez
  Apps Script par un backend avec une vraie clé serveur. Pour envoyer les
  messages WhatsApp automatiquement, utilisez l’API WhatsApp Business.
