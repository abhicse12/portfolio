import { FiDownload } from 'react-icons/fi'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub, SiLeetcode } from 'react-icons/si'
import { labels, profile } from './data/portfolio'

const icons = { GitHub: SiGithub, LinkedIn: FaLinkedin, LeetCode: SiLeetcode }

export function Socials({ withNames = false }) {
  return (
    <div className={'socials flex items-center ' + (withNames ? 'named' : '')}>
      {profile.socials.map(({ name, url }) => {
        const Icon = icons[name]
        return <a key={name} href={url} aria-label={name} target="_blank" rel="noreferrer">
          {Icon && <Icon aria-hidden="true" />}{withNames && name}
        </a>
      })}
    </div>
  )
}

export function Resume() {
  return (
    <a className="action outline-action" href={'/' + profile.resume} download={profile.resume} data-magnet>
      {labels.resume} <FiDownload />
    </a>
  )
}

export function Reveal({ children, delay = 0 }) {
  return <span className="reveal-word" aria-hidden="true">
    {Array.from(children).map((letter, i) =>
      <span key={i} aria-hidden="true" style={{ '--delay': (delay + i * 0.033) + 's' }}>
        {letter === ' ' ? '\u00a0' : letter}
      </span>)}
  </span>
}
