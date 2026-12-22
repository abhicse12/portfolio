import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points } from '@react-three/drei/core/Points.js'
import { PointMaterial } from '@react-three/drei/core/PointMaterial.js'
import { AdditiveBlending, MathUtils } from 'three'

function Particles({ light, onReady }) {
  const ref = useRef(null)
  const started = useRef(false)
  const positions = useMemo(() => {
    const count = light ? 55 : 135
    const xyz = new Float32Array(count * 3)
    for (let j = 0; j < count; j++) {
      xyz[j * 3] = (Math.random() - 0.5) * 11
      xyz[j * 3 + 1] = (Math.random() - 0.5) * 6
      xyz[j * 3 + 2] = (Math.random() - 0.5) * 4
    }
    return xyz
  }, [light])
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, .05)
    const t = clock.elapsedTime
    const { x, y } = pointer
    const group = ref.current
    group.rotation.x = MathUtils.damp(group.rotation.x, y * .12 + scrollY / innerHeight * .55, 3, dt)
    group.rotation.y = MathUtils.damp(group.rotation.y, x * .17 + .08 * Math.sin(t * .22), 3, dt)
    for (let j = 1; j < positions.length; j += 3) {
      positions[j] += dt * (0.024 + (j % 7) * 0.014)
      if (positions[j] > 3) positions[j] -= 6
    }
    group.geometry.attributes.position.needsUpdate = true
    if (!started.current) { started.current = true; onReady() }
  })
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent depthWrite={false} size={0.014} color="#ffdaa2" blending={AdditiveBlending} opacity={0.55} />
    </Points>
  )
}

const pointer = { x: 0, y: 0 }
export default function Field({ light, active, onReady, onLost }) {
  useEffect(() => {
    const move = e => {
      pointer.x = 2 * e.clientX / innerWidth - 1
      pointer.y = 2 * e.clientY / innerHeight - 1
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <Canvas camera={{ position: [0, 0, 5], fov: 48 }}
    dpr={[1, light ? 1 : 1.5]} gl={{ antialias: false, alpha: true }}
    frameloop={active ? 'always' : 'never'}
    onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}>
    <Particles light={light} onReady={onReady} />
  </Canvas>
}
