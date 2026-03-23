const { createClient } = require('@sanity/client')
require('dotenv').config()

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-03-15',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false
})

// Dati di esempio basati sulle fonti che hai indicato
const sampleData = {
  characters: [
    {
      _type: 'character',
      name: { en: 'Vermeil', it: 'Vermeil' },
      slug: { current: 'vermeil' },
      rarity: 'SSR',
      element: 'fire',
      role: 'attacker',
      tier: { pve: 'S', pvp: 'A' },
      isBeginnerFriendly: true,
      skills: [
        {
          name: { en: 'Blazing Slash', it: 'Taglio Infuocato' },
          description: { 
            en: 'Deals massive fire damage to a single target. High break potential.',
            it: 'Infligge enormi danni da fuoco a un singolo bersaglio. Alto potenziale di break.'
          }
        },
        {
          name: { en: 'Phoenix Wings', it: 'Ali di Fenice' },
          description: {
            en: 'AoE fire damage and applies burn debuff.',
            it: 'Danni da fuoco ad area e applica debuff bruciatura.'
          }
        }
      ],
      recommendedGear: {
        set: 'Crimson Warrior',
        statsPriority: 'ATK > CRIT Rate > CRIT DMG'
      }
    },
    {
      _type: 'character',
      name: { en: 'Lapis Lazuli', it: 'Lapis Lazuli' },
      slug: { current: 'lapis-lazuli' },
      rarity: 'SSR',
      element: 'water',
      role: 'support',
      tier: { pve: 'A', pvp: 'S' },
      isBeginnerFriendly: true,
      skills: [
        {
          name: { en: 'Healing Stream', it: 'Corrente Curativa' },
          description: {
            en: 'Restores HP to all allies and removes debuffs.',
            it: 'Ripristina HP a tutti gli alleati e rimuove i debuff.'
          }
        }
      ],
      recommendedGear: {
        set: 'Ocean Blessing',
        statsPriority: 'HP > DEF > Speed'
      }
    },
    {
      _type: 'character',
      name: { en: 'Gawain', it: 'Gawain' },
      slug: { current: 'gawain' },
      rarity: 'SR',
      element: 'earth',
      role: 'defender',
      tier: { pve: 'B', pvp: 'B' },
      isBeginnerFriendly: true,
      skills: [
        {
          name: { en: 'Shield of Earth', it: 'Scudo di Terra' },
          description: {
            en: 'Creates a protective barrier for the team.',
            it: 'Crea una barriera protettiva per il team.'
          }
        }
      ],
      recommendedGear: {
        set: 'Mountain Guardian',
        statsPriority: 'DEF > HP > Block Rate'
      }
    }
  ],

  guides: [
    {
      _type: 'guide',
      title: { 
        en: 'Getting Started Guide', 
        it: 'Guida per Iniziare' 
      },
      slug: { current: 'getting-started' },
      category: 'beginner',
      featured: true,
      order: 1,
      content: {
        en: [
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'Welcome to Star Savior! This guide will help you understand the basics of the game.' }
            ]
          },
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'First Steps: Complete the tutorial to get your first SSR character for free.' }
            ]
          }
        ],
        it: [
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'Benvenuto in Star Savior! Questa guida ti aiuterà a capire le basi del gioco.' }
            ]
          },
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'Primi Passi: Completa il tutorial per ottenere il tuo primo personaggio SSR gratis.' }
            ]
          }
        ]
      }
    },
    {
      _type: 'guide',
      title: { 
        en: 'Understanding the Gacha System', 
        it: 'Capire il Sistema Gacha' 
      },
      slug: { current: 'gacha-system' },
      category: 'gacha',
      featured: true,
      order: 2,
      content: {
        en: [
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'The gacha system in Star Savior has pity at 80 pulls for SSR characters.' }
            ]
          }
        ],
        it: [
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'Il sistema gacha in Star Savior ha la pity a 80 pull per personaggi SSR.' }
            ]
          }
        ]
      }
    },
    {
      _type: 'guide',
      title: { 
        en: 'Journey Mode Explained', 
        it: 'Modalità Journey Spiegata' 
      },
      slug: { current: 'journey-mode' },
      category: 'journey',
      featured: true,
      order: 3,
      content: {
        en: [
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'Journey Mode is the roguelike mode inspired by Uma Musume system.' }
            ]
          }
        ],
        it: [
          {
            _type: 'block',
            children: [
              { _type: 'span', text: 'La Modalità Journey è la modalità roguelike ispirata al sistema di Uma Musume.' }
            ]
          }
        ]
      }
    }
  ]
}

async function importData() {
  console.log('🚀 Starting data import...')

  try {
    // Import Characters
    console.log('📥 Importing characters...')
    for (const character of sampleData.characters) {
      try {
        const result = await client.create(character)
        console.log(`✅ Created character: ${result.name.en}`)
      } catch (err) {
        console.error(`❌ Error creating character ${character.name.en}:`, err.message)
      }
    }

    // Import Guides
    console.log('📥 Importing guides...')
    for (const guide of sampleData.guides) {
      try {
        const result = await client.create(guide)
        console.log(`✅ Created guide: ${result.title.en}`)
      } catch (err) {
        console.error(`❌ Error creating guide ${guide.title.en}:`, err.message)
      }
    }

    console.log('✨ Import completed!')
    console.log('📝 Next steps:')
    console.log('   1. Run npm run dev')
    console.log('   2. Open http://localhost:3000')
    console.log('   3. Access Sanity Studio at http://localhost:3333')

  } catch (error) {
    console.error('💥 Import failed:', error)
    process.exit(1)
  }
}

importData()
