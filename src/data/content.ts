export const brand = {
  nom1: "BEAUTY PHARMA",
  nom2: "NUTRI EXPO",
  annee: "2027",
  signature: ["BEAUTY", "HEALTH", "INNOVATION"],
  dateLongue: "23 janvier 2027",
  dateCourte: "23 JANVIER 2027",
  debutISO: "2027-01-23T00:00:00+01:00",
  accroche: "Là où la beauté rencontre la science, la santé et la longévité.",
  sousTitre:
    "Le rendez-vous BtoB de la dermocosmétique, de la nutraceutique, de la longévité et de l’innovation en santé.",
  lieu: "Centre Culturel du Sacré-Cœur, Casablanca",
} as const

export const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "evenement", label: "L’événement" },
  { id: "univers", label: "Les univers" },
  { id: "programme", label: "Programme" },
  { id: "exposants", label: "Exposants" },
  { id: "partenaires", label: "Partenaires" },
  { id: "infos", label: "Infos pratiques" },
] as const

export type SectionId = (typeof navItems)[number]["id"]

export const images = {
  hero: "/images/hero-cover.jpg",
  medaillon: "/images/medaillon-bpne.png",
  signature: "/images/signature-bpne.png",
  carteVisiteur: "/images/carte-visiteur.jpg",
  carteExposant: "/images/carte-exposant.jpg",
  cartePartenaire: "/images/carte-partenaire.jpg",
  peau: "/images/event-peau.jpg",
  capsules: "/images/event-capsules.jpg",
  labo: "/images/exposants-labo.jpg",
  facade: "/images/venue-facade.jpg",
  facadeFront: "/images/venue-facade-front.jpg",
  nef: "/images/venue-nef.jpg",
  vitrail: "/images/venue-vitrail.jpg",
} as const

export const univers = [
  {
    id: "beauty",
    index: "01",
    titre: "Beauty",
    sous: "La science au service de la peau",
    texte: "Dermocosmétique, santé cutanée, innovation cosmétique.",
    img: "/images/univers-beauty.jpg",
    accent: "#9FD3BC",
  },
  {
    id: "nutrition",
    index: "02",
    titre: "Nutrition",
    sous: "La beauté de l’intérieur",
    texte: "Nutraceutique, micronutrition et prévention.",
    img: "/images/univers-nutrition.jpg",
    accent: "#C9D6CC",
  },
  {
    id: "longevite",
    index: "03",
    titre: "Longévité",
    sous: "L’art de vieillir en bonne santé",
    texte: "Vieillissement en bonne santé, autonomie et qualité de vie.",
    img: "/images/univers-longevite.jpg",
    accent: "#D6C29A",
  },
  {
    id: "innovation",
    index: "04",
    titre: "Innovation",
    sous: "Les technologies prédictives",
    texte:
      "Intelligence artificielle, Beauty Tech, Health Tech et solutions digitales.",
    img: "/images/univers-innovation.jpg",
    accent: "#8FC3C4",
  },
] as const

export type RegistrationType = "visiteur" | "exposant" | "partenaire"

export const participantPaths = [
  {
    type: "visiteur" as const,
    numero: "01",
    titre: "Je viens en visiteur",
    texte:
      "Découvrir les innovations, rencontrer des professionnels, enrichir ses connaissances et développer son réseau.",
    points: [
      "Les innovations des quatre univers",
      "Tables rondes et workshops",
      "Rencontres avec laboratoires et experts",
    ],
    publics: "Dermatologues, médecins, pharmaciens, nutritionnistes",
    cta: "Je m’inscris",
    img: images.carteVisiteur,
    theme: "light" as const,
  },
  {
    type: "exposant" as const,
    numero: "02",
    titre: "J’expose mes solutions",
    texte:
      "Présenter vos solutions, rencontrer des professionnels qualifiés et développer de nouvelles opportunités commerciales.",
    points: [
      "Face-à-face avec prescripteurs et conseillers",
      "Visibilité au cœur de la Beauty Health",
      "Dossier exposant sur demande",
    ],
    publics: "Laboratoires, marques, Beauty Tech, distributeurs, startups",
    cta: "Exposer",
    img: images.carteExposant,
    theme: "emerald" as const,
  },
  {
    type: "partenaire" as const,
    numero: "03",
    titre: "Je deviens partenaire fondateur",
    texte:
      "Contribuer à la construction d’un écosystème BtoB Beauty Health et longévité au Maroc et en Afrique.",
    points: [
      "Statut de fondateur",
      "Visibilité institutionnelle",
      "Networking stratégique",
    ],
    publics: "Groupes, industriels, investisseurs, institutions",
    cta: "Devenir partenaire fondateur",
    img: images.cartePartenaire,
    theme: "night" as const,
  },
] as const

