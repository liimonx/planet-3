'use client'

import { Container, Button, Icon, River, Block } from '@shohojdhara/atomix'
import type { RiverContentColumn } from '@shohojdhara/atomix'
import type { SanityImageSource } from '@sanity/image-url'
import { urlFor } from '@/sanity/lib/image'

interface CoverageArea {
  title?: string | null
  description?: string | null
}

export interface CoverageData {
  title?: string | null
  description?: string | null
  image?: SanityImageSource | null
  imageAlt?: string | null
  captionTitle?: string | null
  captionText?: string | null
  areas?: CoverageArea[] | null
  ctaLabel?: string | null
  ctaUrl?: string | null
}

interface CoverageSectionProps {
  coverage?: CoverageData | null
  ctaUrl?: string
}

function cleanText(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

function getAreas(areas: CoverageArea[] | null | undefined) {
  return (Array.isArray(areas) ? areas : [])
    .map((area) => ({
      title: cleanText(area?.title),
      description: cleanText(area?.description) ?? '',
    }))
    .filter((area): area is { title: string; description: string } => Boolean(area.title))
}

export function CoverageSection({ coverage, ctaUrl }: CoverageSectionProps) {
  const title = cleanText(coverage?.title)
  const description = cleanText(coverage?.description)
  const captionTitle = cleanText(coverage?.captionTitle)
  const captionText = cleanText(coverage?.captionText)
  const ctaLabel = cleanText(coverage?.ctaLabel)
  const resolvedCtaUrl = cleanText(coverage?.ctaUrl) ?? cleanText(ctaUrl)
  const areas = getAreas(coverage?.areas)
  const imageSrc = coverage?.image
    ? urlFor(coverage.image).width(1200).height(750).fit('crop').url()
    : undefined
  const imageAlt = cleanText(coverage?.imageAlt)

  const contentColumns: RiverContentColumn[] = [
    {
      type: 'title',
      content: (
        <h2 id="coverage-heading" className="c-river__title">
          {title}
        </h2>
      ),
    },
    {
      type: 'text',
      content: (
        <>
          <p className="c-river__text">{description}</p>
          <ul className="coverage-areas">
            {areas.map((area) => (
              <li key={area.title} className="coverage-areas__item">
                <span className="coverage-areas__icon" aria-hidden="true">
                  <Icon name="MapPin" size="md" weight="bold" className='u-text-primary' />
                </span>
                <div className="coverage-areas__body">
                  <h3 className="coverage-areas__title">{area.title}</h3>
                  {area.description && (
                    <p className="coverage-areas__description">{area.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </>
      ),
    },
  ]

  return (
      <Block className='coverage-river' container={{type: 'fluid'}}>
        <River
          className="coverage-river"
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          contentColumns={contentColumns}
          actions={
            <Button
              as="a"
              href={resolvedCtaUrl}
              variant="primary"
              size="lg"
              className="coverage-cta"
            >
              {ctaLabel}
            </Button>
          }
        />
        <Container>
         <div className="coverage-caption">
          <p className="coverage-caption__title">{captionTitle}</p>
          <p className="coverage-caption__text">{captionText}</p>
        </div>
        </Container>
       </Block>
  )
}
