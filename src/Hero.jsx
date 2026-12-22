import { useState, useRef, useEffect } from 'react'
import { FiArrowUpRight, FiArrowDown, FiMapPin, FiSun, FiMoon } from 'react-icons/fi'
import { fullName, nav, labels, profile } from './data/portfolio'
import { Reveal, Resume, Socials } from './Controls'
import Portrait from './Portrait'
import HeroArt from './scene/HeroArt'

function Cord() {
  const [day, setDay] = useState(false)
  const anchor = useRef(null)
  const start = useRef(0)
  const dragged = useRef(false)
  const apply = value => {
    document.documentElement.classList.toggle('day', value)
    setDay(value)
  }
  useEffect(() => {
    try { apply(localStorage.getItem('flipbook-lights') === 'day') } catch { /* Local preferences are optional. */ }
  }, [])
  const toggle = () => {
    apply(!day)
    try { localStorage.setItem('flipbook-lights', day ? 'night' : 'day') } catch { /* Private mode. */ }
  }
  function reset() {
    const el = anchor.current
    el.classList.remove('pulling')
    el.style.setProperty('--pull', '0px')
    el.style.setProperty('--swing', '0deg')
  }
  return <button className="cord" aria-pressed={day} ref={anchor} aria-label={labels.switch} title={labels.switch}
    onPointerDown={e => {
      dragged.current = false
      start.current = e.clientY
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.add('pulling')
    }}
    onPointerMove={e => {
      const el = e.currentTarget
      if (!el.hasPointerCapture(e.pointerId)) return
      const delta = Math.max(0, e.clientY - start.current)
      el.style.setProperty('--pull', Math.min(delta, 83) + 'px')
      el.style.setProperty('--swing', Math.max(-16, Math.min(16, -e.movementX / 2)) + 'deg')
      if (delta > 25) dragged.current = true
    }}
    onPointerCancel={reset}
    onPointerUp={() => { reset(); if (dragged.current) toggle() }}
    onClick={e => { if (!dragged.current || e.detail === 0) toggle(); dragged.current = false }}>
    <span className="cord-string"><span className="brass">{day ? <FiMoon /> : <FiSun />}</span></span>
    <span className="pull-label">{labels.cord}</span>
  </button>
}

function Notebook({ reduced }) {
  const [page, setPage] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || reduced) return
    const timer = setInterval(() => { if (!document.hidden && scrollY < innerHeight) setPage(p => p + 1) }, 4300)
    return () => clearInterval(timer)
  }, [paused, reduced])
  return <button className="notebook" onClick={() => setPage(p => p + 1)}
    onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
    aria-label={labels.roles[page % labels.roles.length] + '. ' + labels.flip}>
    <span className="rings" aria-hidden="true">{Array.from({length:12}, (_,i) => <i key={i} />)}</span>
    <span className="paper">{labels.roles[page % labels.roles.length]}</span>
    {!reduced && page > 0 && <span className="paper leaf" aria-hidden="true" key={page}>{labels.roles[(page - 1) % labels.roles.length]}</span>}
  </button>
}

export function Clock({ pill = false }) {
  const [now, setNow] = useState(null)
  useEffect(() => {
    const update = () => setNow(new Date())
    update()
    const timer = setInterval(update, 15000)
    return () => clearInterval(timer)
  }, [])
  const time = now ? new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: labels.timeZone }).format(now) : ''
  if (pill) {
    const day = now ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: labels.timeZone }).format(now) : ''
    return <span className="clock-pill">{labels.localTime} <time>{time}</time><i aria-hidden="true" />{day}</span>
  }
  return <span className="location"><FiMapPin />{labels.cityClock} <time aria-label={labels.localTime}>{time}</time></span>
}

export default function Hero({ reduced }) {
  return <section className="hero" id="home" aria-label={nav.home}>
    <HeroArt reduced={reduced} />
    <Cord />
    <div className="hero-inner wrap">
      <div className="hero-copy">
        <h1 aria-label={labels.greeting + fullName}>
          <Reveal>{labels.greeting + profile.firstName + '.'}</Reveal>
          <span className="lead">{labels.lead}</span>
        </h1>
        <Notebook reduced={reduced} />
        <div className="actions flex flex-wrap">
          <a href="#projects" className="action primary" data-magnet>{labels.projects}<FiArrowUpRight /></a>
          <Resume />
        </div>
      </div>
      <div className="hero-person">
        <Portrait />
        <a className="story" href="#story">{labels.aboutLink} <FiArrowDown /></a>
      </div>
      <div className="foot-strip">
        <Socials />
        <a className="down" href="#about">{labels.scroll} <FiArrowDown /></a>
        <Clock />
      </div>
    </div>
  </section>
}
