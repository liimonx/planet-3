import { defineField, defineType } from 'sanity'

export const packagePlan = defineType({
  name: 'package',
  title: 'Package',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Plan Name', type: 'string' }),
    defineField({ name: 'price', title: 'Monthly Price', type: 'number' }),
    defineField({ name: 'speed', title: 'Speed (e.g. 100 Mbps)', type: 'string' }),
    defineField({ name: 'features', title: 'Features', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'badge', title: 'Badge (e.g. Most Popular)', type: 'string' }),
    defineField({ name: 'isHighlighted', title: 'Highlight this plan', type: 'boolean' }),
    defineField({ name: 'ctaLabel', title: 'CTA Label', type: 'string' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
  orderings: [{ title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
})
