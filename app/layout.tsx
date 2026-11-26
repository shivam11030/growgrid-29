import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const body = Geist({ subsets: ['latin'], variable: '--font-body' })
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: {
    default: 'GrowGrid: Learn, grow and get opportunities as a college student',
    template: '%s | GrowGrid',
  },
  description:
    'GrowGrid brings structured learning, scholarships, hackathons, events and internships together in one personalised dashboard for college students.',
  applicationName: 'GrowGrid',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf3' },
    { media: '(prefers-color-scheme: dark)', color: '#10201a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="antialiased">
        {children}
        <Toaster richColors position="top-center" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
