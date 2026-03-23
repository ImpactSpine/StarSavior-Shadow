import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'

async function getFeaturedGuides() {
  return client.fetch(`
    *[_type == "guide" && featured == true] | order(order asc)[0...3] {
      _id,
      "title": title,
      slug,
      category
    }
  `)
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('home')
  const guides = await getFeaturedGuides()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16 animate-fadeIn">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
          {t('welcome')}
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          {t('subtitle')}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            href={`/${locale}/guides`}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all hover:scale-105"
          >
            {t('beginnerGuide')}
          </Link>
          <Link 
            href={`/${locale}/characters`}
            className="px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-all hover:scale-105"
          >
            {t('tierListDesc')}
          </Link>
        </div>
      </section>

      {/* Quick Stats/Info */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-blue-500/50 transition-colors">
          <div className="text-3xl mb-2">🎮</div>
          <h3 className="font-bold text-lg mb-2">Complete Database</h3>
          <p className="text-gray-400 text-sm">All characters, arcana cards, and equipment sets with detailed stats and builds.</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors">
          <div className="text-3xl mb-2">📊</div>
          <h3 className="font-bold text-lg mb-2">Tier Lists</h3>
          <p className="text-gray-400 text-sm">Updated rankings for PvE and PvP modes based on current meta.</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-green-500/50 transition-colors">
          <div className="text-3xl mb-2">🌟</div>
          <h3 className="font-bold text-lg mb-2">Beginner Friendly</h3>
          <p className="text-gray-400 text-sm">Easy-to-understand guides with recommendations for new players.</p>
        </div>
      </section>

      {/* Featured Guides */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-1 h-8 bg-blue-500 rounded-full"></span>
          {t('featuredGuides')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides?.map((guide: any) => (
            <Link 
              key={guide._id}
              href={`/${locale}/guides/${guide.slug.current}`}
              className="group block bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-blue-500/50 transition-all hover:-translate-y-1"
            >
              <span className="text-xs font-medium text-blue-400 uppercase tracking-wider">
                {guide.category}
              </span>
              <h3 className="font-bold text-xl mt-2 group-hover:text-blue-400 transition-colors">
                {guide.title?.[locale] || guide.title?.en}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
