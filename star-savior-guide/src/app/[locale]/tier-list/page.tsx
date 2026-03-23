'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { client, urlFor } from '@/sanity/lib/client'
import { useEffect } from 'react'

interface Character {
  _id: string
  name: { [key: string]: string }
  slug: { current: string }
  rarity: string
  element: string
  portrait?: any
  tier?: { pve?: string; pvp?: string }
}

export default function TierListPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('tierList')
  const [mode, setMode] = useState<'pve' | 'pvp'>('pve')
  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCharacters() {
      const data = await client.fetch(`
        *[_type == "character" && defined(tier.${mode})] | order(tier.${mode} asc) {
          _id,
          name,
          slug,
          rarity,
          element,
          portrait,
          tier
        }
      `)
      setCharacters(data)
      setLoading(false)
    }
    fetchCharacters()
  }, [mode])

  const tiers = ['S', 'A', 'B', 'C', 'D']
  const tierDescriptions: { [key: string]: string } = {
    S: t('tier.S'),
    A: t('tier.A'),
    B: t('tier.B'),
    C: t('tier.C'),
    D: t('tier.D')
  }

  const tierColors: { [key: string]: string } = {
    S: 'bg-red-600 border-red-500',
    A: 'bg-orange-500 border-orange-400',
    B: 'bg-yellow-500 border-yellow-400',
    C: 'bg-blue-500 border-blue-400',
    D: 'bg-gray-500 border-gray-400'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
        <p className="text-gray-400">{t('subtitle')}</p>
      </div>

      {/* Mode Switcher */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setMode('pve')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            mode === 'pve' 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          {t('pveMode')}
        </button>
        <button
          onClick={() => setMode('pvp')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            mode === 'pvp' 
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' 
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          {t('pvpMode')}
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : (
        <div className="space-y-6">
          {tiers.map((tier) => {
            const tierCharacters = characters.filter(
              (c) => c.tier?.[mode] === tier
            )

            if (tierCharacters.length === 0) return null

            return (
              <div key={tier} className="bg-gray-800/30 rounded-xl border border-gray-700 overflow-hidden">
                {/* Tier Header */}
                <div className={`${tierColors[tier]} px-6 py-4 flex items-center justify-between`}>
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-black text-white">{tier}</span>
                    <span className="text-white/90 font-medium">{tierDescriptions[tier]}</span>
                  </div>
                  <span className="text-white/70 text-sm">{tierCharacters.length} characters</span>
                </div>

                {/* Characters Grid */}
                <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {tierCharacters.map((char) => (
                    <Link
                      key={char._id}
                      href={`/${locale}/characters/${char.slug.current}`}
                      className="group bg-gray-900/50 rounded-lg p-3 hover:bg-gray-700/50 transition-all hover:scale-105"
                    >
                      <div className="relative aspect-square rounded-lg overflow-hidden mb-3 bg-gray-800">
                        {char.portrait ? (
                          <Image
                            src={urlFor(char.portrait).url()}
                            alt={char.name?.[locale] || char.name?.en}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-600">
                            No Image
                          </div>
                        )}
                        <div className="absolute top-1 right-1">
                          <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                            char.rarity === 'SSR' ? 'bg-yellow-500 text-black' :
                            char.rarity === 'SR' ? 'bg-purple-500 text-white' : 'bg-blue-500 text-white'
                          }`}>
                            {char.rarity}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-medium text-sm text-center text-gray-200 group-hover:text-white truncate">
                        {char.name?.[locale] || char.name?.en}
                      </h3>
                      <p className="text-xs text-center text-gray-500 capitalize mt-1">
                        {char.element}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
