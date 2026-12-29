'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { LOCALES, type Locale } from '@/lib/i18n'

/**
 * Selecteur de langue du passeport. Il ecrit la langue dans l'URL
 * (`?lang=en`) : la page est rendue cote serveur, donc l'URL est le seul
 * etat partageable et indexable. Changer de langue produit une adresse que le
 * visiteur peut copier ou recharger sans perdre son choix.
 */
export default function LanguageSelector({
  current,
  accent,
}: {
  current: Locale
  accent: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function switchTo(locale: Locale) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('lang', locale)
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex items-center gap-1 text-xs tracking-[0.15em] uppercase" aria-label="Langue">
      {LOCALES.map((locale, i) => (
        <span key={locale} className="flex items-center gap-1">
          {i > 0 && <span style={{ color: 'var(--pp-line)' }}>·</span>}
          <button
            type="button"
            onClick={() => switchTo(locale)}
            aria-current={current === locale}
            className="px-1 py-0.5 transition-opacity hover:opacity-70"
            style={{
              color: current === locale ? accent : 'var(--pp-label)',
              fontWeight: current === locale ? 700 : 400,
            }}
          >
            {locale.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  )
}
