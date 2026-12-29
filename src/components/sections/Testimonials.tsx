'use client'

import { Container, Card, Grid, GridCol, Rating, Avatar, SectionIntro } from '@shohojdhara/atomix'
import { urlFor } from '@/sanity/lib/image'
import type { SanityImageSource } from '@sanity/image-url'

interface Testimonial {
  name: string
  avatar?: SanityImageSource
  quote: string
  rating: number
}

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" className="py-20">
      <Container>
        <SectionIntro
          title="What Our Customers Say"
          label="Trusted by thousands of happy customers"
          alignment="center"
        />
        <Grid className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <GridCol key={t.name}>
              <Card
                text={
                  <div>
                    <Rating value={t.rating} maxValue={5} readOnly />
                    <p className="text-sm text-gray-600 mt-3 mb-4">&ldquo;{t.quote}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={t.avatar ? urlFor(t.avatar).width(48).height(48).url() : undefined}
                        alt={t.name}
                        size="sm"
                      />
                      <span className="font-medium text-sm">{t.name}</span>
                    </div>
                  </div>
                }
              />
            </GridCol>
          ))}
        </Grid>
      </Container>
    </section>
  )
}
