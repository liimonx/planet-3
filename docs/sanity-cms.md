# Sanity CMS

## Studio Access

The Sanity Studio is embedded in the Next.js app at `/studio`.

- Local: [http://localhost:3000/studio](http://localhost:3000/studio)
- Production: `https://your-domain.com/studio`

---

## Environment Variables

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_read_token
```

---

## Schemas

### `siteSettings`
Singleton document for global site config.

| Field | Type | Description |
|---|---|---|
| `siteName` | string | Brand/company name |
| `logo` | image | Site logo |
| `phone` | string | Contact phone number |
| `email` | string | Contact email |
| `address` | string | Physical address |

---

### `hero`
Main banner section.

| Field | Type | Description |
|---|---|---|
| `headline` | string | Main heading |
| `subheadline` | string | Supporting text |
| `ctaLabel` | string | Button label |
| `ctaUrl` | string | Button link |
| `backgroundImage` | image | Hero background |

---

### `package`
Internet plan/pricing card.

| Field | Type | Description |
|---|---|---|
| `name` | string | Plan name (e.g. Basic, Pro) |
| `price` | number | Monthly price |
| `speed` | string | Speed (e.g. 100 Mbps) |
| `features` | array of string | List of included features |
| `badge` | string | Optional label (e.g. Most Popular) |
| `isHighlighted` | boolean | Highlight this card |
| `ctaLabel` | string | Button label |

---

### `feature`
A single feature highlight item.

| Field | Type | Description |
|---|---|---|
| `title` | string | Feature title |
| `description` | text | Short description |
| `icon` | string | Icon name or emoji |

---

### `testimonial`
Customer review.

| Field | Type | Description |
|---|---|---|
| `name` | string | Customer name |
| `avatar` | image | Customer photo |
| `quote` | text | Review text |
| `rating` | number | 1–5 star rating |

---

### `faqItem`
FAQ entry.

| Field | Type | Description |
|---|---|---|
| `question` | string | The question |
| `answer` | text | The answer |
| `order` | number | Display order |

---

### `footer`
Footer content.

| Field | Type | Description |
|---|---|---|
| `copyright` | string | Copyright text |
| `sections` | array | Titled link groups rendered as `FooterSection`s |
| `socialLinks` | array | Social media URLs |

---

## GROQ Queries

All queries live in `src/sanity/lib/queries.ts`.

### Hero
```groq
*[_type == "hero"][0] {
  headline,
  subheadline,
  ctaLabel,
  ctaUrl,
  backgroundImage
}
```

### Packages
```groq
*[_type == "package"] | order(_createdAt asc) {
  name,
  price,
  speed,
  features,
  badge,
  isHighlighted,
  ctaLabel
}
```

### Features
```groq
*[_type == "feature"] | order(_createdAt asc) {
  title,
  description,
  icon
}
```

### Testimonials
```groq
*[_type == "testimonial"] | order(_createdAt asc) {
  name,
  avatar,
  quote,
  rating
}
```

### FAQ
```groq
*[_type == "faqItem"] | order(order asc) {
  question,
  answer
}
```

### Footer
```groq
*[_type == "footer"][0] {
  copyright,
  sections[] {
    title,
    links[] { label, url }
  },
  socialLinks
}
```

---

## ISR Revalidation

Each fetch uses `next: { revalidate: 60 }` for 60-second ISR.

For instant updates, set up a **Sanity webhook** pointing to:

```
POST https://your-domain.com/api/revalidate
```

With the secret set in `.env.local`:

```env
SANITY_REVALIDATE_SECRET=your_webhook_secret
```
