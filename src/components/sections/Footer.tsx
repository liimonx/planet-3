'use client'

import { Footer, FooterLink, FooterSocialLink, Container } from '@shohojdhara/atomix'

interface FooterProps {
  copyright: string
  links: { label: string; url: string }[]
  socialLinks: { platform: string; url: string }[]
}

const VALID_PLATFORMS = ['facebook', 'twitter', 'instagram', 'linkedin', 'youtube', 'github', 'discord', 'tiktok', 'custom'] as const
type SocialPlatform = typeof VALID_PLATFORMS[number]

function toSocialPlatform(p: string): SocialPlatform {
  return VALID_PLATFORMS.includes(p as SocialPlatform) ? (p as SocialPlatform) : 'custom'
}

export function FooterSection_({ copyright, links, socialLinks }: FooterProps) {
  return (
    <Footer>
      <Container>
        <div className="u-flex u-flex-column u-flex-md-row u-items-center u-justify-between u-gap-4 u-py-8">
          <div className="u-flex u-flex-wrap u-gap-4">
            {links.map((link) => (
              <FooterLink key={link.label} href={link.url}>
                {link.label}
              </FooterLink>
            ))}
          </div>
          <div className="u-flex u-gap-3">
            {socialLinks.map((s) => (
              <FooterSocialLink
                key={s.platform}
                platform={toSocialPlatform(s.platform)}
                url={s.url}
                label={s.platform}
              />
            ))}
          </div>
          <p className="u-text-sm u-text-tertiary-emphasis">{copyright}</p>
        </div>
      </Container>
    </Footer>
  )
}
