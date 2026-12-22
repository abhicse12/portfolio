import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowUpRight, FiX } from 'react-icons/fi'
import { SiCplusplus, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiRedux, SiHtml5, SiCss, SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiMysql,
  SiPrisma, SiRedis, SiGooglegemini, SiClaude, SiDocker, SiGit, SiGithubactions,
  SiPostman, SiVercel, SiCloudflare, SiRender, SiGithub } from 'react-icons/si'
import { earlier, labels, profile, skills, projects } from './data/portfolio'

const logos = {
  'C++': SiCplusplus, 'JavaScript (ES6+)': SiJavascript, TypeScript: SiTypescript,
  'React.js': SiReact, 'Next.js': SiNextdotjs, 'Tailwind CSS': SiTailwindcss,
  Redux: SiRedux, HTML5: SiHtml5, CSS3: SiCss, 'Node.js': SiNodedotjs,
  'Express.js': SiExpress, MongoDB: SiMongodb, PostgreSQL: SiPostgresql,
  MySQL: SiMysql, 'Prisma ORM': SiPrisma, Redis: SiRedis, 'Gemini AI': SiGooglegemini,
  'Claude AI': SiClaude, Docker: SiDocker, Git: SiGit, 'GitHub Actions': SiGithubactions,
  Postman: SiPostman, Vercel: SiVercel, 'Cloudflare Pages': SiCloudflare, Render: SiRender,
  'MongoDB Atlas': SiMongodb,
}

// A project's screenshot, or a lettered cover when the repository has none.
function Cover({ project, className = '', lazy = true }) {
  if (project.image) return <img className={className} src={project.image} alt={project.alt} width="1440" height="900"
    loading={lazy ? 'lazy' : undefined} decoding="async" />
  return <span className={'cover ' + className} role="img" aria-label={project.title + ' · ' + project.tagline}>
    <span className="cover-title" aria-hidden="true">{project.title}</span>
    <span className="cover-tag" aria-hidden="true">{project.tagline}</span>
  </span>
}

const settle = () => typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches

