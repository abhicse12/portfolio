import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initMotion() {
  const lenis = new Lenis({ lerp: 0.115, smoothWheel: true })
  const frame = time => lenis.raf(time * 1000)
  gsap.ticker.add(frame)
  lenis.on('scroll', ScrollTrigger.update)

  const clicks = event => {
    const link = event.target.closest('a[href^="#"]')
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return
    const target = document.getElementById(link.hash.slice(1))
    if (!target) return
    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    lenis.scrollTo(target, {
      duration: 1.1,
      onComplete: () => {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      },
    })
  }
  document.addEventListener('click', clicks)
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-rise]').forEach(el => {
      ScrollTrigger.create({
        trigger: el, start: 'top 98%', once: true,
        onEnter: () => gsap.from(el, {
          y: 28, opacity: 0.55, duration: 0.85, ease: 'expo.out',
          clearProps: 'transform,opacity',
        }),
      })
    })
    gsap.utils.toArray('.skill-row').forEach(row => {
      ScrollTrigger.create({
        trigger: row, start: 'top 98%', once: true,
        onEnter: () => gsap.from(row.querySelectorAll('dd span'), {
          y: 12, opacity: 0.55, stagger: 0.035, duration: 0.52, ease: 'power2.out',
          clearProps: 'transform,opacity',
        }),
      })
    })
    gsap.utils.toArray('.rail').forEach(rail => {
      gsap.from(rail, {
        scaleY: 0, transformOrigin: 'top', ease: 'none',
        scrollTrigger: { trigger: rail.parentElement, start: 'top 90%', end: 'bottom 68%', scrub: 0.4 },
      })
    })
  })
  const pointer = gsap.matchMedia()
  pointer.add('(hover: hover) and (pointer: fine)', () => {
    const abort = new AbortController()
    const options = { signal: abort.signal }
    const cursor = document.querySelector('.cursor')
    const x = gsap.quickTo(cursor, 'x', { duration: 0.22, ease: 'power3' })
    const y = gsap.quickTo(cursor, 'y', { duration: 0.22, ease: 'power3' })
    const hide = () => cursor.classList.remove('visible')
    document.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return hide()
      if (!cursor.classList.contains('visible')) gsap.set(cursor, { x: e.clientX, y: e.clientY })
      x(e.clientX)
      y(e.clientY)
      cursor.classList.add('visible')
      cursor.classList.toggle('over', !!e.target.closest('a, button'))
    }, options)
    document.documentElement.addEventListener('pointerleave', hide, options)
    window.addEventListener('blur', hide, options)
    document.querySelectorAll('[data-magnet], .project').forEach(el => {
      const tilt = el.classList.contains('project')
      const target = tilt ? el.querySelector('.project-media') : el
      const dx = gsap.quickTo(target, tilt ? 'rotationY' : 'x', { duration: 0.35, ease: 'power3' })
      const dy = gsap.quickTo(target, tilt ? 'rotationX' : 'y', { duration: 0.35, ease: 'power3' })
      if (tilt) gsap.set(target, { transformPerspective: 950 })
      el.addEventListener('pointermove', e => {
        const rect = el.getBoundingClientRect()
        dx(((e.clientX - rect.left) / rect.width - 0.5) * (tilt ? 10 : 17))
        dy(((e.clientY - rect.top) / rect.height - 0.5) * (tilt ? -9 : 11))
      }, options)
      el.addEventListener('pointerleave', () => { dx(0); dy(0) }, options)
    })
    return () => {
      abort.abort()
      hide()
    }
  })
  return () => {
    document.removeEventListener('click', clicks)
    pointer.revert()
    ctx.revert()
    gsap.ticker.remove(frame)
    lenis.destroy()
  }
}
