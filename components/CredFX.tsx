'use client'
import { useEffect, type RefObject } from 'react'

/**
 * Premium credential interactions for the cards inside `root`:
 *  • holographic 3D tilt + light sheen that follows the pointer
 *  • tap/click a card to flip it and see the back (skills, projects, dates, verify)
 *  • trophy-wall reveal: cards rise into place under a spotlight as you scroll
 *  • a "verified" seal stamps onto the card when someone opens its proof
 */
export function useCredFX(root: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.cred-card'))

    // Trophy-wall reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const c = e.target as HTMLElement
        const i = cards.indexOf(c)
        c.style.setProperty('--cx-delay', `${reduce ? 0 : (i % 3) * 110 + Math.floor(i / 3) * 60}ms`)
        c.classList.add('cx-in')
        io.unobserve(c)
      })
    }, { threshold: 0.18 })
    cards.forEach((c) => { c.classList.add('cx-ready'); io.observe(c) })

    // Holographic tilt
    const move = (e: PointerEvent) => {
      if (reduce || e.pointerType === 'touch') return
      const c = (e.target as HTMLElement).closest<HTMLElement>('.cred-card')
      if (!c) return
      const r = c.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      c.style.setProperty('--cx-rx', `${(0.5 - y) * 10}deg`)
      c.style.setProperty('--cx-ry', `${(x - 0.5) * 12}deg`)
      c.style.setProperty('--cx-mx', `${x * 100}%`)
      c.style.setProperty('--cx-my', `${y * 100}%`)
      c.classList.add('cx-hover')
    }
    const leave = (e: PointerEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>('.cred-card')
      if (!c || (e.relatedTarget && c.contains(e.relatedTarget as Node))) return
      c.style.setProperty('--cx-rx', '0deg'); c.style.setProperty('--cx-ry', '0deg')
      c.classList.remove('cx-hover')
    }

    // Flip on tap (not when tapping a link, button or the details dialog)
    const click = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const c = t.closest<HTMLElement>('.cred-card')
      if (!c || !c.querySelector('.cx-back')) return
      const verify = t.closest<HTMLAnchorElement>('a.cred-verify, a.cx-verify')
      if (verify) {
        // Seal stamp; the link still opens normally in a new tab.
        c.classList.remove('cx-sealing'); void c.offsetWidth; c.classList.add('cx-sealing')
        window.setTimeout(() => c.classList.remove('cx-sealing'), 1800)
        return
      }
      if (t.closest('a, button:not(.cx-flip-btn), dialog, input, [role="dialog"]')) return
      const on = !c.classList.contains('cx-flipped')
      const back = c.querySelector<HTMLElement>('.cx-back')
      // Grow the card to fit its back side, then return to normal height.
      if (on && back) { c.style.setProperty('min-height', `${Math.max(c.offsetHeight, back.scrollHeight + 4)}px`, 'important'); c.style.setProperty('height', 'auto', 'important') }
      else window.setTimeout(() => { if (!c.classList.contains('cx-flipped')) { c.style.removeProperty('min-height'); c.style.removeProperty('height') } }, 400)
      c.classList.toggle('cx-flipped', on)
      c.querySelector('.cx-flip-btn')?.setAttribute('aria-pressed', String(on))
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerout', leave)
    el.addEventListener('click', click)
    return () => { io.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerout', leave); el.removeEventListener('click', click) }
  }, [root])
}
