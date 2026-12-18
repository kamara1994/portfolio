'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Mode = 'auto' | 'day' | 'night'
const KEY = 'portfolio-hire-sky-mode'
const valid = (mode: unknown): mode is Mode => mode === 'day' || mode === 'night' || mode === 'auto'
const daylight = () => { const h = new Date().getHours(); return h >= 6 && h < 18 }
const ThemeContext = createContext({ day: false, toggle: () => {} })

export function PortfolioTheme({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('auto')
  const [autoDay, setAutoDay] = useState(false)
  const [ready, setReady] = useState(false)
  const day = mode === 'day' || (mode === 'auto' && autoDay)

  useEffect(() => {
    const read = () => {
      const preview = new URLSearchParams(location.search).get('sky')
      let saved: string | null = null
      try { saved = localStorage.getItem(KEY) } catch {}
      setMode(valid(preview) ? preview : valid(saved) ? saved : 'auto')
      setAutoDay(daylight())
      setReady(true)
    }
    const clock = () => setAutoDay(daylight())
    read()
    const timer = window.setInterval(clock, 15000)
    document.addEventListener('visibilitychange', clock)
    window.addEventListener('storage', read)
    window.addEventListener('popstate', read)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', clock)
      window.removeEventListener('storage', read)
      window.removeEventListener('popstate', read)
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.dataset.theme = day ? 'day' : 'night'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', day ? '#cad4e0' : '#05080F')
  }, [day, ready])

  const toggle = () => {
    const next = day ? 'night' : 'day'
    setMode(next)
    try { localStorage.setItem(KEY, next) } catch {}
    const url = new URL(location.href)
    if (url.searchParams.has('sky')) {
      url.searchParams.delete('sky')
      history.replaceState(history.state, '', url.toString())
    }
  }
  return <ThemeContext.Provider value={{ day, toggle }}>{children}</ThemeContext.Provider>
}

export const usePortfolioTheme = () => useContext(ThemeContext)
