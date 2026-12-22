import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'

const Field = lazy(() => import('./Field'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onLost() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function HeroArt({ reduced }) {
  const container = useRef()
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)
  const [start, setStart] = useState(false)
  const [failed, setFailed] = useState(false)
  const [light, setLight] = useState(() => typeof window !== 'undefined' && window.innerWidth < 800)

  useEffect(() => {
    if (reduced || navigator.connection?.saveData) return
    const element = container.current
    const media = matchMedia('(max-width: 799px)')
    const resize = () => setLight(media.matches)
    const observer = new IntersectionObserver(([entry]) => {
      setActive(entry.isIntersecting)
    })
    observer.observe(element)
    media.addEventListener('change', resize)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', resize)
    }
  }, [reduced])

  useEffect(() => {
    if (!active || reduced || start) return
    // Paint the small still immediately. Only allocate a WebGL context when the
    // visitor interacts with the page, including scrolling or using the keyboard.
    const events = ['pointermove', 'pointerdown', 'keydown', 'scroll']
    function activate() {
      remove()
      const gl = document.createElement('canvas').getContext('webgl2')
      if (!gl) return
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      setStart(true)
    }
    function remove() {
      events.forEach(event => window.removeEventListener(event, activate))
    }
    events.forEach(event => window.addEventListener(event, activate, { passive: true }))
    return remove
  }, [active, reduced, start, light])

  const live = start && !failed && !reduced
  const lost = () => setFailed(true)
  return (
    <div ref={container} className={'art' + (live && ready ? ' ready' : '')} aria-hidden="true">
      
      <div className="orb-live">
        {live && <SceneBoundary onLost={lost}>
          <Suspense fallback={null}>
            <Field light={light} active={active} onReady={() => setReady(true)} onLost={lost} />
          </Suspense>
        </SceneBoundary>}
      </div>
    </div>
  )
}
