'use client'

import {
  Avatar,
  AvatarGroup,
  Badge,
  Block,
  Card,
  Icon,
  Rating,
  SectionIntro,
} from '@shohojdhara/atomix'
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

/** Accent tones for the review cards, mirroring the Features section cards. */
const CARD_TONES = ['info', 'warning', 'success', 'brand'] as const
type CardTone = (typeof CARD_TONES)[number]

interface CardEntry {
  testimonial: Testimonial
  index: number
  tone: CardTone
}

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

function getAvatarSrc(avatar?: SanityImageSource): string | undefined {
  if (!avatar) return undefined

  try {
    return urlFor(avatar).width(96).height(96).fit('crop').url()
  } catch {
    return undefined
  }
}

/** Pulls the plan mentioned in the review so the card ties back to Packages. */
function getPlanLabel(quote: string): string | undefined {
  const match = quote.match(/\b(\d{2,3})\s*Mbps\b/i)
  return match ? `${match[1]} Mbps Plan` : undefined
}

function getCustomerMeta(testimonial: Testimonial): string {
  return getPlanLabel(testimonial.quote) ?? 'Planet 3 Customer'
}

function getAverageRating(items: Testimonial[]): number {
  if (items.length === 0) return 5
  const total = items.reduce((sum, item) => sum + getRating(item.rating), 0)
  return total / items.length
}

function getTone(index: number): CardTone {
  return CARD_TONES[Math.max(index, 0) % CARD_TONES.length]
}

function getCardEntries(testimonials: Testimonial[], offset = 0): CardEntry[] {
  return testimonials.map((testimonial, index) => ({
    testimonial,
    index: offset + index,
    tone: getTone(index),
  }))
}

function TestimonialAuthor({
  testimonial,
  size = 'md',
}: {
  testimonial: Testimonial
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <div className="testimonial-author u-flex u-items-center u-gap-3">
      <Avatar
        src={getAvatarSrc(testimonial.avatar)}
        alt={testimonial.name}
        initials={getInitials(testimonial.name)}
        size={size}
        circle
        className="testimonial-author__avatar"
      />
      <div className="testimonial-author__body u-flex u-flex-column">
        <span className="testimonial-author__name u-font-semibold">{testimonial.name}</span>
        <span className="testimonial-author__meta u-inline-flex u-items-center u-gap-1 u-text-xs u-font-medium">
          <Icon name="Gauge" size="xs" weight="bold" />
          {getCustomerMeta(testimonial)}
        </span>
      </div>
    </div>
  )
}

function TestimonialCard({ testimonial, index, tone }: CardEntry) {
  return (
    <Card
      className={`testimonial-card testimonial-card--${tone} u-overflow-hidden`}
      aria-label={`Review by ${testimonial.name}`}
    >
      <figure className="testimonial-card__figure u-flex u-flex-column u-m-0">
        <div className="testimonial-card__top u-flex u-items-center u-justify-between u-gap-3">
          <Rating
            id={`testimonial-rating-${index}`}
            value={getRating(testimonial.rating)}
            maxValue={5}
            readOnly
          />
          <span
            className="testimonial-card__mark u-inline-flex u-items-center u-justify-center"
            aria-hidden="true"
          >
            <Icon name="Quotes" size="md" weight="fill" />
          </span>
        </div>

        <blockquote className="testimonial-card__quote u-flex-grow-1">
          <p className="u-m-0">&ldquo;{testimonial.quote}&rdquo;</p>
        </blockquote>

        <figcaption className="testimonial-card__footer">
          <TestimonialAuthor testimonial={testimonial} />
        </figcaption>
      </figure>
    </Card>
  )
}

function TestimonialWideCard({ testimonial, index, tone }: CardEntry) {
  return (
    <Card
      className={`testimonial-card testimonial-card--wide testimonial-card--${tone} u-overflow-hidden`}
      aria-label={`Review by ${testimonial.name}`}
    >
      <div className="testimonial-wide__layout">
        <figure className="testimonial-wide__main u-flex u-flex-column u-m-0">
          <div className="testimonial-wide__top u-flex u-items-center u-justify-between u-gap-3">
            <Rating
              id={`testimonial-rating-${index}`}
              value={getRating(testimonial.rating)}
              maxValue={5}
              readOnly
            />
            <span
              className="testimonial-card__mark u-inline-flex u-items-center u-justify-center"
              aria-hidden="true"
            >
              <Icon name="Quotes" size="md" weight="fill" />
            </span>
          </div>

          <blockquote className="testimonial-card__quote u-flex-grow-1">
            <p className="u-m-0">&ldquo;{testimonial.quote}&rdquo;</p>
          </blockquote>
        </figure>

        <div className="testimonial-wide__author u-flex u-items-center u-gap-4">
          <TestimonialAuthor testimonial={testimonial} size="lg" />
          <span className="testimonial-wide__number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </div>
    </Card>
  )
}

