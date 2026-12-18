import type { Metadata } from 'next'
import Link from 'next/link'
import SocLab from '@/components/SocLab'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = { title: 'Interactive SOC lab | Joseph Allan Kamara', description: 'Practice alert triage in a controlled, fictional security operations exercise.' }
export default function SocLabPage() {
  return <><Nav /><main id="main" className="wrap soc-page">
    <Link href="/#work" className="text-signal">← Back to portfolio</Link>
    <header className="soc-intro"><p className="upgrade-eyebrow">Security operations</p><h1>Think like an <span className="title-accent">analyst.</span></h1><p>Review three fictional alerts, correlate the evidence, and decide what happens next. This is an independent educational simulation of triage reasoning, not live SOC telemetry or a production incident response system.</p></header>
    <SocLab />
  </main><Footer /></>
}
