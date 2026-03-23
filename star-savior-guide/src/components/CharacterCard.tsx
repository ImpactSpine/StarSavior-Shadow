'use client'

import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/sanity/lib/client'

interface CharacterCardProps {
  character: {
    _id: string
    name: { [key: string]: string }
    slug: { current: string }
    rarity: 'SSR' | 'SR' | 'R'
    element: string
    role: string
    portrait?: any
    tier?: { pve?: string; pvp?: string }
    isBeginnerFriendly?: boolean
  }
  locale: string
}

const rarityStyles = {
  SSR: 'border-ssr shadow-yellow-500/20',
  SR: 'border-sr shadow-purple-500/20',
  R: 'border-r shadow-blue-500/20'
}

const rarityBg = {
  SSR: 'bg-gradient-to-b from-yellow-500/10 to-transparent',
  SR: 'bg-gradient-to-b from-purple-500/10 to-transparent',
  R: 'bg-gradient-to-b from-blue-500/10 to-transparent'
}

const elementColors: { [key: string]: string } = {
  fire: 'bg-fire text-white',
  water: 'bg-water text-gray-900',
  earth: 'bg-earth text-gray-900',
  wind: 'bg-wind text-gray-900',
  light: 'bg-light text-gray-900',
  dark: 'bg-dark text-white'
}

const tierColors: { [key: string]: string } = {
  S: 'bg-red-600',
  A: 'bg-orange-500',
  B: 'bg-yellow-500',
  C: 'bg-blue-500',
  D: 'bg-gray-500'
}

export default function CharacterCard({ character, locale }: CharacterCardProps) {
  const name = character.name?.[locale] || character.name?.en || 'Unknown'

  return (
    <Link href={`/${locale}/characters/${character.slug.current}`}>
      <div className={`
        group relative rounded-xl border-2 ${rarityStyles[character.rarity]} 
        ${rarityBg[character.rarity]}
        overflow-hidden transition-all duration-300 
        hover:scale-105 hover:shadow-xl cursor-pointer
        bg-gray-800/50 backdrop-blur-sm
      `}>
        {/* Immagine */}
        <div className="relative aspect-[3/4] overflow-hidden">
          {character.portrait ? (
            <Image
              src={urlFor(character.portrait).url()}
              alt={name}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-500">
              No Image
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />

          {/* Badge Rarità */}
          <div className={`
            absolute top-2 right-2 px-2 py-1 rounded-md text-xs font-bold
            ${character.rarity === 'SSR' ? 'bg-yellow-500 text-black' : 
              character.rarity === 'SR' ? 'bg-purple-500 text-white' : 'bg-blue-500 text-white'}
          `}>
            {character.rarity}
          </div>

          {/* Badge Beginner Friendly */}
          {character.isBeginnerFriendly && (
            <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-md font-medium">
              ★ Easy
            </div>
          )}

          {/* Tier Badge */}
          {character.tier?.pve && (
            <div className={`
              absolute bottom-2 right-2 w-8 h-8 rounded-full 
              flex items-center justify-center font-bold text-white text-sm
              ${tierColors[character.tier.pve] || 'bg-gray-500'}
              border-2 border-white/20 shadow-lg
            `}>
              {character.tier.pve}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-white mb-2 line-clamp-1">{name}</h3>
          <div className="flex gap-2 flex-wrap">
            <span className={`
              px-2 py-1 rounded-md text-xs font-medium capitalize
              ${elementColors[character.element] || 'bg-gray-600 text-white'}
            `}>
              {character.element}
            </span>
            <span className="px-2 py-1 bg-gray-700 rounded-md text-xs text-gray-300 capitalize">
              {character.role}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
