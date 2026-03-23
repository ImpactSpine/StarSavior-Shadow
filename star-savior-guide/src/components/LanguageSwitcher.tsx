'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { useTransition } from 'react'

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('common')
  const [isPending, startTransition] = useTransition()

  const switchLocale = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`)
    startTransition(() => {
      router.replace(newPath)
    })
  }

  return (
    <div className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm p-1.5 rounded-lg border border-gray-700">
      <span className="text-xs text-gray-400 px-2 hidden sm:block">{t('language')}:</span>
      <button
        onClick={() => switchLocale('en')}
        disabled={isPending}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          locale === 'en'
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
        }`}
      >
        🇬🇧 EN
      </button>
      <button
        onClick={() => switchLocale('it')}
        disabled={isPending}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          locale === 'it'
            ? 'bg-green-600 text-white shadow-lg shadow-green-600/30'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
        }`}
      >
        🇮🇹 IT
      </button>
    </div>
  )
}
