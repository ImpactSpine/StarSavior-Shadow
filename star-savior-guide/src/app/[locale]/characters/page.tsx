import { useTranslations } from 'next-intl'
import CharacterCard from '@/components/CharacterCard'
import { client } from '@/sanity/lib/client'

async function getCharacters() {
  return client.fetch(`
    *[_type == "character"] | order(rarity desc, name.en asc) {
      _id,
      name,
      slug,
      rarity,
      element,
      role,
      portrait,
      tier,
      isBeginnerFriendly
    }
  `)
}

export default async function CharactersPage({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}) {
  const t = useTranslations('characters')
  const characters = await getCharacters()

  // Filtri per UI (client-side logic sarà aggiunta con useState nel componente filtro)
  const elements = [...new Set(characters.map((c: any) => c.element))]
  const roles = [...new Set(characters.map((c: any) => c.role))]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
        <p className="text-gray-400">Browse all characters and their builds</p>
      </div>

      {/* Filters */}
      <div className="bg-gray-800/50 rounded-xl p-4 mb-8 border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input 
            type="text" 
            placeholder={t('filters.search')}
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <select className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500">
            <option value="">{t('filters.allElements')}</option>
            {elements.map((el: string) => (
              <option key={el} value={el}>{el}</option>
            ))}
          </select>
          <select className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500">
            <option value="">{t('filters.allRoles')}</option>
            {roles.map((role: string) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-600 text-blue-600 focus:ring-blue-500 bg-gray-900" />
            {t('filters.beginnerFriendly')}
          </label>
        </div>
      </div>

      {/* Characters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {characters.map((character: any) => (
          <CharacterCard 
            key={character._id} 
            character={character} 
            locale={locale}
          />
        ))}
      </div>
    </div>
  )
}
