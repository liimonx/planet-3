'use client'

import { Block, Card, Grid, GridCol, Icon, SectionIntro } from '@shohojdhara/atomix'
import type { PhosphorIconsType } from '@shohojdhara/atomix'

interface Feature {
  title: string
  description: string
  icon: string
}

const FEATURE_TONES = ['brand', 'info', 'warning', 'success'] as const

const FEATURE_PROOF_POINTS = [
  { icon: 'Gauge', label: '30–200 Mbps Plans' },
  { icon: 'PlugsConnected', label: 'Fiber-Optic Network' },
  { icon: 'MapPin', label: 'Nationwide Coverage' },
] as const

export function FeaturesSection({ features }: { features: Feature[] }) {
  const items = Array.isArray(features)
    ? features.filter(
        (feature) =>
          typeof feature?.title === 'string' &&
          feature.title.trim().length > 0 &&
          typeof feature?.description === 'string' &&
          feature.description.trim().length > 0
      )
    : []

  if (items.length === 0) return null

  return (
    <Block id="features" spacing="lg" className="features-section">
      <SectionIntro
        title="Why Choose Us"
        label="Everything you need for a seamless internet experience"
        alignment="center"
      />

      <Grid className="features-grid u-mt-10 u-grid u-grid-cols-1 u-grid-cols-md-2 u-gap-6">
        {items.map((feature, index) => {
          const tone = FEATURE_TONES[index % FEATURE_TONES.length]
          const indexLabel = String(index + 1).padStart(2, '0')
          const isIconName =
            typeof feature.icon === 'string' && /^[A-Za-z0-9]+$/.test(feature.icon)

          return (
            <GridCol key={`${feature.title}-${index}`} className="u-h-full">
              <Card
                size="lg"
                className={`feature-card feature-card--${tone} u-h-full u-overflow-hidden`}
                header={
                  <div className="feature-card__top u-flex u-items-start u-justify-between u-gap-4">
                    <span className="feature-card__icon u-inline-flex u-items-center u-justify-center">
                      {isIconName ? (
                        <Icon
                          name={feature.icon as PhosphorIconsType}
                          size="lg"
                          weight="duotone"
                        />
                      ) : (
                        feature.icon
                      )}
                    </span>
                    <span
                      className="feature-card__index u-select-none u-font-bold u-leading-none"
                      aria-hidden="true"
                    >
                      {indexLabel}
                    </span>
                  </div>
                }
                title={feature.title}
                text={feature.description}
              />
            </GridCol>
          )
        })}
      </Grid>

      <div className="features-proof u-mt-10 u-mx-auto u-flex u-flex-wrap u-items-center u-justify-center u-gap-3 u-rounded-xl u-border u-px-5 u-py-3">
        {FEATURE_PROOF_POINTS.map((point) => (
          <span
            key={point.label}
            className="features-proof__item u-inline-flex u-items-center u-gap-2 u-text-sm u-font-medium"
          >
            <Icon name={point.icon as PhosphorIconsType} size="sm" weight="fill" />
            {point.label}
          </span>
        ))}
      </div>
    </Block>
  )
}
