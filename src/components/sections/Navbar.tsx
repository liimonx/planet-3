'use client'

import { Navbar, Nav, NavItem, Button, Container } from '@shohojdhara/atomix'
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
    <Navbar>
      <Container>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            {logo && (
              <Image
                src={urlFor(logo).width(120).url()}
                alt={siteName}
                width={120}
                height={40}
              />
            )}
            {!logo && <span className="font-bold text-xl">{siteName}</span>}
          </div>
          <Nav>
            <NavItem href="#packages">Packages</NavItem>
            <NavItem href="#features">Features</NavItem>
            <NavItem href="#testimonials">Testimonials</NavItem>
            <NavItem href="#faq">FAQ</NavItem>
          </Nav>
          {ctaLabel && ctaUrl && (
            <Button as="a" href={ctaUrl} variant="primary" size="sm">
              {ctaLabel}
            </Button>
          )}
        </div>
      </Container>
    </Navbar>
  )
}
