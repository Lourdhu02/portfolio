import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { TRUTH } from '@/content/truth'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { GridOverlay } from '@/components/GridOverlay'
import { Sweep } from '@/components/Sweep'
import { MotionLayer } from '@/components/MotionLayer'
import { siteAddress } from '@/lib/site'
import './globals.css'

// Archivo, one variable file: weight 400 to 600, width 80 to 100.
const archivo = localFont({
  src: './fonts/archivo.woff2',
  weight: '400 600',
  variable: '--font-archivo',
  display: 'swap',
  adjustFontFallback: 'Arial',
  declarations: [{ prop: 'font-stretch', value: '80% 100%' }],
})

// The italic is used by a few phrases in two notes, so it loads only when a page asks for it.
const archivoItalic = localFont({
  src: './fonts/archivo-italic.woff2',
  weight: '400 600',
  style: 'italic',
  variable: '--font-archivo-italic',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Arial',
})

const { name, pitch, links } = TRUTH.identity

/**
 * Site-wide defaults only. Each page sets its own canonical address and share
 * card, so a page without them (the 404) does not inherit the homepage's.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteAddress()),
  title: { default: `${name}, machine learning engineer`, template: `%s · ${name}` },
  description: pitch,
}

/** Profiles that are the person, for rel="me" and JSON-LD sameAs. Projects, docs and packages are not. */
const profiles = [
  links.github,
  links.githubEngines,
  links.linkedin,
  links.huggingface,
  links.kaggle,
  links.x,
  links.instagram,
]

/** JSON for an inline script: no character in it can close the tag or start markup. */
const scriptJson = (value: unknown) =>
  JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f2f0ea',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${archivoItalic.variable}`}>
      <head>
        {profiles.map((url) => (
          <link key={url} rel="me" href={url} />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: scriptJson({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name,
              jobTitle: TRUTH.identity.role,
              url: siteAddress(),
              worksFor: { '@type': 'Organization', name: TRUTH.identity.company },
              sameAs: profiles,
            }),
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
        <Sweep />
        <MotionLayer />
      </body>
    </html>
  )
}