export const audience = [
  "Laboratoires pharmaceutiques et dermocosmétiques",
  "Nutraceutique et compléments alimentaires",
  "Dermatologues et médecins",
  "Pharmaciens",
  "Nutritionnistes et spécialistes de la prévention",
  "Beauty Tech, Health Tech et IA",
  "Distributeurs, industriels et investisseurs",
  "Partenaires institutionnels",
] as const

export const programmeAxes = [
  {
    numero: "01",
    titre: "Dermocosmétique",
    texte:
      "Les avancées de la science de la peau et l’évolution du conseil dermocosmétique.",
  },
  {
    numero: "02",
    titre: "Nutrition et nutraceutique",
    texte:
      "La place de la nutrition et des compléments dans la santé et la beauté.",
  },
  {
    numero: "03",
    titre: "Longévité",
    texte:
      "Les approches qui accompagnent un vieillissement en bonne santé.",
  },
  {
    numero: "04",
    titre: "Beauty Tech et IA",
    texte:
      "Ce que le digital et l’intelligence artificielle changent pour les professionnels.",
  },
  {
    numero: "05",
    titre: "Réglementation et innovation",
    texte:
      "Le cadre marocain et les conditions pour innover dans le secteur.",
  },
] as const

export const exhibitorPillars = [
  {
    titre: "Rencontrer",
    texte:
      "Prescripteurs et leaders d’opinion, pharmaciens et parapharmaciens, spécialistes de la nutrition.",
  },
  {
    titre: "Présenter",
    texte:
      "Vos solutions et innovations au cœur de la convergence Beauty Health.",
  },
  {
    titre: "Développer",
    texte:
      "De nouvelles opportunités commerciales au Maroc et en Afrique.",
  },
] as const

export const partnerBenefits = [
  {
    titre: "Le statut de partenaire fondateur",
    texte:
      "Une reconnaissance durable de votre rôle dans la naissance de la plateforme.",
  },
  {
    titre: "La visibilité institutionnelle",
    texte:
      "Une visibilité premium auprès de vos publics cibles, avant, pendant et après l’événement.",
  },
  {
    titre: "Le networking stratégique",
    texte:
      "Un accès privilégié aux acteurs clés de la beauté, de la santé et de la longévité.",
  },
  {
    titre: "Les opportunités de collaboration",
    texte:
      "Des échanges avec laboratoires, distributeurs, industriels et investisseurs.",
  },
  {
    titre: "La dynamique de l’écosystème",
    texte:
      "Une présence aux temps forts du programme et dans la construction des éditions à venir.",
  },
] as const

export const venue = {
  nom: "Centre Culturel du Sacré-Cœur",
  adresse: "Boulevard Rachidi, parc de la Ligue arabe, Casablanca",
  itineraire:
    "https://www.google.com/maps/dir/?api=1&destination=Centre%20Culturel%20du%20Sacr%C3%A9-C%C5%93ur%2C%20Casablanca",
  surTitre: "Un emblème de Casablanca",
  texte:
    "Silhouette blanche entre néo-gothique et Art déco, l’ancienne église du Sacré-Cœur est l’un des emblèmes architecturaux de Casablanca. Reconvertie en centre culturel, elle accueille désormais expositions, conférences et rencontres. Un cadre à la hauteur d’une plateforme qui veut réunir science, santé et beauté.",
  reperes: [
    {
      valeur: 1930,
      texte:
        "Début de la construction, sur les plans de l’architecte Paul Tournon.",
    },
    {
      valeur: 2023,
      texte:
        "Réouverture en centre culturel après huit ans de réhabilitation.",
    },
  ],
  credits:
    "Crédits photo : Centre Culturel du Sacré-Cœur, Abe Bingham, Flickr, CC BY 2.0 ; Sandra Cohen-Rose et Colin Rose, Wikimedia Commons, CC BY-SA 2.0.",
} as const

