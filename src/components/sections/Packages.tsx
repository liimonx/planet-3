'use client'

import { Container, Card, Badge, Button, Grid, GridCol, SectionIntro } from '@shohojdhara/atomix'

interface Package {
  name: string
  price: number
  speed: string
  features: string[]
  badge?: string
  isHighlighted: boolean
  ctaLabel: string
}

export function PackagesSection({ packages }: { packages: Package[] }) {
  return (
    <section id="packages" className="py-20">
      <Container>
        <SectionIntro
          title="Choose Your Plan"
          label="Fast, reliable internet for every need"
          alignment="center"
        />
        <Grid className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <GridCol key={pkg.name}>
              <Card
                title={pkg.name}
                header={
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">{pkg.name}</h3>
                    {pkg.badge && <Badge label={pkg.badge} variant="primary" />}
                  </div>
                }
                text={
                  <div>
                    <div className="mt-2">
                      <span className="text-4xl font-bold">${pkg.price}</span>
                      <span className="text-sm text-gray-500">/mo</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{pkg.speed}</p>
                    <ul className="mt-4 space-y-2">
                      {(pkg.features ?? []).map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <span className="text-green-500">✓</span> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                }
                actions={
                  <Button variant={pkg.isHighlighted ? 'primary' : 'secondary'} className="w-full">
                    {pkg.ctaLabel}
                  </Button>
                }
              />
            </GridCol>
          ))}
        </Grid>
      </Container>
    </section>
  )
}
