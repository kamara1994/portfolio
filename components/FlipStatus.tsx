'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import SkyShader from './SkyShader'

const FLIP_EVERY_MS = 4000
type SkyMode = 'auto' | 'day' | 'night'
const SKY_MODE_KEY = 'portfolio-hire-sky-mode'
const validSkyMode = (value: string | null): value is SkyMode => value === 'auto' || value === 'day' || value === 'night'

// [left %, top %, size px, twinkle delay s, twinkle duration s]
const STARS: [number, number, number, number, number][] = [
  [4, 18, 1.4, 0, 3.2], [11, 62, 1, 1.4, 4.1], [19, 30, 1.8, 2.2, 3.6], [27, 12, 1, 0.6, 4.6],
  [34, 70, 1.2, 3.1, 3.9], [42, 22, 1.6, 1.1, 5.2], [49, 48, 1, 2.7, 3.4], [56, 14, 1.3, 0.3, 4.4],
  [63, 64, 1.7, 1.9, 3.7], [70, 26, 1, 3.5, 4.9], [77, 10, 1.5, 0.9, 3.3], [84, 56, 1.1, 2.4, 4.2],
  [90, 20, 1.9, 1.6, 3.8], [96, 66, 1, 0.5, 4.7], [15, 84, 1, 2.9, 5.0], [67, 86, 1.2, 1.2, 4.0],
]

