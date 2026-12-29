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
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-8">
          <div className="flex flex-wrap gap-4">
            {links.map((link) => (
              <FooterLink key={link.label} href={link.url}>
                {link.label}
              </FooterLink>
            ))}
          </div>
          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <FooterSocialLink
                key={s.platform}
                platform={toSocialPlatform(s.platform)}
                url={s.url}
                label={s.platform}
              />
            ))}
          </div>
          <p className="text-sm text-gray-500">{copyright}</p>
        </div>
      </Container>
    </Footer>
  )
}
