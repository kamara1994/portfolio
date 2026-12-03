'use client'
import { useMemo, useState } from 'react'

export type Star = { id: string; label: string; short: string; projects: { id: string; title: string }[]; isNew?: boolean }

/** Certifications as stars, linked to the projects that prove them. Hover/tap a star to light its links. */
export default function CredConstellation({ stars }: { stars: Star[] }) {
  const [hot, setHot] = useState<string | null>(null)
  const W = 1000, H = 360
  const { nodes, projNodes, links, dust } = useMemo(() => {
    const n = stars.length
    const nodes = stars.map((s, i) => {
      const t = n === 1 ? 0.5 : i / (n - 1)
      return { ...s, x: 90 + t * (W - 180), y: 92 + Math.sin(t * Math.PI * 2.2 + 0.6) * 46 }
    })
    const projMap = new Map<string, { id: string; title: string; from: string[] }>()
    stars.forEach((s) => s.projects.forEach((p) => {
      const e = projMap.get(p.id) || { ...p, from: [] }
      e.from.push(s.id); projMap.set(p.id, e)
    }))
    const plist = Array.from(projMap.values())
    const projNodes = plist.map((p, i) => {
      const t = plist.length === 1 ? 0.5 : i / (plist.length - 1)
      return { ...p, x: 70 + t * (W - 140), y: 268 + (i % 2) * 34 }
    })
    const links = projNodes.flatMap((p) => p.from.map((sid) => ({ sid, pid: p.id, a: nodes.find((x) => x.id === sid)!, b: p })))
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const dust = Array.from({ length: 70 }, () => ({ x: rnd() * W, y: rnd() * H, r: rnd() * 1.3 + 0.3, d: rnd() * 4 }))
    return { nodes, projNodes, links, dust }
  }, [stars])

  const lit = (sid: string, pid?: string) => !hot || hot === sid || (pid !== undefined && hot === pid)
  const goTo = (id: string) => {
    const c = document.getElementById(id)
    if (!c) return
    c.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(() => {
      const back = c.querySelector<HTMLElement>('.cx-back')
      if (back) { c.style.setProperty('min-height', `${Math.max(c.offsetHeight, back.scrollHeight + 4)}px`, 'important'); c.style.setProperty('height', 'auto', 'important') }
      c.classList.add('cx-flipped', 'cx-ping'); window.setTimeout(() => c.classList.remove('cx-ping'), 1600) }, 650)
  }

  return (
    <figure className="cx-sky" aria-label="Certifications linked to the projects that use them">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="false" onMouseLeave={() => setHot(null)}>
        <defs>
          <radialGradient id="cx-star" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" /><stop offset="35%" stopColor="#bfe9ff" /><stop offset="100%" stopColor="rgba(76,201,255,0)" />
          </radialGradient>
          <radialGradient id="cx-star-new" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" /><stop offset="35%" stopColor="#ffd38a" /><stop offset="100%" stopColor="rgba(255,153,0,0)" />
          </radialGradient>
          <linearGradient id="cx-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(160,215,255,.85)" /><stop offset="100%" stopColor="rgba(124,240,180,.55)" />
          </linearGradient>
        </defs>
        {dust.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} className="cx-dust" style={{ animationDelay: `${d.d}s` }} />)}
        {links.map((l) => (
          <line key={`${l.sid}-${l.pid}`} x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} className={`cx-link ${hot && (hot === l.sid || hot === l.pid) ? 'is-hot' : ''} ${lit(l.sid, l.pid) ? '' : 'is-dim'}`} />
        ))}
        {projNodes.map((p) => {
          const on = hot === p.id || (hot !== null && p.from.includes(hot))
          return (
            <g key={p.id} className={`cx-proj ${on ? 'is-hot' : ''} ${hot && !on ? 'is-dim' : ''}`} onMouseEnter={() => setHot(p.id)} onClick={() => setHot(p.id)}>
              <a href={`/projects/${p.id}`}>
                <circle cx={p.x} cy={p.y} r={5} />
                <text x={p.x} y={p.y + 20} textAnchor="middle">{p.title.length > 22 ? p.title.slice(0, 21) + '…' : p.title}</text>
              </a>
            </g>
          )
        })}
        {nodes.map((s) => {
          const on = hot === s.id || (hot !== null && s.projects.some((p) => p.id === hot))
          return (
            <g key={s.id} className={`cx-node ${on ? 'is-hot' : ''} ${hot && !on ? 'is-dim' : ''} ${s.isNew ? 'is-new' : ''}`} tabIndex={0} role="button" aria-label={`${s.label}: show the card`}
              onMouseEnter={() => setHot(s.id)} onFocus={() => setHot(s.id)} onClick={() => goTo(s.id)} onKeyDown={(e) => { if (e.key === 'Enter') goTo(s.id) }}>
              <circle cx={s.x} cy={s.y} r={s.isNew ? 26 : 20} fill={`url(#${s.isNew ? 'cx-star-new' : 'cx-star'})`} className="cx-halo" />
              <circle cx={s.x} cy={s.y} r={3.6} className="cx-core" />
              <text x={s.x} y={s.y - 26} textAnchor="middle" className="cx-name">{s.short}</text>
            </g>
          )
        })}
      </svg>
      <figcaption>Hover a star to see the projects behind it · tap to open its card</figcaption>
    </figure>
  )
}
