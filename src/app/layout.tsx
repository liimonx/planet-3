import type { Metadata } from 'next'
import { Providers } from '@/components/ui/Providers'
import '@shohojdhara/atomix/styles'
import './globals.css'

export const metadata: Metadata = {
  title: 'ISP Landing Page',
  description: 'Fast, reliable internet for everyone',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
