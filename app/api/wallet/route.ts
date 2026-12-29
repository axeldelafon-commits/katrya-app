/**
 * app/api/wallet/route.ts
 * GET /api/wallet  ->  telecharge la carte "Mon dressing Connexshion" (.pkpass).
 *
 * La carte pointe vers /wardrobe : sur le telephone du porteur, deja connecte,
 * le lien ouvre SON dressing. La carte est donc generee a la demande, sans
 * stocker de pass par utilisateur (numero de serie conserve si besoin plus tard).
 *
 * Le lien cliquable est place au dos de la carte (Apple rend les URL tapables).
 * Le code-barres est obligatoire cote WalletWallet : il encode la meme URL en
 * secours, mais l'usage principal reste le lien au dos.
 */
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createApplePass, WalletWalletError, type CardSpec } from '@/lib/walletwallet'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function dressingUrl(req: NextRequest): string {
  // On reste sur le domaine depuis lequel le membre genere la carte
  // (id.connexshion.com en production) : le lein wallet et le dressing
  // partagent ainsi la meme session et la meme marque.
  return `${req.nextUrl.origin}/wardrobe`
}

function buildSpec(url: string): CardSpec {
  return {
    barcodeValue: url,
    barcodeFormat: 'QR',
    colorPreset: 'dark',
    logoText: 'CONNEXSHION',
    organizationName: 'Connexshion',
    description: 'Mon dressing Connexshion',
    primaryFields: [{ label: 'DRESSING', value: 'Mon dressing' }],
    backFields: [
      { label: 'Ouvrir mon dressing', value: url },
      {
        label: 'Connexshion',
        value:
          'Vos pieces authentifiees, reunies dans votre dressing numerique. ' +
          'Scannez une puce Connexshion pour en ajouter.',
      },
    ],
  }
}

export async function GET(req: NextRequest) {
  const url = dressingUrl(req)

  // Carte reservee aux membres connectes.
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.redirect(new URL('/wardrobe/login?redirect=/wardrobe', req.url))
  }

  try {
    const { bytes } = await createApplePass(buildSpec(url))
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.apple.pkpass',
        'Content-Disposition': 'attachment; filename="connexshion-dressing.pkpass"',
        'Cache-Control': 'no-store',
      },
    })
  } catch (err) {
    const status = err instanceof WalletWalletError ? err.status : 500
    const message = err instanceof Error ? err.message : 'Erreur inconnue'
    console.error('[wallet] creation pkpass echouee:', message)
    return NextResponse.json({ error: message }, { status })
  }
}
