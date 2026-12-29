/**
 * Vocabulaire canonique des categories produit.
 *
 * ATTENTION : ces valeurs ne sont pas cosmetiques. Le regroupement du dressing
 * (app/admin/users/[userId]/wardrobe/page.tsx) filtre sur ces chaines exactes.
 * Une categorie ecrite autrement -- "Haut", "T-Shirt", "Chaussures" -- cree un
 * produit qui n'apparait dans AUCUNE section du dressing, silencieusement.
 *
 * Toute nouvelle categorie doit donc etre ajoutee ici ET dans le regroupement.
 */
export const PRODUCT_CATEGORIES = [
  { value: 'tops', label: 'Haut (t-shirt, chemise, pull)', labelEn: 'Top (t-shirt, shirt, knit)' },
  { value: 'bottoms', label: 'Bas (pantalon, jean, short)', labelEn: 'Bottoms (trousers, jeans, shorts)' },
  { value: 'outerwear', label: 'Veste / manteau', labelEn: 'Jacket / coat' },
  { value: 'dresses', label: 'Robe', labelEn: 'Dress' },
  { value: 'full-body', label: 'Piece complete (combinaison)', labelEn: 'Full piece (jumpsuit)' },
  { value: 'shoes', label: 'Chaussures', labelEn: 'Shoes' },
  { value: 'bags', label: 'Sac / maroquinerie', labelEn: 'Bag / leather goods' },
  { value: 'accessories', label: 'Accessoire', labelEn: 'Accessory' },
  { value: 'hats', label: 'Chapeau / casquette', labelEn: 'Hat / cap' },
  { value: 'jewelry', label: 'Bijou', labelEn: 'Jewellery' },
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]['value']

export const PRODUCT_CATEGORY_VALUES = PRODUCT_CATEGORIES.map(c => c.value) as readonly string[]

export function isProductCategory(v: string): v is ProductCategory {
  return PRODUCT_CATEGORY_VALUES.includes(v)
}

/** Libelle lisible pour une valeur stockee ; retourne la valeur brute si inconnue. */
export function categoryLabel(value: string, locale: 'fr' | 'en' = 'fr'): string {
  const cat = PRODUCT_CATEGORIES.find(c => c.value === value)
  if (!cat) return value
  return locale === 'en' ? cat.labelEn : cat.label
}
