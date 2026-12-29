# Deployment

## Next.js → Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/your-org/isp-landing-page.git
git push -u origin main
```

### 2. Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Add environment variables:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_read_token
SANITY_REVALIDATE_SECRET=your_webhook_secret
```

4. Deploy

---

## Sanity Studio

The studio is embedded in the Next.js app at `/studio`, so it deploys automatically with Vercel.

To also host a standalone studio on Sanity's CDN:

```bash
npx sanity deploy
```

---

## On-Demand ISR Revalidation

### 1. Create the revalidation API route

```ts
// src/app/api/revalidate/route.ts
import { revalidatePath } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')

  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
  }

  revalidatePath('/')
  return NextResponse.json({ revalidated: true })
}
```

### 2. Add Sanity Webhook

1. Go to [sanity.io/manage](https://sanity.io/manage) → your project → **API** → **Webhooks**
2. Add a new webhook:
   - URL: `https://your-domain.com/api/revalidate?secret=your_webhook_secret`
   - Trigger on: **Create, Update, Delete**
   - Dataset: `production`

---

## Production Checklist

- [ ] All env variables set in Vercel
- [ ] Sanity CORS origins include your production domain
- [ ] Sanity webhook configured and tested
- [ ] `next.config.ts` includes Sanity image domains
- [ ] Studio access restricted (Sanity user roles configured)
