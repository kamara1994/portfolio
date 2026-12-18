'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SOC_CASES, DISPOSITIONS, type Disposition } from '@/data/soc-lab'

export default function SocLab() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Partial<Record<string, Disposition>>>({})
  const [selected, setSelected] = useState<Disposition | null>(null)
  const incident = SOC_CASES[index]
  const answered = answers[incident.id]
  const complete = SOC_CASES.every(c => answers[c.id])
  const correct = SOC_CASES.filter(c => answers[c.id] === c.answer).length
  function chooseCase(i: number) { setIndex(i); setSelected(null) }
  return <div className="soc-console">
    <header className="soc-console-head">
      <div><span className="upgrade-eyebrow">Analyst workstation · offline simulation</span><h2>Alert triage</h2></div>
      <span className="soc-count">{Object.keys(answers).length} / {SOC_CASES.length} reviewed</span>
    </header>
    <div className="soc-progress" aria-hidden="true"><span style={{ width: (Object.keys(answers).length / SOC_CASES.length * 100) + '%' }} /></div>
    <div className="soc-grid">
      <nav aria-label="Sample alert queue" className="soc-queue">
        {SOC_CASES.map((c, i) => <button type="button" key={c.id} aria-pressed={i === index} onClick={() => chooseCase(i)}>
          <span className="soc-case-id">{c.id} · {c.severity}</span><strong>{c.title}</strong><small>{answers[c.id] ? 'Reviewed' : c.source}</small>
        </button>)}
      </nav>
      <div className="soc-detail">
        <span className="upgrade-eyebrow">{incident.id} · {incident.source}</span>
        <h3>{incident.title}</h3>
        <dl className="soc-evidence">{incident.evidence.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        <fieldset disabled={!!answered} className="soc-options">
          <legend>What is your next decision?</legend>
          {DISPOSITIONS.map(d => <label key={d.id}><input type="radio" name="disposition" checked={(answered || selected) === d.id} onChange={() => setSelected(d.id)} />{d.label}</label>)}
        </fieldset>
        {!answered ? <button type="button" className="btn-primary" disabled={!selected} onClick={() => selected && setAnswers(a => ({ ...a, [incident.id]: selected }))}>Submit decision</button> :
          <div className="soc-feedback" role="status"><strong>{answered === incident.answer ? 'Evidence-aligned decision' : 'Consider a different decision'}</strong><p>{incident.rationale}</p>{!complete && <button type="button" className="btn-ghost" onClick={() => chooseCase(SOC_CASES.findIndex(c => !answers[c.id]))}>Next unreviewed alert →</button>}</div>}
      </div>
    </div>
    {complete && <div className="soc-result" role="status"><div><strong>{correct} / {SOC_CASES.length} evidence-aligned decisions</strong><p>Review any case or explore the documented SOC project.</p></div><div className="flex flex-wrap gap-3"><button type="button" className="btn-ghost" onClick={() => { setAnswers({}); chooseCase(0) }}>Restart</button><Link href="/projects/blue-soc-p8" className="btn-primary">BLUE SOC case study ↗</Link></div></div>}
  </div>
}
