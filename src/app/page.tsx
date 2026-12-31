import { sanityFetch } from '@/sanity/lib/client'
import {
  siteSettingsQuery,
  heroQuery,
  coverageQuery,
  packagesQuery,
  featuresQuery,
  testimonialsQuery,
  faqQuery,
  footerQuery,
  videoShowcaseQuery,
} from '@/sanity/lib/queries'
import { Suspense } from 'react'
import { NavbarSection } from '@/components/sections/Navbar'
import { HeroSection } from '@/components/sections/Hero'
import { PackagesSection } from '@/components/sections/Packages'
import { CoverageSection } from '@/components/sections/Coverage'
import { FeaturesSection } from '@/components/sections/Features'
import { TestimonialsSection } from '@/components/sections/Testimonials'
import { FaqSection } from '@/components/sections/Faq'
import {
  FooterSection,
  type FooterLinkGroup,
  type FooterSocialLinkItem,
} from '@/components/sections/Footer'
import type { SanityImageSource } from '@sanity/image-url'
import { VideoShowcaseSection } from '@/components/sections/VideoShowcase'

export default async function HomePage() {
  const [siteSettings, hero, coverage, packages, features, testimonials, faq, footer, videoShowcase] =
    await Promise.all([
      sanityFetch(siteSettingsQuery),
      sanityFetch(heroQuery),
      sanityFetch(coverageQuery),
      sanityFetch(packagesQuery),
      sanityFetch(featuresQuery),
      sanityFetch(testimonialsQuery),
      sanityFetch(faqQuery),
      sanityFetch(footerQuery),
      sanityFetch(videoShowcaseQuery),
    ])

  const siteCta = siteSettings as { ctaLabel?: string; ctaUrl?: string } | null
  const siteBrand = siteSettings as {
    siteName?: string
    tagline?: string
    logo?: SanityImageSource
  } | null
  const footerData = footer as {
    copyright?: string
    sections?: FooterLinkGroup[]
    socialLinks?: FooterSocialLinkItem[]
  } | null

  return (
    <>
      {siteSettings && (
        <NavbarSection
          siteName={(siteSettings as any).siteName}
          logo={(siteSettings as any).logo}
          ctaLabel={(siteSettings as any).ctaLabel}
          ctaUrl={(siteSettings as any).ctaUrl}
        />
      )}
      {hero && (
        <HeroSection
          headline={(hero as any).headline}
          subheadline={(hero as any).subheadline}
          ctaLabel={(hero as any).ctaLabel}
          ctaUrl={(hero as any).ctaUrl}
          backgroundImage={(hero as any).backgroundImage}
        />
      )}
      {packages && (
        <PackagesSection
          packages={packages as any}
          ctaLabel={siteCta?.ctaLabel}
          ctaUrl={siteCta?.ctaUrl}
        />
      )}
      <CoverageSection
        coverage={coverage as any}
        ctaUrl={siteCta?.ctaUrl}
      />
      <VideoShowcaseSection data={videoShowcase as any} />
      {features && <FeaturesSection features={features as any} />}
      {testimonials && <Suspense><TestimonialsSection testimonials={testimonials as any} /></Suspense>}
      {faq && <FaqSection items={faq as any} />}
      {footerData && (
        <FooterSection
          brand={siteBrand?.siteName}
          brandLogo={siteBrand?.logo}
          brandDescription={siteBrand?.tagline}
          copyright={footerData.copyright}
          sections={footerData.sections ?? []}
          socialLinks={footerData.socialLinks ?? []}
        />
      )}
    </>
  )
}
