import { client } from '@/sanity/lib/client'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

async function getGuides() {
  return client.fetch(`
    *[_type == "guide"] | order(order asc) {
      _id,
      title,
      slug,
      category,
      order
    }
  `)
}

const categoryColors: { [key: string]: string } = {
  beginner: 'bg-green-600',
  journey: 'bg-blue-600',
  combat: 'bg-red-600',
  gacha: 'bg-purple-600',
  events: 'bg-yellow-600'
}

const categoryLabels: { [key: string]: { en: string; it: string } } = {
  beginner: { en: 'Beginner', it: 'Principianti' },
  journey: { en: 'Journey Mode', it: 'Modalità Journey' },
  combat: { en: 'Combat', it: 'Combattimento' },
  gacha: { en: 'Gacha Guide', it: 'Guida Gacha' },
  events: { en: 'Events', it: 'Eventi' }
}

export default async function GuidesPage({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}) {
  const t = useTranslations('nav')
  const guides = await getGuides()

  const guidesByCategory = guides.reduce((acc: any, guide: any) => {
    const cat = guide.category || 'other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(guide)
    return acc
  }, {})

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{t('guides')}</h1>
        <p className="text-gray-400">Learn everything about Star Savior</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(guidesByCategory).map(([category, categoryGuides]: [string, any]) => (
          <div key={category} className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
            <div className={`${categoryColors[category] || 'bg-gray-600'} px-6 py-4`}>
              <h2 className="text-xl font-bold text-white">
                {categoryLabels[category]?.[locale as keyof typeof categoryLabels[typeof category]] || category}
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {categoryGuides.map((guide: any) => (
                <Link
                  key={guide._id}
                  href={`/${locale}/guides/${guide.slug.current}`}
                  className="block p-4 bg-gray-900/50 rounded-lg hover:bg-gray-700/50 transition-all group"
                >
                  <h3 className="font-semibold text-lg group-hover:text-blue-400 transition-colors">
                    {guide.title?.[locale] || guide.title?.en}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
