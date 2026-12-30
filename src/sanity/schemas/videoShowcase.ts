import { defineField, defineType } from 'sanity'

export const videoShowcase = defineType({
  name: 'videoShowcase',
  title: 'Video Showcase',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Heading', type: 'string' }),
    defineField({ name: 'text', title: 'Description', type: 'text', rows: 2 }),
    defineField({ name: 'videoUrl', title: 'Video URL', type: 'url' }),
    defineField({ name: 'youtubeId', title: 'YouTube Video ID', type: 'string', description: 'Use this instead of Video URL for YouTube embeds (e.g. dQw4w9WgXcQ)' }),
    defineField({ name: 'poster', title: 'Poster Image', type: 'image', options: { hotspot: true } }),
  ],
})
