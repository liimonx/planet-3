'use client'

import {
  Footer,
  FooterLink,
  FooterSection as AtomixFooterSection,
} from '@shohojdhara/atomix'
import type { FooterLayout, SocialLink, SocialPlatform } from '@shohojdhara/atomix'
import type { SanityImageSource } from '@sanity/image-url'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'

export interface FooterLinkItem {
  label?: string | null
  url?: string | null
}

export interface FooterLinkGroup {
  title?: string | null
  links?: FooterLinkItem[] | null
}

export interface FooterSocialLinkItem {
  platform?: string | null
  url?: string | null
  label?: string | null
}

interface SiteFooterProps {
  brand?: string | null
  brandLogo?: SanityImageSource | null
  brandDescription?: string | null
  copyright?: string | null
  sections?: FooterLinkGroup[] | null
  socialLinks?: FooterSocialLinkItem[] | null
  layout?: FooterLayout
  showBackToTop?: boolean
}

const SUPPORTED_SOCIAL_PLATFORMS: ReadonlySet<SocialPlatform> = new Set([
  'facebook',
  'twitter',
  'instagram',
  'linkedin',
  'youtube',
  'github',
  'discord',
  'tiktok',
  'pinterest',
  'snapchat',
  'whatsapp',
  'telegram',
  'reddit',
  'twitch',
  'spotify',
  'dribbble',
  'behance',
  'medium',
  'dev',
  'codepen',
  'custom',
])

const SOCIAL_PLATFORM_ALIASES: Record<string, SocialPlatform> = {
  x: 'twitter',
  'twitter/x': 'twitter',
  'dev.to': 'dev',
}

const EXTERNAL_URL_PATTERN = /^(https?:)?\/\//i

function cleanText(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

function cleanLinks(links: FooterLinkItem[] | null | undefined): Array<{ label: string; url: string }> {
  return (Array.isArray(links) ? links : [])
    .map((link) => ({
      label: cleanText(link?.label),
      url: cleanText(link?.url),
    }))
    .filter((link): link is { label: string; url: string } => Boolean(link.label && link.url))
}

function toSocialLink(item: FooterSocialLinkItem): SocialLink | null {
  const url = cleanText(item?.url)
  if (!url) return null

  const rawPlatform = cleanText(item?.platform)?.toLowerCase().replace(/^@/, '') ?? ''
  const normalizedPlatform = SOCIAL_PLATFORM_ALIASES[rawPlatform] ?? (rawPlatform as SocialPlatform)
  const platform = SUPPORTED_SOCIAL_PLATFORMS.has(normalizedPlatform)
    ? normalizedPlatform
    : 'custom'

  const providedLabel = cleanText(item?.label)
  const customLabel =
    platform === 'custom'
      ? rawPlatform
        ? rawPlatform.charAt(0).toUpperCase() + rawPlatform.slice(1)
        : 'Social link'
      : undefined
  const label = providedLabel ?? customLabel

  return label ? { platform, url, label } : { platform, url }
}

function isExternalUrl(url: string): boolean {
  return EXTERNAL_URL_PATTERN.test(url)
}

function renderBrandLogo(logo: SanityImageSource | null | undefined, brand?: string) {
  if (!logo) return undefined
  if (typeof logo === 'string') return logo

  return (
    <Image
      src={urlFor(logo).width(180).url()}
      alt={brand ? `${brand} logo` : 'Brand logo'}
      width={180}
      height={48}
      style={{ objectFit: 'contain' }}
    />
  )
}

export function FooterSection({
  brand,
  brandLogo,
  brandDescription,
  copyright,
  sections,
  socialLinks,
  layout = 'columns',
  showBackToTop = true,
}: SiteFooterProps) {
  const footerBrand = cleanText(brand)
  const footerBrandDescription = cleanText(brandDescription)
  const footerCopyright = cleanText(copyright)

  const displaySections = (Array.isArray(sections) ? sections : [])
    .map((section) => ({
      title: cleanText(section?.title),
      links: cleanLinks(section?.links),
    }))
    .filter((section) => section.links.length > 0)

  const resolvedSocialLinks = (Array.isArray(socialLinks) ? socialLinks : [])
    .map(toSocialLink)
    .filter((link): link is SocialLink => link !== null)

  return (
    <Footer
      className="store-footer"
      aria-label="Site footer"
      brand={footerBrand}
      brandLogo={renderBrandLogo(brandLogo, footerBrand)}
      brandDescription={footerBrandDescription}
      copyright={footerCopyright}
      layout={layout}
      size="md"
      socialLinks={resolvedSocialLinks}
      showDivider
      showBackToTop={showBackToTop}
    >
      {displaySections.map((section, sectionIndex) => (
        <AtomixFooterSection
          key={`${section.title ?? 'section'}-${sectionIndex}`}
          title={section.title}
          collapsible={displaySections.length > 1}
        >
          {section.links.map((link, linkIndex) => (
            <FooterLink
              key={`${link.url}-${linkIndex}`}
              href={link.url}
              external={isExternalUrl(link.url)}
            >
              {link.label}
            </FooterLink>
          ))}
        </AtomixFooterSection>
      ))}
    </Footer>
  )
}
