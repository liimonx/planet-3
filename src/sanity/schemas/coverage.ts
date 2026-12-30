import { defineField, defineType } from 'sanity'

export const coverage = defineType({
  name: 'coverage',
  title: 'Coverage',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Heading', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'imageAlt', title: 'Image Alt Text', type: 'string' }),
    defineField({ name: 'captionTitle', title: 'Image Caption Title', type: 'string' }),
    defineField({ name: 'captionText', title: 'Image Caption Text', type: 'string' }),
    defineField({
      name: 'areas',
      title: 'Coverage Areas',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'string' },
          ],
        },
      ],
    }),
    defineField({ name: 'ctaLabel', title: 'CTA Label', type: 'string' }),
    defineField({ name: 'ctaUrl', title: 'CTA URL', type: 'string' }),
  ],
})
