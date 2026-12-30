'use client'

import { Navbar, Nav, NavItem, Button, Container, ColorModeToggle } from '@shohojdhara/atomix'
import type { SanityImageSource } from '@sanity/image-url'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'

interface NavbarSectionProps {
  siteName: string
  logo?: SanityImageSource
  ctaLabel?: string
  ctaUrl?: string
}

export function NavbarSection({ siteName, logo, ctaLabel, ctaUrl }: NavbarSectionProps) {
  return (
    <Navbar position='fixed' glass={{blurAmount: 4}}>
      <Container>
        <div className="u-flex u-items-center u-justify-between u-w-full">
          <div className="u-flex u-items-center u-gap-2">
            {logo && (
              <Image
                src={urlFor(logo).width(120).url()}
                alt={siteName}
                width={120}
                height={40}
              />
            )}
            {!logo && <span className="u-font-bold u-text-xl">{siteName}</span>}
          </div>
          <Nav>
            <NavItem href="#packages">Packages</NavItem>
            <NavItem href="#coverage">Coverage</NavItem>
            <NavItem href="#features">Features</NavItem>
            <NavItem href="#testimonials">Testimonials</NavItem>
            <NavItem href="#faq">FAQ</NavItem>
          </Nav>
          <div className="u-flex u-items-center u-gap-2">
            {ctaLabel && ctaUrl && (
              <Button as="a" href={ctaUrl} variant="primary" size="sm">
                {ctaLabel}
              </Button>
            )}
            <ColorModeToggle />
          </div>
        </div>
      </Container>
    </Navbar>
  )
}
