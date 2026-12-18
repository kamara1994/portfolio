import type { Metadata, Viewport } from 'next'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import './globals.css'
import './portfolio-upgrades.css'
import VisitTracker from '@/components/VisitTracker'
import NavMemory from '@/components/NavMemory'
import { CANARY_CONFIG } from '@/lib/alerts/canary'
import LiveIcons from '@/components/LiveIcons'
import AIChat from '@/components/AIChat'
import MobileDock from '@/components/MobileDock'
import CursorLight from '@/components/CursorLight'
import { PortfolioTheme } from '@/components/PortfolioTheme'
import { themeInitScript } from '@/lib/theme-init'

const SITE = 'https://josephkamara.vercel.app'
const DESCRIPTION =
  'Cybersecurity engineer building SOC automation, AWS cloud security labs, and AI security tools. Security+, PenTest+, CCNA, PSAA, AWS Solutions Architect – Associate. B.S. Cybersecurity, BYU-Idaho, December 2026.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Joseph Allan Kamara | Cybersecurity · SOC & Cloud Security',
  description: DESCRIPTION,
  authors: [{ name: 'Joseph Allan Kamara', url: SITE }],
  openGraph: {
    type: 'website',
    url: SITE,
    title: 'Joseph Allan Kamara | Cybersecurity · SOC & Cloud Security',
    description: DESCRIPTION,
    siteName: 'Joseph Allan Kamara',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Joseph Allan Kamara, cybersecurity. Securing systems. Automating defense.' }],
  },
  twitter: { card: 'summary_large_image', title: 'Joseph Allan Kamara | Cybersecurity · SOC & Cloud Security', description: DESCRIPTION, images: ['/og.jpg'] },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
}

const PERSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Joseph Allan Kamara',
  url: SITE,
  image: `${SITE}/profile/joseph-portrait.jpg`,
  jobTitle: 'Cybersecurity graduate',
  email: 'mailto:kamarajosephallan@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Rexburg', addressRegion: 'ID', addressCountry: 'US' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Brigham Young University-Idaho' },
  knowsAbout: ['Security operations', 'SIEM', 'AWS cloud security', 'Terraform', 'Network security', 'Python', 'AI security'],
  hasCredential: ['CompTIA Security+', 'CompTIA PenTest+', 'Cisco CCNA', 'TCM Security Practical SOC Analyst Associate'].map((name) => ({
    '@type': 'EducationalOccupationalCredential', name,
  })),
  sameAs: ['https://github.com/kamara1994', 'https://linkedin.com/in/joseph-allan-kamara'],
}

export const viewport: Viewport = { themeColor: '#05080F' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head>
      <body className="bg-ink font-sans text-snow">
        <a href="#main" className="skip-link">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }} />
        {/* Canary: a decoy key and endpoint. Nothing on the site uses them; any use triggers a security alert. */}
        <script type="application/json" id="app-runtime" dangerouslySetInnerHTML={{ __html: JSON.stringify(CANARY_CONFIG) }} />
        <PortfolioTheme>
        <VisitTracker />
        <NavMemory />
        <LiveIcons />
        {children}
        <AIChat />
        <MobileDock />
        <CursorLight />
        </PortfolioTheme>
      </body>
    </html>
  )
}
