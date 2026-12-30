'use client'

import { Block, Card, Grid, GridCol, Icon, SectionIntro } from '@shohojdhara/atomix'
import type { PhosphorIconsType } from '@shohojdhara/atomix'

interface Feature {
  title: string
  description: string
  icon: string
}

export function FeaturesSection({ features }: { features: Feature[] }) {
  return (
    <Block id="features" spacing="lg">
      <SectionIntro
        title="Why Choose Us"
        label="Everything you need for a seamless internet experience"
        alignment="center"
      />
      <Grid className="u-mt-12 u-grid u-grid-cols-1 u-grid-cols-md-3 u-gap-8">
        {features.map((f) => (
          <GridCol key={f.title}>
            <Card
              title={f.title}
              text={f.description}
              header={
                <div className="u-text-4xl u-text-center u-flex u-justify-center">
                  {/^[A-Za-z0-9]+$/.test(f.icon) ? (
                    <Icon name={f.icon as PhosphorIconsType} size="xl" weight="bold" />
                  ) : (
                    f.icon
                  )}
                </div>
              }
            />
          </GridCol>
        ))}
      </Grid>
    </Block>
  )
}
