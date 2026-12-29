'use client'

import { Container, Card, Grid, GridCol, SectionIntro } from '@shohojdhara/atomix'

interface Feature {
  title: string
  description: string
  icon: string
}

export function FeaturesSection({ features }: { features: Feature[] }) {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <Container>
        <SectionIntro
          title="Why Choose Us"
          label="Everything you need for a seamless internet experience"
          alignment="center"
        />
        <Grid className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f) => (
            <GridCol key={f.title}>
              <Card
                title={f.title}
                text={f.description}
                header={<div className="text-4xl text-center">{f.icon}</div>}
              />
            </GridCol>
          ))}
        </Grid>
      </Container>
    </section>
  )
}