export const organiser = {
  nom: "EASYCOM",
  role: "Fondateur organisateur",
  adresse:
    "89 Bd Omar El Khayem, Résidence Prestige Salma RDC n°2, Casablanca",
  tel: "+212 522 25 77 33",
  telHref: "tel:+212522257733",
  email: "contact@easy-com.ma",
} as const

export const consentement =
  "J’accepte que mes données soient utilisées par EASYCOM pour traiter ma demande et m’informer sur Beauty Pharma Nutri Expo, conformément à la loi 09-08. Je peux exercer mes droits d’accès, de rectification et d’opposition à tout moment."

export type FieldConfig = {
  name: string
  label: string
  required?: boolean
  type?: "text" | "email" | "tel" | "select" | "textarea"
  autoComplete?: string
  options?: string[]
}

export type FormConfig = {
  onglet: string
  titre: string
  intro: string
  bouton: string
  succes: string
  champs: FieldConfig[]
}

export const registrationForms: Record<RegistrationType, FormConfig> = {
  visiteur: {
    onglet: "Visiteur",
    titre: "Inscription visiteur",
    intro: "Réservez votre accès à Beauty Pharma Nutri Expo 2027.",
    bouton: "Valider mon inscription",
    succes: "Demande d’inscription enregistrée",
    champs: [
      {
        name: "nom",
        label: "Nom et prénom",
        required: true,
        autoComplete: "name",
      },
      {
        name: "profession",
        label: "Profession",
        required: true,
        type: "select",
        options: [
          "Pharmacien(ne)",
          "Dermatologue",
          "Médecin",
          "Nutritionniste / diététicien(ne)",
          "Laboratoire / industrie",
          "Distribution",
          "Beauty Tech / Health Tech",
          "Investisseur",
          "Institution",
          "Autre",
        ],
      },
      {
        name: "etablissement",
        label: "Établissement ou entreprise",
        required: true,
        autoComplete: "organization",
      },
      {
        name: "email",
        label: "Email professionnel",
        required: true,
        type: "email",
        autoComplete: "email",
      },
      {
        name: "tel",
        label: "Téléphone",
        required: true,
        type: "tel",
        autoComplete: "tel",
      },
    ],
  },
  exposant: {
    onglet: "Exposant",
    titre: "Demande exposant",
    intro:
      "Notre équipe commerciale vous recontacte avec le dossier exposant.",
    bouton: "Envoyer ma demande exposant",
    succes: "Demande envoyée",
    champs: [
      {
        name: "entreprise",
        label: "Nom de l’entreprise",
        required: true,
        autoComplete: "organization",
      },
      {
        name: "secteur",
        label: "Secteur d’activité",
        required: true,
        type: "select",
        options: [
          "Dermocosmétique / cosmétique",
          "Nutraceutique / compléments alimentaires",
          "Longévité",
          "Beauty Tech / IA",
          "Distribution",
          "Startup",
          "Autre",
        ],
      },
      {
        name: "contact",
        label: "Contact, nom et fonction",
        required: true,
        autoComplete: "name",
      },
      {
        name: "email",
        label: "Email professionnel",
        required: true,
        type: "email",
        autoComplete: "email",
      },
      {
        name: "stand",
        label: "Type d’espace souhaité",
        required: true,
        type: "select",
        options: ["Stand", "Espace sur mesure", "Je souhaite être conseillé"],
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
      },
    ],
  },
  partenaire: {
    onglet: "Partenaire fondateur",
    titre: "Devenir partenaire fondateur",
    intro: "Échangeons sur votre place dans l’écosystème.",
    bouton: "Envoyer ma candidature",
    succes: "Candidature envoyée",
    champs: [
      {
        name: "entreprise",
        label: "Entreprise",
        required: true,
        autoComplete: "organization",
      },
      {
        name: "responsable",
        label: "Nom du responsable",
        required: true,
        autoComplete: "name",
      },
      {
        name: "fonction",
        label: "Fonction",
        required: true,
        autoComplete: "organization-title",
      },
      {
        name: "email",
        label: "Email",
        required: true,
        type: "email",
        autoComplete: "email",
      },
      {
        name: "tel",
        label: "Téléphone",
        required: true,
        type: "tel",
        autoComplete: "tel",
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
      },
    ],
  },
}
