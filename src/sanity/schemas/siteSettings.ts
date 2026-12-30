import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'siteName', title: 'Site Name', type: 'string' }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image' }),
    defineField({ name: 'phone', title: 'Phone (Call Us)', type: 'string' }),
    defineField({ name: 'secondaryPhone', title: 'Secondary Phone (Visit Us)', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'address', title: 'Address', type: 'string' }),
    defineField({ name: 'ctaLabel', title: 'Nav CTA Label', type: 'string' }),
    defineField({ name: 'ctaUrl', title: 'Nav CTA URL', type: 'string' }),
  ],
})
