/**
 * Internationalisation du passeport public.
 *
 * Le passeport peut s'afficher en francais ou en anglais. La langue par
 * defaut d'une marque vit dans son theme (`default_locale`) ; le visiteur
 * peut en changer via le selecteur en haut de page (parametre `?lang=`).
 *
 * Deux niveaux de traduction :
 *  - l'habillage (ce fichier) : titres de sections, libelles, boutons ;
 *  - le contenu de chaque piece : stocke dans `public_data.i18n.en`, avec
 *    repli sur la version de base si une traduction manque (voir
 *    `localizedPublicData`).
 */

export type Locale = 'fr' | 'en'
export const LOCALES: Locale[] = ['fr', 'en']

/** Normalise une entree libre (parametre d'URL, colonne jsonb) en langue sure. */
export function resolveLocale(raw: unknown, fallback: Locale = 'fr'): Locale {
  return raw === 'en' || raw === 'fr' ? (raw as Locale) : fallback
}

/** Code BCP-47 pour `toLocaleDateString`. */
export function dateLocale(locale: Locale): string {
  return locale === 'en' ? 'en-GB' : 'fr-FR'
}

type UIStrings = {
  productPassport: string
  myWardrobe: string
  digitalPassport: string
  id: string
  brand: string
  model: string
  serial: string
  status: string
  authentic: string
  information: string
  certifiedBlockchain: string
  network: string
  tokenId: string
  owner: string
  certifiedOn: string
  viewTransaction: string
  viewNft: string
  blockchainPending: string
  poweredBy: string
  addToWardrobe: string
  adding: string
  addedToWardrobe: string
  seeMyWardrobe: string
}

export const UI: Record<Locale, UIStrings> = {
  fr: {
    productPassport: 'Passeport Produit',
    myWardrobe: 'Mon dressing',
    digitalPassport: 'Passeport numérique',
    id: 'ID Connexshion',
    brand: 'Marque',
    model: 'Modèle',
    serial: 'N° de série',
    status: 'Statut',
    authentic: 'Authentique',
    information: 'Informations',
    certifiedBlockchain: 'Certifié Blockchain',
    network: 'Réseau',
    tokenId: 'Token ID',
    owner: 'Propriétaire',
    certifiedOn: 'Certifié le',
    viewTransaction: 'Voir la transaction ↗',
    viewNft: 'Voir le NFT ↗',
    blockchainPending: 'Certification blockchain en attente',
    poweredBy: 'Powered by Connexshion NFC',
    addToWardrobe: '+ Ajouter à mon dressing',
    adding: 'Ajout en cours...',
    addedToWardrobe: '✓ Ajouté à votre dressing',
    seeMyWardrobe: 'Voir mon dressing →',
  },
  en: {
    productPassport: 'Product Passport',
    myWardrobe: 'My Wardrobe',
    digitalPassport: 'Digital Passport',
    id: 'Connexshion ID',
    brand: 'Brand',
    model: 'Model',
    serial: 'Serial number',
    status: 'Status',
    authentic: 'Authentic',
    information: 'Information',
    certifiedBlockchain: 'Blockchain Certified',
    network: 'Network',
    tokenId: 'Token ID',
    owner: 'Owner',
    certifiedOn: 'Certified on',
    viewTransaction: 'View transaction ↗',
    viewNft: 'View NFT ↗',
    blockchainPending: 'Blockchain certification pending',
    poweredBy: 'Powered by Connexshion NFC',
    addToWardrobe: '+ Add to my wardrobe',
    adding: 'Adding...',
    addedToWardrobe: '✓ Added to your wardrobe',
    seeMyWardrobe: 'See my wardrobe →',
  },
}

type Story = {
  headline?: string
  intro?: string
  steps?: { title: string; detail: string }[]
}

/**
 * Renvoie les donnees publiques dans la langue demandee.
 *
 * La version de base (francais pour Jadesiign) est toujours presente. La
 * traduction vit dans `public_data.i18n.<locale>` ; chaque champ traduit
 * remplace sa version de base, et tout champ manquant retombe sur la base,
 * afin qu'une traduction incomplete n'affiche jamais de vide.
 */
export function localizedPublicData(
  publicData: Record<string, any> | null | undefined,
  locale: Locale,
): Record<string, any> {
  const base = (publicData ?? {}) as Record<string, any>
  if (locale === 'fr') return base
  const i18n = (base.i18n ?? {}) as Record<string, any>
  const override = (i18n[locale] ?? {}) as Record<string, any>

  const merged: Record<string, any> = { ...base }
  for (const [key, value] of Object.entries(override)) {
    if (key === 'story') continue
    if (value !== null && value !== undefined && value !== '') merged[key] = value
  }

  // Le recit est structure : on le fusionne champ par champ.
  const baseStory = (base.story ?? {}) as Story
  const overStory = (override.story ?? {}) as Story
  if (baseStory || overStory) {
    merged.story = {
      headline: overStory.headline || baseStory.headline || '',
      intro: overStory.intro || baseStory.intro || '',
      steps:
        Array.isArray(overStory.steps) && overStory.steps.length > 0
          ? overStory.steps
          : baseStory.steps || [],
    }
  }
  return merged
}
