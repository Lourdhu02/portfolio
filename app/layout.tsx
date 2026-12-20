import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { TRUTH } from '@/content/truth'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { GridOverlay } from '@/components/GridOverlay'
import { siteAddress } from '@/lib/site'
import './globals.css'

// Archivo, one variable file: weight 400 to 600, width 80 to 100.
const archivo = localFont({
  src: [
    { path: './fonts/archivo.woff2', weight: '400 600', style: 'normal' },
    { path: './fonts/archivo-italic.woff2', weight: '400 600', style: 'italic' },
  ],
  variable: '--font-archivo',
  display: 'swap',
  adjustFontFallback: 'Arial',
  declarations: [{ prop: 'font-stretch', value: '80% 100%' }],
})

const { name, pitch, links } = TRUTH.identity
const title = `${name}, machine learning engineer`

export const metadata: Metadata = {
  metadataBase: new URL(siteAddress()),
  title: { default: title, template: `%s · ${name}` },
  description: pitch,
  alternates: { canonical: siteAddress() },
  openGraph: {
    type: 'website',
    siteName: name,
    title,
    description: pitch,
    url: siteAddress(),
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sameAs = [...new Set(Object.values(links).filter((url) => url.startsWith('https://')))]
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        {sameAs.map((url) => (
          <link key={url} rel="me" href={url} />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name,
              jobTitle: TRUTH.identity.role,
              url: siteAddress(),
              worksFor: { '@type': 'Organization', name: TRUTH.identity.company },
              sameAs,
            }).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <GridOverlay />
      </body>
    </html>
  )
}
