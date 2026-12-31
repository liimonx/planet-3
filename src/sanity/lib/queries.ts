import { groq } from 'next-sanity'

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName, tagline, logo, phone, secondaryPhone, email, address, ctaLabel, ctaUrl
  }
`

export const heroQuery = groq`
  *[_type == "hero"][0] {
    headline, subheadline, ctaLabel, ctaUrl, backgroundImage
  }
`

export const coverageQuery = groq`
  *[_type == "coverage"][0] {
    title, description, image, imageAlt, captionTitle, captionText, areas, ctaLabel, ctaUrl
  }
`

export const packagesQuery = groq`
  *[_type == "package"] | order(order asc) {
    name, price, speed, features, badge, isHighlighted, ctaLabel
  }
`

export const featuresQuery = groq`
  *[_type == "feature"] | order(order asc) {
    title, description, icon
  }
`

export const testimonialsQuery = groq`
  *[_type == "testimonial"] | order(order asc) {
    name, avatar, quote, rating
  }
`

export const faqQuery = groq`
  *[_type == "faqItem"] | order(order asc) {
    question, answer
  }
`

export const footerQuery = groq`
  *[_type == "footer"][0] {
    copyright,
    sections[] {
      title,
      links[] { label, url }
    },
    socialLinks
  }
`

export const videoShowcaseQuery = groq`
  *[_type == "videoShowcase"][0] {
    title, text, videoUrl, youtubeId, poster
  }
`
