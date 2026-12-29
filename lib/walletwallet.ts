/**
 * lib/walletwallet.ts
 * Client minimal pour WalletWallet (https://walletwallet.dev).
 *
 * WalletWallet signe le .pkpass avec SON propre Pass Type ID et sa chaine WWDR :
 * aucune licence Apple Developer n'est requise cote Connexshion. La cle API
 * (format ww_live_...) vit uniquement dans la variable d'environnement serveur
 * WALLETWALLET_API_KEY — jamais dans le code, un repo ou le navigateur.
 *
 * Endpoint de creation : POST https://api.walletwallet.dev/api/pkpass
 *   -> renvoie directement le binaire .pkpass (Content-Type application/vnd.apple.pkpass)
 *   -> l'en-tete X-Serial-Number porte le numero de serie, a conserver pour
 *      une eventuelle mise a jour future du pass.
 */

const WALLETWALLET_API = 'https://api.walletwallet.dev'

export interface PassField {
  label: string
  value: string
  changeMessage?: string
}

export interface CardSpec {
  /** Obligatoire cote API : valeur encodee dans le code-barres (max 512 car.). */
  barcodeValue: string
  /** Obligatoire cote API. */
  barcodeFormat?: 'QR' | 'PDF417' | 'Aztec' | 'Code128'
  logoText?: string
  description?: string
  organizationName?: string
  /** Offre gratuite : dark | blue | green | red | purple | orange. */
  colorPreset?: 'dark' | 'blue' | 'green' | 'red' | 'purple' | 'orange'
  primaryFields?: PassField[]
  secondaryFields?: PassField[]
  headerFields?: PassField[]
  backFields?: PassField[]
  expirationDays?: number
}

export interface ApplePassResult {
  bytes: ArrayBuffer
  serial: string | null
}

export class WalletWalletError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'WalletWalletError'
    this.status = status
  }
}

function requireKey(): string {
  const key = process.env.WALLETWALLET_API_KEY
  if (!key) {
    throw new WalletWalletError(
      'WALLETWALLET_API_KEY absente de l\'environnement serveur.',
      500,
    )
  }
  return key.trim()
}

/**
 * Cree un pass Apple Wallet (.pkpass) et renvoie son binaire + numero de serie.
 */
export async function createApplePass(spec: CardSpec): Promise<ApplePassResult> {
  const key = requireKey()

  const body = {
    barcodeFormat: 'QR',
    colorPreset: 'dark',
    ...spec,
  }

  const res = await fetch(`${WALLETWALLET_API}/api/pkpass`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  })

  if (!res.ok) {
    let detail = `WalletWallet a renvoye ${res.status}`
    try {
      const j = (await res.json()) as { error?: string }
      if (j?.error) detail = j.error
    } catch {
      /* corps non-JSON : on garde le message par defaut */
    }
    throw new WalletWalletError(detail, res.status)
  }

  const serial = res.headers.get('X-Serial-Number')
  const bytes = await res.arrayBuffer()
  return { bytes, serial }
}
