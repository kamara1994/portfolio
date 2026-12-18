'use client'
import { useState } from 'react'
import Link from 'next/link'
import { projects } from '@/data/projects'
import { SKILL_CATEGORIES, PROJECT_NAMES } from '@/data/skills'
const skills = SKILL_CATEGORIES.flatMap(c => c.skills)
const cases = projects.filter(p => p.placement && skills.some(s => s.projects?.includes(p.id)))
export default function EvidenceMap() {
  const [id, setId] = useState(cases[0]?.id || '')
  const related = skills.filter(s => s.projects?.includes(id))
  const certificates = Array.from(new Set(related.flatMap(s => s.certs || [])))
  if (!cases.length) return null
  return <details className="evidence-map">
    <summary>Explore project-to-skill evidence <span aria-hidden="true">↗</span></summary>
    <div className="evidence-map-body">
      <label htmlFor="evidence-project">Choose a documented project</label>
      <select id="evidence-project" value={id} onChange={e => setId(e.target.value)}>{cases.map(p => <option key={p.id} value={p.id}>{PROJECT_NAMES[p.id] || p.title}</option>)}</select>
      <div className="evidence-map-grid">
        <div><h3>Applied skills</h3><ul>{related.map(s => <li key={s.name}>{s.name}</li>)}</ul></div>
        <div><h3>Related credential coverage</h3>{certificates.length ? <ul>{certificates.map(c => <li key={c}>{c}</li>)}</ul> : <p>No credential coverage mapped yet.</p>}<p className="evidence-note">Coverage is not independent proof of each implementation.</p></div>
      </div>
      <Link href={'/projects/' + id} className="text-signal">Read the project case study ↗</Link>
    </div>
  </details>
}
