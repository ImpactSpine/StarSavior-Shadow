export default {
  name: 'character',
  title: 'Characters / Personaggi',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nome',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string', validation: (Rule: any) => Rule.required() },
        { name: 'it', title: 'Italiano', type: 'string', validation: (Rule: any) => Rule.required() }
      ]
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name.en' },
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'rarity',
      title: 'Rarità',
      type: 'string',
      options: {
        list: [
          { title: 'SSR', value: 'SSR' },
          { title: 'SR', value: 'SR' },
          { title: 'R', value: 'R' }
        ]
      }
    },
    {
      name: 'element',
      title: 'Elemento',
      type: 'string',
      options: {
        list: [
          { title: 'Fire (Fuoco)', value: 'fire' },
          { title: 'Water (Acqua)', value: 'water' },
          { title: 'Earth (Terra)', value: 'earth' },
          { title: 'Wind (Vento)', value: 'wind' },
          { title: 'Light (Luce)', value: 'light' },
          { title: 'Dark (Oscurità)', value: 'dark' }
        ]
      }
    },
    {
      name: 'role',
      title: 'Ruolo',
      type: 'string',
      options: {
        list: [
          { title: 'Attacker (Attaccante)', value: 'attacker' },
          { title: 'Defender (Difensore)', value: 'defender' },
          { title: 'Support (Supporto)', value: 'support' },
          { title: 'Healer (Curatore)', value: 'healer' }
        ]
      }
    },
    {
      name: 'portrait',
      title: 'Immagine Personaggio',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'tier',
      title: 'Tier List',
      type: 'object',
      fields: [
        {
          name: 'pve',
          title: 'PvE Mode',
          type: 'string',
          options: { list: ['S', 'A', 'B', 'C', 'D'] }
        },
        {
          name: 'pvp',
          title: 'PvP Mode',
          type: 'string',
          options: { list: ['S', 'A', 'B', 'C', 'D'] }
        }
      ]
    },
    {
      name: 'isBeginnerFriendly',
      title: 'Adatto ai Principianti?',
      type: 'boolean',
      description: 'Seleziona se questo personaggio è facile da usare per chi inizia'
    },
    {
      name: 'skills',
      title: 'Abilità',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Nome Abilità',
              type: 'object',
              fields: [
                { name: 'en', title: 'English', type: 'string' },
                { name: 'it', title: 'Italiano', type: 'string' }
              ]
            },
            {
              name: 'description',
              title: 'Descrizione',
              type: 'object',
              fields: [
                { name: 'en', title: 'English', type: 'text' },
                { name: 'it', title: 'Italiano', type: 'text' }
              ]
            },
            { name: 'icon', title: 'Icona', type: 'image' }
          ]
        }
      ]
    },
    {
      name: 'recommendedGear',
      title: 'Equipaggiamento Consigliato',
      type: 'object',
      fields: [
        {
          name: 'set',
          title: 'Set',
          type: 'string'
        },
        {
          name: 'statsPriority',
          title: 'Priorità Stats',
          type: 'string'
        }
      ]
    },
    {
      name: 'guide',
      title: 'Guida Dettagliata',
      type: 'object',
      fields: [
        {
          name: 'en',
          title: 'English',
          type: 'array',
          of: [{ type: 'block' }]
        },
        {
          name: 'it',
          title: 'Italiano',
          type: 'array',
          of: [{ type: 'block' }]
        }
      ]
    }
  ],
  preview: {
    select: {
      title: 'name.en',
      subtitle: 'rarity',
      media: 'portrait'
    }
  }
}