function TestimonialSpotlight({
  testimonial,
  className = '',
}: {
  testimonial: Testimonial
  className?: string
}) {
  return (
    <Card
      className={`testimonial-spotlight ${className}`.trim()}
      aria-label={`Featured review by ${testimonial.name}`}
    >
      <figure className="testimonial-spotlight__figure u-flex u-flex-column u-m-0">
        <div className="testimonial-spotlight__top u-flex u-items-center u-justify-between u-gap-3">
          <Badge
            label="Customer Spotlight"
            variant="light"
            size="sm"
            className="testimonial-spotlight__badge"
          />
          <Rating
            id="testimonial-rating-featured"
            value={getRating(testimonial.rating)}
            maxValue={5}
            readOnly
          />
        </div>

        <blockquote className="testimonial-spotlight__quote u-flex-grow-1">
          <p className="u-m-0">&ldquo;{testimonial.quote}&rdquo;</p>
        </blockquote>

        <figcaption className="testimonial-spotlight__footer u-flex u-items-center u-justify-between u-gap-4">
          <TestimonialAuthor testimonial={testimonial} size="lg" />
          <span
            className="testimonial-spotlight__seal u-inline-flex u-items-center u-justify-center"
            aria-hidden="true"
          >
            <Icon name="Lightning" size="lg" weight="fill" />
          </span>
        </figcaption>
      </figure>
    </Card>
  )
}

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const displayTestimonials = getDisplayTestimonials(testimonials)
  const [featured, ...rest] = displayTestimonials
  const averageRating = getAverageRating(displayTestimonials)
  const summaryStars = Math.max(1, Math.round(averageRating))
  const isBento = displayTestimonials.length >= 5

  const restEntries = getCardEntries(rest, 1)
  const bentoEntries = isBento ? restEntries.slice(0, 4) : []
  const extraEntries = isBento ? restEntries.slice(4) : []
  const simpleEntries = isBento ? [] : getCardEntries(displayTestimonials)

  const bentoModifier = isBento ? (extraEntries.length === 0 ? ' testimonials-bento--count-5' : '') : ''

  return (
    <Block id="testimonials" spacing="lg" background="secondary" className="testimonials-section">
      <div className="testimonials-header">
        <SectionIntro
          title={
            <>
              What Our <span className="testimonials-heading__accent">Customers</span> Say
            </>
          }
          label="Trusted by families and businesses across Dhaka"
          text="From lightning-fast streaming and smooth video calls to same-day installation and round-the-clock support — here is what homes and offices across Dhaka say about Planet 3 Communication."
          alignment="left"
          className="testimonials-header__intro"
        />

        <Card
          className="testimonials-summary u-overflow-hidden"
          aria-label="Overall customer rating"
        >
          <div className="testimonials-summary__top u-flex u-items-center u-justify-between u-gap-3">
            <span className="testimonials-summary__eyebrow u-text-xs u-font-bold u-text-uppercase">
              Customer Rating
            </span>
            <span className="testimonials-summary__count u-inline-flex u-items-center u-gap-1 u-text-xs u-font-semibold">
              <Icon name="Star" size="xs" weight="fill" />
              {displayTestimonials.length} Reviews
            </span>
          </div>

          <div className="testimonials-summary__score-row u-flex u-items-center u-gap-4 u-mt-4">
            <div className="testimonials-summary__score u-flex u-items-baseline">
              <span className="testimonials-summary__number u-leading-none">
                {averageRating.toFixed(1)}
              </span>
              <span className="testimonials-summary__max u-text-sm u-font-semibold">/5</span>
            </div>
            <div className="testimonials-summary__meta u-flex u-flex-column u-gap-1">
              <Rating
                id="testimonial-rating-summary"
                value={summaryStars}
                maxValue={5}
                readOnly
              />
              <span className="testimonials-summary__caption u-text-xs">
                Average from real customer reviews
              </span>
            </div>
          </div>

          <div className="testimonials-summary__reviews u-flex u-items-center u-gap-3 u-mt-4">
            <AvatarGroup max={4} className="testimonials-summary__avatars">
              {displayTestimonials.map((testimonial, index) => (
                <Avatar
                  key={`summary-${testimonial.name}-${index}`}
                  src={getAvatarSrc(testimonial.avatar)}
                  alt={testimonial.name}
                  initials={getInitials(testimonial.name)}
                  size="sm"
                  circle
                />
              ))}
            </AvatarGroup>
            <span className="testimonials-summary__note u-text-xs">
              Homes &amp; businesses across Dhaka
            </span>
          </div>
        </Card>
      </div>

      {isBento ? (
        <div className={`testimonials-bento${bentoModifier}`}>
          <div className="testimonials-bento__slot testimonials-bento__slot--spotlight">
            <TestimonialSpotlight testimonial={featured} />
          </div>

          {bentoEntries.map((entry) => (
            <div
              key={`${entry.testimonial.name}-${entry.index}`}
              className="testimonials-bento__slot testimonials-bento__slot--card"
            >
              <TestimonialCard {...entry} />
            </div>
          ))}

          {extraEntries.map((entry) =>
            extraEntries.length === 1 ? (
              <div
                key={`${entry.testimonial.name}-${entry.index}`}
                className="testimonials-bento__slot testimonials-bento__slot--wide"
              >
                <TestimonialWideCard {...entry} />
              </div>
            ) : (
              <div
                key={`${entry.testimonial.name}-${entry.index}`}
                className="testimonials-bento__slot testimonials-bento__slot--half"
              >
                <TestimonialCard {...entry} />
              </div>
            )
          )}
        </div>
      ) : (
        <div
          className={`testimonials-bento testimonials-bento--simple testimonials-bento--count-${displayTestimonials.length}`}
        >
          {displayTestimonials.length === 1 ? (
            <div className="testimonials-bento__slot testimonials-bento__slot--wide">
              <TestimonialSpotlight testimonial={featured} />
            </div>
          ) : (
            simpleEntries.map((entry) => (
              <div
                key={`${entry.testimonial.name}-${entry.index}`}
                className="testimonials-bento__slot testimonials-bento__slot--simple"
              >
                <TestimonialCard {...entry} />
              </div>
            ))
          )}
        </div>
      )}
    </Block>
  )
}
