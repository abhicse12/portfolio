import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiMail, FiMapPin, FiMenu, FiPhone, FiX } from 'react-icons/fi'
import { Resume, Socials } from './Controls'
import { achievements, education, experience, fullName, labels, nav, profile, projects } from './data/portfolio'
import { Skills, Projects } from './Work'
import Hero, { Clock } from './Hero'

const motionQuery = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (change) => {
  motionQuery.addEventListener('change', change)
  return () => motionQuery.removeEventListener('change', change)
}
function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef()
  const header = useRef()
  useEffect(() => {
    const sections = Object.keys(nav).map(id => document.getElementById(id))
    const update = () => {
      const section = sections.findLast(s => s.getBoundingClientRect().top <= innerHeight * 0.32)
      setCurrent(scrollY + innerHeight >= document.body.scrollHeight - 5 ? 'contact' : section?.id || 'home')
      setScrolled(scrollY > 18)
    }
    if (scrollY > 0) update()
    const dismiss = e => { if (!header.current.contains(e.target)) setOpen(false) }
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      window.removeEventListener('scroll', update)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])
  const close = () => setOpen(false)
  return (
    <header ref={header} className={'site-head ' + (scrolled || open ? 'solid ' : '') + (open ? 'open' : '')}
      onKeyDown={e => { if (e.key === 'Escape' && open) { close(); menu.current.focus() } }}>
      <div className="wrap header-row flex items-center justify-between">
        <a href="#home" className="brand" aria-label={fullName + ' · ' + nav.home} onClick={close}>
          <span>{profile.firstName}</span>
        </a>
        <div className="header-buttons flex items-center">
          <Clock pill />
          <a className="contact-link" href="#contact" onClick={close} data-magnet>{labels.talk}<FiArrowUpRight /></a>
          <button className="menu-toggle" ref={menu} aria-controls="sections" aria-expanded={open}
            aria-label={open ? labels.close : labels.menu} onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="sections" aria-label={labels.navigation}>
          {Object.entries(nav).filter(([id]) => id !== 'contact').map(([id, label]) =>
            <a key={id} className={'nav-' + id} href={'#' + id} aria-current={current === id ? 'location' : undefined} onClick={close}>
              {label}
            </a>)}
        </nav>
      </div>
    </header>
  )
}

