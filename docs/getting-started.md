# Getting Started

## Prerequisites

- Node.js >= 18
- npm or yarn
- Sanity account — [sanity.io](https://sanity.io)

---

## 1. Create Next.js App

```bash
npx create-next-app@latest isp-landing-page \
  --typescript \
  --no-tailwind \
  --app \
  --src-dir \
  --import-alias "@/*"

cd isp-landing-page
```

---

## 2. Install Dependencies

```bash
# UI library
npm install @shohojdhara/atomix

# Sanity
npm install next-sanity @sanity/image-url
npm install --save-dev @sanity/cli
```

---

## 3. Initialize Sanity Studio

```bash
npx sanity@latest init --env
```

Follow the prompts:
- Create a new project or use an existing one
- Choose dataset: `production`
- Output path: `./sanity`

This generates a `.env.local` with:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_token
```

---

## 4. Configure Atomix

Wrap your root layout with the Atomix provider:

```tsx
// src/app/layout.tsx
import { AtomixProvider } from '@shohojdhara/atomix'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AtomixProvider>{children}</AtomixProvider>
      </body>
    </html>
  )
}
```

---

## 5. Run Development Server

```bash
npm run dev
```

- Landing page: [http://localhost:3000](http://localhost:3000)
- Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)