export function Skills() {
  const [open, setOpen] = useState(-1)
  const [entering, setEntering] = useState(-1)
  const [selected, setSelected] = useState(null)
  const doorButtons = useRef([])
  const roomHeadings = useRef([])
  const timer = useRef()
  const last = useRef(-1)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (open !== -1) roomHeadings.current[open]?.focus()
    else if (last.current !== -1) doorButtons.current[last.current]?.focus()
  }, [open])
  function enter(i) {
    if (entering !== -1) return
    last.current = i
    if (settle()) return setOpen(i)
    setEntering(i)
    timer.current = setTimeout(() => { setOpen(i); setEntering(-1) }, 620)
  }
  const leave = () => setOpen(-1)
  return (
    <section id="skills" className="section wrap">
      <div className="doors-head" data-rise>
        <h2>{labels.doorsTitle}</h2>
        <p>{labels.doorsNote}</p>
      </div>
      <div className={'door-set' + (entering !== -1 ? ' entering' : '')} hidden={open !== -1}>
        {labels.doorNames.map((label, i) =>
          <button key={label} ref={el => { doorButtons.current[i] = el }} data-door={i}
            className={entering === i ? 'chosen' : ''} aria-controls={'room-' + i} aria-expanded={open === i}
            aria-label={labels.enter + ': ' + label} onClick={() => enter(i)}>
            <span className="door-frame">
              <span className="inside" aria-hidden="true" />
              <span className="door">
                <span className="plaque">{label}</span>
                <span className="knob" />
              </span>
            </span>
            <span className="door-label">{label}
              <small>{labels.doorCategories[i].map(index => skills[index][0]).join(' · ')}</small>
            </span>
          </button>)}
      </div>
      {labels.doorNames.map((label, i) =>
        <div className="room" id={'room-' + i} data-door={i} key={label} hidden={open !== i}
          onKeyDown={e => { if (e.key === 'Escape') leave() }}>
          <div className="room-head">
            <h3 tabIndex={-1} ref={el => { roomHeadings.current[i] = el }}>{label}</h3>
            <button className="back" onClick={leave}><FiArrowLeft />{labels.back}</button>
          </div>
          <dl>
            {labels.doorCategories[i].map(index => {
              const [category, items] = skills[index]
              return <div className="skill-row" key={category}>
                <dt>{category}</dt>
                <dd className="flex flex-wrap">{items.map(skill => {
                  const Icon = logos[skill]
                  return <span key={skill}>{Icon && <Icon aria-hidden="true" />}{skill}</span>
                })}</dd>
              </div>
            })}
          </dl>
          <h4>{labels.builtWith}</h4>
          <div className="room-projects">
            {labels.doorProjects[i].map(index => {
              const project = projects[index]
              return <button key={project.title} aria-haspopup="dialog" onClick={() => setSelected(project)}
                aria-label={labels.details + ' · ' + project.title}>
                <Cover project={{ ...project, alt: '' }} />
                <strong>{project.title}</strong>
                <span className="room-text">{project.description}</span>
              </button>
            })}
          </div>
        </div>)}
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

function ProjectDetails({ project, onClose }) {
  const dialog = useRef()
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="project-name" data-lenis-prevent
      onClose={onClose} onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      <div className="detail">
        <div className="detail-heading">
          <h2 id="project-name">{project.title}</h2>
          <button className="close" aria-label={labels.close} onClick={() => dialog.current.close()}><FiX /></button>
        </div>
        <Cover project={project} className="detail-cover" lazy={false} />
        <div className="detail-body">
          <p className="project-date">{project.dates}</p>
          <p>{project.description}</p>
          <h3>{labels.role}</h3>
          {project.roleTitle && <p>{project.roleTitle}</p>}
          <ul>{project.work.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>{labels.stack}</h3>
          <div className="stack flex flex-wrap">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
          <div className="actions flex flex-wrap">
            {project.live && <a className="action primary" href={project.live} target="_blank" rel="noreferrer">{labels.live}<FiArrowUpRight /></a>}
            {project.repo && <a className="action outline-action" href={project.repo} target="_blank" rel="noreferrer"><SiGithub />{labels.repo}</a>}
          </div>
        </div>
      </div>
    </dialog>
  )
}

const featured = projects.filter(project => project.featured !== false)
const shelf = projects.filter(project => project.featured === false)
const githubUrl = profile.socials.find(social => social.name === 'GitHub')?.url

export function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <section id="projects" className="wrap section">
      <h2 data-rise>{labels.work}</h2>
      <div className="project-list">
        {featured.map(project =>
          <article className="project" key={project.title} data-rise>
            <div className="project-media">
              <Cover project={project} className="project-image" />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="stack flex flex-wrap">
                {project.stack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}
              </div>
              <button aria-haspopup="dialog" aria-label={labels.details + ' · ' + project.title}
                onClick={() => setSelected(project)}>
                {labels.details} <FiArrowUpRight />
              </button>
            </div>
          </article>)}
      </div>
      {shelf.length > 0 && <div className="shelf">
        <div className="shelf-head" data-rise>
          <h3>{labels.moreWork}</h3>
          <p>{labels.moreNote}</p>
        </div>
        <ul className="shelf-list">
          {shelf.map(project =>
            <li key={project.title} data-rise>
              <button aria-haspopup="dialog" aria-label={labels.details + ' · ' + project.title} onClick={() => setSelected(project)}>
                <span className="shelf-media"><Cover project={{ ...project, alt: '' }} /></span>
                <span className="shelf-date">{project.dates}</span>
                <strong>{project.title}</strong>
                <span className="shelf-text">{project.description}</span>
                <span className="shelf-stack">{project.stack.slice(0, 3).join(' · ')}</span>
              </button>
            </li>)}
        </ul>
        {earlier.length > 0 && <div className="earlier" data-rise>
          <h4>{labels.earlier}</h4>
          <ul>
            {earlier.map(item =>
              <li key={item.title}><a href={item.url} target="_blank" rel="noreferrer">
                <strong>{item.title}</strong><span>{item.text}</span><FiArrowUpRight aria-hidden="true" />
              </a></li>)}
          </ul>
          {githubUrl && <a className="all-repos" href={githubUrl} target="_blank" rel="noreferrer"><SiGithub aria-hidden="true" />{labels.allRepos}<FiArrowUpRight aria-hidden="true" /></a>}
        </div>}
      </div>}
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
