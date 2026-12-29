# Project Structure

```
isp-landing-page/
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout with AtomixProvider
│   │   ├── page.tsx                    # Landing page (composes all sections)
│   │   └── studio/
│   │       └── [[...tool]]/
│   │           └── page.tsx            # Embedded Sanity Studio
│   │
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Packages.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── Faq.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/
│   │       └── PortableTextRenderer.tsx  # Sanity portable text wrapper
│   │
│   └── sanity/
│       ├── lib/
│       │   ├── client.ts               # Sanity client config
│       │   ├── image.ts                # Image URL builder
│       │   └── queries.ts              # All GROQ queries
│       ├── schemas/
│       │   ├── index.ts                # Schema registry
│       │   ├── siteSettings.ts
│       │   ├── hero.ts
│       │   ├── packages.ts
│       │   ├── features.ts
│       │   ├── testimonials.ts
│       │   ├── faq.ts
│       │   └── footer.ts
│       └── sanity.config.ts            # Sanity studio config
│
├── public/                             # Static assets
├── docs/                               # Project documentation
├── .env.local                          # Environment variables
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Key Conventions

- All Sanity data fetching happens at the **page or section level** using async server components
- Each section component accepts typed props — no direct Sanity calls inside leaf components
- GROQ queries are centralized in `src/sanity/lib/queries.ts`
- Images go through `@sanity/image-url` builder defined in `src/sanity/lib/image.ts`
