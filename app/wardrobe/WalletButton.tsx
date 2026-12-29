'use client'

import { useEffect, useState } from 'react'

/**
 * Bouton "Ajouter au wallet" sur la page dressing.
 *
 * La carte est generee par /api/wallet (reserve au membre connecte) et pointe
 * vers /wardrobe. Sur iPhone, ouvrir le .pkpass propose "Ajouter a Apple Wallet".
 * Apple Wallet est le format supporte pour l'instant ; on l'indique sur Android
 * plutot que de livrer un fichier que Google Wallet ne sait pas ouvrir.
 */
export default function WalletButton() {
  const [platform, setPlatform] = useState<'ios' | 'android' | 'other'>('other')
  const [note, setNote] = useState('')

  useEffect(() => {
    const ua = navigator.userAgent || ''
    if (/iPad|iPhone|iPod/.test(ua)) setPlatform('ios')
    else if (/Android/.test(ua)) setPlatform('android')
    else setPlatform('other')
  }, [])

  const handleClick = () => {
    if (platform === 'android') {
      setNote(
        'Pour l\u2019instant la carte est disponible sur Apple Wallet (iPhone). ' +
          'La version Google Wallet arrive bient\u00F4t.',
      )
      return
    }
    // iOS et desktop : on telecharge le .pkpass ; iOS propose "Ajouter a Apple Wallet".
    window.location.href = '/api/wallet'
  }

  return (
    <div className="mt-5">
      <button
        onClick={handleClick}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-black text-sm font-semibold hover:opacity-90 transition"
      >
        <span aria-hidden>{'\uD83D\uDC5B'}</span>
        Ajouter mon dressing au wallet
      </button>
      {note && <p className="text-xs text-gray-500 mt-2">{note}</p>}
      <p className="text-[11px] text-gray-600 mt-2">
        Votre carte Connexshion ouvre votre dressing d\u2019un geste depuis le wallet.
      </p>
    </div>
  )
}
