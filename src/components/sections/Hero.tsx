"use client";

import { Hero, Button } from "@shohojdhara/atomix";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaUrl: string;
  backgroundImage?: SanityImageSource;
}

export function HeroSection({
  headline,
  subheadline,
  ctaLabel,
  ctaUrl,
  backgroundImage,
}: HeroSectionProps) {
  return (
    <Hero
      fullViewportHeight
      title={headline}
      text={subheadline}
      backgroundImageSrc={
        backgroundImage ? urlFor(backgroundImage).width(1920).url() : undefined
      }
      actions={
        <Button as="a" href={ctaUrl} variant="primary" glass size="lg">
          {ctaLabel}
        </Button>
      }
    />
  );
}
