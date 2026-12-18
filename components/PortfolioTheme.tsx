'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Mode = 'day' | 'night'
const KEY = 'portfolio-theme-session'
const valid = (mode: unknown): mode is Mode => mode === 'day' || mode === 'night'
const ThemeContext = createContext({ day: false, toggle: () => {} })

export function PortfolioTheme({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('night')
  const [ready, setReady] = useState(false)
  const day = mode === 'day'

  useEffect(() => {
    const read = () => {
      const preview = new URLSearchParams(location.search).get('sky')
      let saved: string | null = null
      try { saved = sessionStorage.getItem(KEY) } catch {}
      setMode(valid(preview) ? preview : valid(saved) ? saved : 'night')
      setReady(true)
    }
    read()
    window.addEventListener('popstate', read)
    return () => {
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
    try { sessionStorage.setItem(KEY, next) } catch {}
    const url = new URL(location.href)
    if (url.searchParams.has('sky')) {
      url.searchParams.delete('sky')
      history.replaceState(history.state, '', url.toString())
    }
  }
  return <ThemeContext.Provider value={{ day, toggle }}>{children}</ThemeContext.Provider>
}

export const usePortfolioTheme = () => useContext(ThemeContext)
