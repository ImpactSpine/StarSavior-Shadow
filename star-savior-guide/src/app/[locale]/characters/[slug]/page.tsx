import { client, urlFor } from '@/sanity/lib/client'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getCharacter(slug: string) {
  return client.fetch(`
    *[_type == "character" && slug.current == $slug][0] {
      ...,
      recommendedArcana[]-> {
        name,
        rarity,
        type,
        slug
      }
    }
  `, { slug })
}

export default async function CharacterDetailPage({
  params: { locale, slug }
}: {
  params: { locale: string; slug: string }
}) {
  const character = await getCharacter(slug)

  if (!character) {
    notFound()
  }

  const t = useTranslations('characters')
  const name = character.name?.[locale] || character.name?.en

  const elementColors: { [key: string]: string } = {
    fire: 'bg-red-500',
    water: 'bg-cyan-500',
    earth: 'bg-green-500',
    wind: 'bg-emerald-400',
    light: 'bg-yellow-400',
    dark: 'bg-purple-600'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <Link 
        href={`/${locale}/characters`}
        className="text-blue-400 hover:text-blue-300 mb-6 inline-flex items-center gap-2"
      >
        ← Back to Characters
      </Link>

      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Image */}
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-gray-700">
          {character.portrait ? (
            <Image
              src={urlFor(character.portrait).url()}
              alt={name}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500">
              No Image Available
            </div>
          )}
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className={`font-bold ${
              character.rarity === 'SSR' ? 'text-yellow-400' :
              character.rarity === 'SR' ? 'text-purple-400' : 'text-blue-400'
            }`}>
              {character.rarity}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-5xl font-bold mb-4">{name}</h1>
            <div className="flex flex-wrap gap-3">
              <span className={`px-4 py-2 rounded-lg font-medium ${elementColors[character.element] || 'bg-gray-600'} text-white`}>
                {character.element?.toUpperCase()}
              </span>
              <span className="px-4 py-2 bg-gray-700 rounded-lg font-medium capitalize">
                {character.role}
              </span>
              {character.isBeginnerFriendly && (
                <span className="px-4 py-2 bg-green-600 rounded-lg font-medium">
                  ★ Beginner Friendly
                </span>
              )}
            </div>
          </div>

          {/* Tier Ratings */}
          {character.tier && (
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-bold mb-4">Tier Ratings</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-900 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">PvE Mode</div>
                  <div className={`text-4xl font-bold ${
                    character.tier.pve === 'S' ? 'text-red-500' :
                    character.tier.pve === 'A' ? 'text-orange-500' :
                    character.tier.pve === 'B' ? 'text-yellow-500' : 'text-gray-500'
                  }`}>
                    {character.tier.pve || 'N/A'}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-900 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">PvP Mode</div>
                  <div className={`text-4xl font-bold ${
                    character.tier.pvp === 'S' ? 'text-red-500' :
                    character.tier.pvp === 'A' ? 'text-orange-500' :
                    character.tier.pvp === 'B' ? 'text-yellow-500' : 'text-gray-500'
                  }`}>
                    {character.tier.pvp || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Recommended Gear */}
          {character.recommendedGear && (
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-bold mb-4">{t('details.recommendedGear')}</h2>
              <div className="space-y-2">
                <p><span className="text-gray-400">Set:</span> {character.recommendedGear.set}</p>
                <p><span className="text-gray-400">Stats Priority:</span> {character.recommendedGear.statsPriority}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Skills */}
      {character.skills && character.skills.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{t('details.skills')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {character.skills.map((skill: any, idx: number) => (
              <div key={idx} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="flex items-start gap-4">
                  {skill.icon && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                      <Image
                        src={urlFor(skill.icon).url()}
                        alt=""
                        width={64}
                        height={64}
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-lg text-blue-400">
                      {skill.name?.[locale] || skill.name?.en}
                    </h3>
                    <p className="text-gray-300 mt-2 text-sm leading-relaxed">
                      {skill.description?.[locale] || skill.description?.en}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Guide Content */}
      {character.guide && (
        <section className="bg-gray-800/30 rounded-xl p-8 border border-gray-700">
          <h2 className="text-2xl font-bold mb-6">{t('details.guides')}</h2>
          <div className="prose prose-invert max-w-none">
            {character.guide?.[locale] ? (
              <PortableText value={character.guide[locale]} />
            ) : (
              <p className="text-gray-400">Guide not available in this language yet.</p>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

// Componente semplice per PortableText
function PortableText({ value }: { value: any[] }) {
  return (
    <div className="space-y-4">
      {value.map((block: any, idx: number) => (
        <p key={idx} className="text-gray-300 leading-relaxed">
          {block.children?.map((child: any) => child.text).join('')}
        </p>
      ))}
    </div>
  )
}
