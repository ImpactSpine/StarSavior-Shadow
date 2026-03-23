export default {
  name: 'arcana',
  title: 'Arcana Cards',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nome',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string' },
        { name: 'it', title: 'Italiano', type: 'string' }
      ]
    },
    {
      name: 'type',
      title: 'Tipo',
      type: 'string',
      options: {
        list: [
          { title: 'Combat', value: 'combat' },
          { title: 'Training', value: 'training' }
        ]
      }
    },
    {
      name: 'rarity',
      title: 'Rarità',
      type: 'string',
      options: { list: ['SSR', 'SR', 'R'] }
    },
    {
      name: 'effect',
      title: 'Effetto',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text' },
        { name: 'it', title: 'Italiano', type: 'text' }
      ]
    },
    {
      name: 'image',
      title: 'Immagine',
      type: 'image'
    },
    {
      name: 'recommendedFor',
      title: 'Consigliata Per',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'character' }] }]
    }
  ]
}