function About() {
  return (
    <section className="section about wrap" id="about">
      <div className="portrait" data-rise>
        <img src={profile.photo} alt={fullName} width="1114" height="1412" loading="lazy" decoding="async" />
      </div>
      <div className="bio" data-rise>
        <h2>{labels.about}</h2>
        {profile.about.map(text => <p key={text}>{text}</p>)}
        <h3>{labels.highlights}</h3>
        <ul>
          {achievements.map(({ text, url }) => {
            const lastWord = text.lastIndexOf(' ') + 1
            return <li key={text}>{url ?
              <a href={url} target="_blank" rel="noreferrer">
                {text.slice(0, lastWord)}<span className="whitespace-nowrap">{text.slice(lastWord)} <FiArrowUpRight /></span>
              </a> : text}
            </li>
          })}
        </ul>
      </div>
    </section>
  )
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const begins = dates => {
  const [, month, year] = dates.match(/(\w{3}) (\d{4})/)
  return Number(year) * 12 + months.indexOf(month)
}
const ends = dates => /present/i.test(dates) ? Infinity : begins(dates.split('–').pop())
// Newest first, so scrolling down travels back in time.
const story = [
  ...projects.map(p => ({ dates: p.dates, title: p.title, place: p.featured === false ? 'Side project' : p.roleTitle || 'Project', points: [p.description] })),
  ...experience.map(job => ({ dates: job.dates, title: job.role, place: job.company + ' · ' + job.location, points: job.work })),
  { dates: education.dates, title: education.program, place: education.school, points: [education.grade] },
].sort((x, y) => begins(y.dates) - begins(x.dates) || ends(y.dates) - ends(x.dates))
const pad = n => String(n).padStart(2, '0')

function Story() {
  const [active, setActive] = useState(0)
  const items = useRef([])
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      let current = 0
      items.current.forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * 0.5) current = i })
      setActive(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  const entry = story[active]
  const year = String(Math.floor(begins(entry.dates) / 12))
  return (
    <section id="story" className="section chronicle wrap">
      <div className="story-head">
        <h2 data-rise>{labels.storyTitle}</h2>
        <div className="dial" aria-hidden="true">
          <div className="year">{year.split('').map((digit, i) =>
            <span className="digit" key={i}><span style={{ '--d': digit }}>
              {Array.from({ length: 10 }, (_, n) => <i key={n}>{n}</i>)}
            </span></span>)}
          </div>
          <p className="range">{entry.dates}</p>
          <p className="count">
            <span>{pad(active + 1)} / {pad(story.length)}</span>
            <i style={{ '--progress': (active + 1) / story.length }} />
          </p>
        </div>
      </div>
      <ol className="story-list">
        {story.map((item, i) =>
          <li key={item.title} data-index={i} ref={el => { items.current[i] = el }} className={i === active ? 'current' : ''}>
            <p className="when">{item.dates}</p>
            <h3>{item.title}</h3>
            <p className="where">{item.place}</p>
            <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
          </li>)}
      </ol>
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')
  const timeout = useRef()
  useEffect(() => () => clearTimeout(timeout.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage(labels.copied)
    } catch {
      setMessage(labels.copyFailed)
    }
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setMessage(''), 2300)
  }
  return (
    <div className="end">
      <section id="contact" className="section wrap">
        <h2 data-rise>{labels.contactTitle[0]}<span>{labels.contactTitle[1]}</span></h2>
        <p className="contact-note">{labels.contactNote}</p>
        <div className="actions flex flex-wrap">
          <a className="action primary" href={'mailto:' + profile.email} data-magnet>{labels.emailMe}<FiArrowUpRight /></a>
          <Resume />
        </div>
      </section>
      <footer className="wrap">
        <div className="footer-cols">
          <div>
            <h3>{labels.explore}</h3>
            <ul>{Object.entries(nav).filter(([id]) => id !== 'contact').map(([id, label]) =>
              <li key={id}><a href={'#' + id}>{label}</a></li>)}</ul>
          </div>
          <div>
            <h3>{labels.connect}</h3>
            <Socials withNames />
          </div>
          <div className="reach">
            <h3>{labels.reach}</h3>
            <div className="email flex items-center">
              <FiMail aria-hidden="true" />
              <a href={'mailto:' + profile.email}>{profile.email}</a>
              <button onClick={copy} aria-label={labels.copy}>
                {message === labels.copied ? <FiCheck /> : <FiCopy />}
              </button>
              <span className="feedback" role="status">{message}</span>
            </div>
            <a href={'tel:' + profile.phone.replaceAll(' ', '')}><FiPhone aria-hidden="true" />{profile.phone}</a>
            <span><FiMapPin aria-hidden="true" />{profile.location}</span>
          </div>
        </div>
        <div className="footer-base flex items-center justify-between flex-wrap gap-4">
          <span>© {fullName}</span>
          <a className="top-link" href="#home">{labels.top}<FiArrowUp /></a>
        </div>
        <div className="signature" aria-hidden="true">{fullName}</div>
      </footer>
    </div>
  )
}

export default function App() {
  const reduced = useSyncExternalStore(subscribe, () => motionQuery.matches, () => true)
  useEffect(() => {
    if (reduced) return
    let cancelled = false, destroy
    const input = new AbortController()
    const engage = () => {
      input.abort()
      import('./motion').then(({ initMotion }) => {
        if (!cancelled) destroy = initMotion()
      })
    }
    for (const event of ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart']) {
      window.addEventListener(event, engage, { passive: true, signal: input.signal })
    }
    return () => { cancelled = true; input.abort(); destroy?.() }
  }, [reduced])
  return (
    <>
      <a href="#about" className="skip">{labels.skip}</a>
      <div className="loader" aria-hidden="true" />
      <Header />
      <main>
        <Hero reduced={reduced} />
        <About />
        <Skills />
        <Projects />
        <Story />
        <Contact />
      </main>
      <div className="cursor" aria-hidden="true" />
    </>
  )
}
