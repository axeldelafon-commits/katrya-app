/**
 * Libelles du tableau "Informations" du passeport public.
 *
 * Sans ce dictionnaire, la page fabriquait l'intitule a partir du nom
 * technique du champ : "material_composition" devenait "Material Composition".
 * Des libelles anglais sur un passeport francais, devant une marque, font
 * inacheve. Un champ absent de cette table retombe sur l'ancien comportement
 * plutot que de disparaitre.
 */
const LABELS: Record<string, string> = {
  product_name: 'Modèle',
  brand: 'Marque',
  category: 'Catégorie',
  size: 'Taille',
  color: 'Couleur',
  material_composition: 'Composition',
  care_instructions: 'Entretien',
  country_of_manufacture: 'Pays de fabrication',
  authenticity_message: 'Authenticité',
  serial_number: 'N° de série',
  collection: 'Collection',
  season: 'Saison',
  made_by: 'Réalisé par',
  made_at: 'Lieu de fabrication',
  made_on: 'Date de réalisation',
}

const LABELS_EN: Record<string, string> = {
  product_name: 'Model',
  brand: 'Brand',
  category: 'Category',
  size: 'Size',
  color: 'Colour',
  material_composition: 'Composition',
  care_instructions: 'Care',
  country_of_manufacture: 'Country of manufacture',
  authenticity_message: 'Authenticity',
  serial_number: 'Serial number',
  collection: 'Collection',
  season: 'Season',
  made_by: 'Made by',
  made_at: 'Place of manufacture',
  made_on: 'Date of making',
}

/**
 * Champs deja affiches ailleurs sur la page, ou non affichables.
 * `i18n` porte les traductions : donnee de structure, jamais une ligne du
 * tableau.
 */
const HIDDEN = new Set(['main_image_url', 'story', 'brand', 'product_name', 'i18n', 'authenticity_message'])

export function passportFieldLabel(key: string, locale: 'fr' | 'en' = 'fr'): string {
  const table = locale === 'en' ? LABELS_EN : LABELS
  if (table[key]) return table[key]
  const spaced = key.replace(/_/g, ' ')
  return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}

export function isHiddenPassportField(key: string): boolean {
  return HIDDEN.has(key)
}