/** A living night sky: twinkling stars, a slowly gliding moon, and layered drifting clouds. */
function LivingSky({ hover, day }: { hover: boolean; day: boolean }) {
  return (
    <span aria-hidden className={`sky ${day ? 'sky-day' : 'sky-night'}`}>
      <span className="sky-glow" />
      {!day && <span className="sky-stars">
        {STARS.map(([l, t, s, d, dur], i) => (
          <i key={i} style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${d}s`, animationDuration: `${dur}s` }} />
        ))}
      </span>}

      <svg className="sky-clouds sky-clouds-back" viewBox="0 0 600 60" preserveAspectRatio="none">
        <defs>
          <filter id="fs-cloud-back" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.011 0.075" numOctaves="5" seed="7" />
            <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.50  0 0 0 0 0.70  2.4 0 0 0 -1.05" />
          </filter>
          <linearGradient id="fs-fade-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="fs-mask-back"><rect width="600" height="60" fill="url(#fs-fade-back)" /></mask>
        </defs>
        <rect width="600" height="60" filter="url(#fs-cloud-back)" mask="url(#fs-mask-back)" />
      </svg>

      <span className="sky-moon-track">
        <span className="sky-moon-bob">
          {day ? <span className="sky-sun" /> : <svg className="sky-moon" viewBox="0 0 40 40">
            <defs>
              <radialGradient id="fs-moon-base" cx="38%" cy="34%" r="72%">
                <stop offset="0%" stopColor="#FFFEF7" />
                <stop offset="50%" stopColor="#F3E8CB" />
                <stop offset="100%" stopColor="#C9B88E" />
              </radialGradient>
              <radialGradient id="fs-moon-shade" cx="30%" cy="28%" r="80%">
                <stop offset="55%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#2A2416" stopOpacity="0.45" />
              </radialGradient>
              <filter id="fs-moon-surface" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="4" seed="11" />
                <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.49  0 0 0 0 0.36  0 0 0 -2.2 1.25" />
              </filter>
              <clipPath id="fs-moon-clip"><circle cx="20" cy="20" r="19" /></clipPath>
            </defs>
            <g clipPath="url(#fs-moon-clip)">
              <circle cx="20" cy="20" r="19" fill="url(#fs-moon-base)" />
              <rect width="40" height="40" filter="url(#fs-moon-surface)" opacity="0.55" />
              <ellipse cx="24.5" cy="24" rx="5.5" ry="4" fill="#9C8C68" opacity="0.18" />
              <ellipse cx="14.5" cy="16" rx="4.5" ry="3.5" fill="#9C8C68" opacity="0.16" />
              <ellipse cx="19" cy="29.5" rx="3" ry="2" fill="#9C8C68" opacity="0.12" />
              <circle cx="20" cy="20" r="19" fill="url(#fs-moon-shade)" />
            </g>
          </svg>}
        </span>
      </span>

      <svg className="sky-clouds sky-clouds-front" viewBox="0 0 600 60" preserveAspectRatio="none">
        <defs>
          <filter id="fs-cloud-front" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.009 0.06" numOctaves="5" seed="21" />
            <feColorMatrix values="0 0 0 0 0.86  0 0 0 0 0.90  0 0 0 0 0.98  2.6 0 0 0 -1.32" />
          </filter>
          <linearGradient id="fs-fade-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="fs-mask-front"><rect width="600" height="60" fill="url(#fs-fade-front)" /></mask>
        </defs>
        <rect width="600" height="60" filter="url(#fs-cloud-front)" mask="url(#fs-mask-front)" />
      </svg>

      <svg className="sky-clouds sky-clouds-veil" viewBox="0 0 600 60" preserveAspectRatio="none">
        <defs>
          <filter id="fs-cloud-veil" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.014 0.09" numOctaves="4" seed="4" />
            <feColorMatrix values="0 0 0 0 0.92  0 0 0 0 0.94  0 0 0 0 1  2.2 0 0 0 -1.12" />
          </filter>
        </defs>
        <rect width="600" height="60" filter="url(#fs-cloud-veil)" />
      </svg>

      <span className="sky-moon-track sky-moonlight-track">
        <span className="sky-moon-bob"><span className="sky-moonlight" /></span>
      </span>

      {!day && <span className="sky-shooting-star" />}
      <SkyShader hover={hover} day={day} />
      {day && <span className="sky-day-sun-overlay" />}
      <span className="sky-sheen" />
    </span>
  )
}

/** Day/night follows the visitor’s local clock; the existing contact action stays unchanged. */
export default function FlipStatus() {
  const [flipped, setFlipped] = useState(false)
  const [paused, setPaused] = useState(false)
  const [autoDay, setAutoDay] = useState(false)
  const [mode, setMode] = useState<SkyMode>('auto')
  const day = mode === 'day' || (mode === 'auto' && autoDay)

  useEffect(() => {
    const readMode = () => {
      const preview = new URLSearchParams(window.location.search).get('sky')
      let saved: string | null = null
      try { saved = window.localStorage.getItem(SKY_MODE_KEY) } catch {}
      setMode(validSkyMode(preview) ? preview : validSkyMode(saved) ? saved : 'auto')
    }
    const updateClock = () => {
      const hour = new Date().getHours()
      setAutoDay(hour >= 6 && hour < 18)
    }
    readMode()
    updateClock()
    const timer = window.setInterval(updateClock, 15000)
    document.addEventListener('visibilitychange', updateClock)
    window.addEventListener('popstate', readMode)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', updateClock)
      window.removeEventListener('popstate', readMode)
    }
  }, [])

  const chooseMode = (next: SkyMode) => {
    setMode(next)
    try { window.localStorage.setItem(SKY_MODE_KEY, next) } catch {}
    // A preview URL should not override the visitor's explicit selection on reload.
    const url = new URL(window.location.href)
    if (url.searchParams.has('sky')) {
      url.searchParams.delete('sky')
      window.history.replaceState(window.history.state, '', url.toString())
    }
  }

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setFlipped((f) => !f), FLIP_EVERY_MS)
    return () => window.clearInterval(t)
  }, [paused])

  return (
    <div className="hire-sky-control">
    <Link
      href="/#contact"
      className={`status-pill ${day ? 'status-day' : 'status-night'}`}
      aria-label="Open to work — Hire me, contact Joseph"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <LivingSky hover={paused} day={day} />
      <span className="flip" aria-hidden="true">
        <span className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
          <span className="flip-face">Open to work</span>
          <span className="flip-face flip-back">Hire me</span>
        </span>
      </span>
    </Link>
    <div className="hire-sky-switch" role="group" aria-label="Hire Me day and night mode">
      <button type="button" className="hire-sky-option hire-sky-day" aria-label="Day mode" aria-pressed={mode === 'day'} title="Day mode" onClick={() => chooseMode('day')}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
      </button>
      <button type="button" className="hire-sky-option hire-sky-night" aria-label="Night mode" aria-pressed={mode === 'night'} title="Night mode" onClick={() => chooseMode('night')}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M20.3 15.5A9 9 0 0 1 8.5 3.7 9 9 0 1 0 20.3 15.5Z"/><path d="M17 3v4m-2-2h4"/></svg>
      </button>
      <button type="button" className="hire-sky-option hire-sky-auto" aria-label="Automatic mode based on local time" aria-pressed={mode === 'auto'} title="Automatic day and night" onClick={() => chooseMode('auto')}>Auto</button>
    </div>
    </div>
  )
}
