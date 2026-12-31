'use client'

import {
  Badge,
  Block,
  Button,
  Card,
  Grid,
  GridCol,
  Icon,
  List,
  SectionIntro,
} from '@shohojdhara/atomix'

interface Package {
  name: string
  price: number
  speed: string | number
  features?: string[] | null
  badge?: string | null
  isHighlighted?: boolean | null
  ctaLabel?: string | null
}

interface PackagesSectionProps {
  packages: Package[]
  ctaLabel?: string
  ctaUrl?: string
}

/**
 * Shown when the CMS does not have a full package list yet, so the pricing
 * section never renders half-empty. CMS entries override matching speeds.
 */
const FALLBACK_PACKAGES: Package[] = [
  { name: '30 Mbps', price: 525, speed: '30' },
  { name: '40 Mbps', price: 630, speed: '40' },
  { name: '50 Mbps', price: 750, speed: '50' },
  { name: '60 Mbps', price: 850, speed: '60' },
  { name: '80 Mbps', price: 1050, speed: '80' },
  { name: '100 Mbps', price: 1260, speed: '100' },
  { name: '150 Mbps', price: 1575, speed: '150' },
  { name: '200 Mbps', price: 2100, speed: '200' },
]

const DEFAULT_CTA_LABEL = 'Call Now'
const DEFAULT_CTA_URL = 'tel:09638600400'

/** Vivid speed tiers inspired by the Planet 3 package poster. */
const PACKAGE_TONES = [
  'teal',
  'azure',
  'violet',
  'amber',
  'rose',
  'green',
  'indigo',
  'crimson',
] as const

function getSpeedValue(pkg: Package): string {
  const source = `${pkg.speed ?? ''} ${pkg.name ?? ''}`.trim()
  const match = source.match(/\d+(?:\.\d+)?/)
  return match?.[0] ?? '—'
}

function getPriceValue(price: Package['price']): string {
  return typeof price === 'number' && Number.isFinite(price)
    ? price.toLocaleString('en-US')
    : '—'
}

function getSpeedRank(pkg: Package): number {
  const speed = Number(getSpeedValue(pkg))
  return Number.isFinite(speed) ? speed : Number.MAX_SAFE_INTEGER
}

function getDisplayPackages(packages: Package[]): Package[] {
  const cmsPackages = Array.isArray(packages) ? packages : []
  const cmsBySpeed = new Map(cmsPackages.map((pkg) => [getSpeedValue(pkg), pkg]))
  const fallbackBySpeed = new Map(FALLBACK_PACKAGES.map((pkg) => [getSpeedValue(pkg), pkg]))

  const merged = FALLBACK_PACKAGES.map(
    (fallback) => cmsBySpeed.get(getSpeedValue(fallback)) ?? fallback
  )

  for (const pkg of cmsPackages) {
    if (!fallbackBySpeed.has(getSpeedValue(pkg))) {
      merged.push(pkg)
    }
  }

  return merged.sort((a, b) => getSpeedRank(a) - getSpeedRank(b))
}

export function PackagesSection({ packages, ctaLabel, ctaUrl }: PackagesSectionProps) {
  const displayPackages = getDisplayPackages(packages)
  const resolvedCtaUrl = ctaUrl?.trim() || DEFAULT_CTA_URL
  const fallbackCtaLabel = ctaLabel?.trim() || DEFAULT_CTA_LABEL

  return (
    <Block id="packages" spacing="lg" background="secondary">
      <SectionIntro
        title="Choose Your Plan"
        label="Fast, reliable internet for every need"
        alignment="center"
      />

      <Grid className="packages-grid u-mt-10">
        {displayPackages.map((pkg, index) => {
          const speed = getSpeedValue(pkg)
          const price = getPriceValue(pkg.price)
          const features = (pkg.features ?? []).filter(
            (feature): feature is string => typeof feature === 'string' && feature.trim().length > 0
          )
          const badge = pkg.badge?.trim()
          const featured = Boolean(pkg.isHighlighted)
          const actionLabel = pkg.ctaLabel?.trim() || fallbackCtaLabel
          const tone = PACKAGE_TONES[index % PACKAGE_TONES.length]

          return (
            <GridCol key={`${speed}-${index}`} xs={12} sm={6} lg={3}>
              <Card
                className={`package-card package-card--${tone} ${
                  featured ? 'package-card--featured' : ''
                } u-h-full u-cursor-default`}
                aria-label={`${pkg.name?.trim() || `${speed} Mbps`} package: ${speed} Mbps for ${price} Tk per month`}
              >
                <div className="package-card__header u-flex u-flex-column u-items-center u-text-center">
                  {badge && (
                    <Badge
                      label={badge}
                      variant="light"
                      size="sm"
                      className="package-card__badge"
                    />
                  )}
                  <span className="package-card__gauge u-inline-flex u-items-center u-justify-center">
                    <Icon name="Gauge" size={56} weight="bold" />
                  </span>
                  <span className="package-card__speed u-font-bold u-leading-none">{speed}</span>
                  <span className="package-card__unit u-font-semibold">Mbps</span>
                </div>

                <div className="package-card__body u-flex u-flex-column u-items-center u-text-center">
                  <div className="package-card__price-wrap u-flex u-flex-column u-items-center">
                    <span className="package-card__price u-font-bold u-leading-none">{price}</span>
                    <span className="package-card__currency u-font-semibold">
                      Tk <span className="package-card__period u-font-normal">/month</span>
                    </span>
                  </div>

                  {features.length > 0 && (
                    <div className="package-card__features u-w-full u-border-t">
                      <List variant="dash">
                        {features.map((feature) => (
                          <List.Item
                            key={feature}
                            className="u-text-sm u-text-secondary-emphasis"
                          >
                            {feature}
                          </List.Item>
                        ))}
                      </List>
                    </div>
                  )}

                  <div className="package-card__actions u-w-full">
                    <Button
                      as="a"
                      href={resolvedCtaUrl}
                      variant={featured ? 'dark' : 'primary'}
                      rounded
                      fullWidth
                      aria-label={`${actionLabel} — ${speed} Mbps plan`}
                    >
                      {actionLabel}
                    </Button>
                  </div>
                </div>
              </Card>
            </GridCol>
          )
        })}
      </Grid>
    </Block>
  )
}
