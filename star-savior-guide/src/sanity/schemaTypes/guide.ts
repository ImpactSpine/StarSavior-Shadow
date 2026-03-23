export default {
  name: 'guide',
  title: 'Guide & Articles',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Titolo',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string' },
        { name: 'it', title: 'Italiano', type: 'string' }
      ]
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title.en' }
    },
    {
      name: 'category',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner (Principianti)', value: 'beginner' },
          { title: 'Journey Mode', value: 'journey' },
          { title: 'Combat System', value: 'combat' },
          { title: 'Gacha Guide', value: 'gacha' },
          { title: 'Events', value: 'events' }
        ]
      }
    },
    {
      name: 'content',
      title: 'Contenuto',
      type: 'object',
      fields: [
        {
          name: 'en',
          title: 'English',
          type: 'array',
          of: [
            { type: 'block' },
            { type: 'image', options: { hotspot: true } }
          ]
        },
        {
          name: 'it',
          title: 'Italiano',
          type: 'array',
          of: [
            { type: 'block' },
            { type: 'image', options: { hotspot: true } }
          ]
        }
      ]
    },
    {
      name: 'order',
      title: 'Ordine Visualizzazione',
      type: 'number',
      description: 'Numero inferiore = appare prima'
    },
    {
      name: 'featured',
      title: 'In Evidenza in Homepage?',
      type: 'boolean'
    }
  ]
}
