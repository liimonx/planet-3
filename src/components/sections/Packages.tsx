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

      <Grid className="u-mt-8">
        {displayPackages.map((pkg, index) => {
          const speed = getSpeedValue(pkg)
          const price = getPriceValue(pkg.price)
          const features = (pkg.features ?? []).filter(
            (feature): feature is string => typeof feature === 'string' && feature.trim().length > 0
          )
          const badge = pkg.badge?.trim()
          const featured = Boolean(pkg.isHighlighted)
          const actionLabel = pkg.ctaLabel?.trim() || fallbackCtaLabel

          return (
            <GridCol key={`${speed}-${index}`} xs={12} sm={6} lg={3}>
              <Card
                size="lg"
                elevation="sm"
                hoverable
                className={`u-h-100 u-cursor-default ${
                  featured ? 'u-bg-brand-subtle u-border-brand-subtle' : ''
                }`}
                aria-label={`${pkg.name?.trim() || `${speed} Mbps`} package: ${speed} Mbps for ${price} Tk per month`}
                actions={
                  <Button
                    as="a"
                    href={resolvedCtaUrl}
                    variant={featured ? 'dark' : 'primary'}
                    size="sm"
                    rounded
                    fullWidth
                    aria-label={`${actionLabel} — ${speed} Mbps plan`}
                  >
                    {actionLabel}
                  </Button>
                }
              >
                <div className="u-flex u-items-center u-justify-between u-gap-2">
                  <span
                    className={`u-inline-flex u-items-center u-justify-center u-rounded-circle u-p-2 u-text-brand-emphasis ${
                      featured ? 'u-bg-primary-subtle' : 'u-bg-brand-subtle'
                    }`}
                  >
                    <Icon name="Gauge" size="md" weight="bold" />
                  </span>
                  {badge && (
                    <Badge
                      label={badge}
                      variant={featured ? 'light' : 'primary'}
                      size="sm"
                    />
                  )}
                </div>

                <div className="u-flex u-flex-column u-gap-1 u-mt-4">
                  <div className="u-flex u-items-baseline u-gap-2">
                    <span className="u-text-3xl u-font-bold u-leading-none">{speed}</span>
                    <span className="u-text-sm u-font-semibold u-text-secondary-emphasis">
                      Mbps
                    </span>
                  </div>
                  <div className="u-flex u-items-baseline u-gap-2">
                    <span className="u-text-2xl u-font-bold u-leading-none">{price}</span>
                    <span className="u-text-sm u-font-semibold u-text-secondary-emphasis">
                      Tk
                    </span>
                    <span className="u-text-xs u-font-medium u-text-secondary-emphasis">
                      /month
                    </span>
                  </div>
                </div>

                {features.length > 0 && (
                  <div className="u-border-t u-mt-4 u-pt-3">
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
              </Card>
            </GridCol>
          )
        })}
      </Grid>
    </Block>
  )
}
