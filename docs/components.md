# Components

All section components live in `src/components/sections/`. They are **server components** by default and receive typed props from the parent page.

---

## Section Components

### `Navbar`

Displays the site logo, navigation links, and a CTA button.

Props:
```ts
{
  siteName: string
  logo: SanityImageSource
  ctaLabel: string
  ctaUrl: string
}
```

Atomix components used: `Button`, `Container`

---

### `Hero`

Full-width banner with headline, subheadline, and a CTA button.

Props:
```ts
{
  headline: string
  subheadline: string
  ctaLabel: string
  ctaUrl: string
  backgroundImage: SanityImageSource
}
```

Atomix components used: `Button`, `Container`, `Heading`, `Text`

---

### `Packages`

Pricing cards grid showing internet plans.

Props:
```ts
{
  packages: Array<{
    name: string
    price: number
    speed: string
    features: string[]
    badge?: string
    isHighlighted: boolean
    ctaLabel: string
  }>
}
```

Atomix components used: `Card`, `Badge`, `Icon`, `Container`, `SectionIntro`, `Grid`, `GridCol`

---

### `Features`

Icon grid highlighting key service benefits.

Props:
```ts
{
  features: Array<{
    title: string
    description: string
    icon: string
  }>
}
```

Atomix components used: `Card`, `Icon`, `Grid`

---

### `Testimonials`

Editorial review wall with an aggregate rating summary, a brand spotlight quote, tone-coded review cards, and a wide closing review tied to each customer's package.

Props:
```ts
{
  testimonials: Array<{
    name: string
    avatar: SanityImageSource
    quote: string
    rating: number
  }>
}
```

Atomix components used: `Block`, `SectionIntro`, `Card`, `Avatar`, `AvatarGroup`, `Badge`, `Rating`, `Icon`

---

### `Faq`

Accordion-style frequently asked questions.

Props:
```ts
{
  items: Array<{
    question: string
    answer: string
  }>
}
```

Atomix components used: `Accordion`

---

### `Footer`

Site footer built with Atomix's `Footer`, `FooterSection`, and `FooterLink` composition. Brand details come from `siteSettings`, social links are passed to `Footer`'s `socialLinks` prop, and links render as grouped sections.

Props:
```ts
{
  brand?: string
  brandLogo?: SanityImageSource
  brandDescription?: string
  copyright?: string
  sections?: Array<{
    title: string
    links: Array<{ label: string; url: string }>
  }>
  socialLinks?: Array<{ platform: string; url: string; label?: string }>
  layout?: 'columns' | 'centered' | 'minimal' | 'stacked' | 'flexible' | 'sidebar' | 'wide'
  showBackToTop?: boolean
}
```

Atomix components used: `Footer`, `FooterSection`, `FooterLink`

---

## Shared UI

### `PortableTextRenderer`

Wraps Sanity's `PortableText` component with Atomix typography styles for rendering rich text fields.

```tsx
// src/components/ui/PortableTextRenderer.tsx
import { PortableText } from 'next-sanity'

export function PortableTextRenderer({ value }: { value: unknown }) {
  return <PortableText value={value} />
}
```

---

## Component Data Flow

```
page.tsx (async server component)
  └── fetches all section data via GROQ
  └── passes typed props to each section

  ├── <Navbar {...navbarData} />
  ├── <Hero {...heroData} />
  ├── <Packages packages={packagesData} />
  ├── <Features features={featuresData} />
  ├── <Testimonials testimonials={testimonialsData} />
  ├── <Faq items={faqData} />
  └── <FooterSection {...footerData} brand={siteName} brandLogo={logo} brandDescription={tagline} />
```
