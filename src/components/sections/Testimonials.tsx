'use client'

import { Block, Card, Grid, GridCol, Rating, Avatar, SectionIntro } from '@shohojdhara/atomix'
import { urlFor } from '@/sanity/lib/image'
import type { SanityImageSource } from '@sanity/image-url'

interface Testimonial {
  name: string
  avatar?: SanityImageSource
  quote: string
  rating: number
}

/**
 * Shown when the CMS does not have any testimonials yet, so the section never
 * renders empty. Content is tailored to Planet 3 Communication's packages,
 * pricing, features, and Dhaka service area.
 */
const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rafiqul Islam',
    quote:
      'I switched to the 100 Mbps package and streaming, video calls, and downloads are instant now. The connection has been rock solid since day one.',
    rating: 5,
  },
  {
    name: 'Sadia Rahman',
    quote:
      'As a freelance designer, I depend on fast uploads and stable calls. The 60 Mbps plan handles all my client meetings and large file transfers without a single drop.',
    rating: 5,
  },
  {
    name: 'Tanvir Hasan',
    quote:
      'The 200 Mbps package is perfect for our family — everyone can game, stream, and work from home at the same time. Support is truly available 24/7 whenever we call.',
    rating: 5,
  },
  {
    name: 'Nusrat Jahan',
    quote:
      'Great value for money. 50 Mbps at 750 Tk is the most affordable plan I found in Dhaka, and I get the exact speed that was promised.',
    rating: 5,
  },
  {
    name: 'Mahmudul Karim',
    quote:
      'Installation was quick, the team was professional, and the connection has been stable for months. Planet 3 Communication truly delivers "Better Technology, Faster Speed."',
    rating: 5,
  },
  {
    name: 'Farhana Akter',
    quote:
      'I work from home, and the 80 Mbps connection keeps my Zoom calls and VPN sessions smooth all day. Any time I had a question, their support team answered right away.',
    rating: 4,
  },
]

function getDisplayTestimonials(testimonials: Testimonial[]): Testimonial[] {
  const cmsTestimonials = Array.isArray(testimonials)
    ? testimonials.filter(
        (t) =>
          typeof t?.name === 'string' &&
          t.name.trim().length > 0 &&
          typeof t?.quote === 'string' &&
          t.quote.trim().length > 0
      )
    : []

  return cmsTestimonials.length > 0 ? cmsTestimonials : FALLBACK_TESTIMONIALS
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function getRating(rating: number): number {
  const value = Number(rating)
  return Number.isFinite(value) ? Math.min(5, Math.max(1, value)) : 5
}

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const displayTestimonials = getDisplayTestimonials(testimonials)

  return (
    <Block id="testimonials" spacing="lg" background='secondary'>
      <SectionIntro
        title="What Our Customers Say"
        label="Trusted by families and businesses across Dhaka"
        alignment="center"
      />
      <Grid className="u-mt-12 u-grid u-grid-cols-1 u-grid-cols-md-3 u-gap-8">
        {displayTestimonials.map((t, index) => (
          <GridCol key={`${t.name}-${index}`}>
            <Card>
              <div>
                <Rating value={getRating(t.rating)} maxValue={5} readOnly />
                <p className="u-text-sm u-text-tertiary-emphasis u-mt-3 u-mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="u-flex u-items-center u-gap-3">
                  <Avatar
                    src={t.avatar ? urlFor(t.avatar).width(48).height(48).url() : undefined}
                    alt={t.name}
                    initials={getInitials(t.name)}
                    size="sm"
                  />
                  <span className="u-font-medium u-text-sm">{t.name}</span>
                </div>
              </div>
            </Card>
          </GridCol>
        ))}
      </Grid>
    </Block>
  )
}
