import { useEffect, useRef } from 'react'
import { fullName, profile } from './data/portfolio'

// Use the connected black border of the supplied portrait as a CSS mask.
// Dark pixels enclosed by the jacket and face stay opaque.
function silhouette(image) {
  const canvas = document.createElement('canvas')
  const w = canvas.width = Math.min(800, image.naturalWidth)
  const h = canvas.height = Math.round(w * image.naturalHeight / image.naturalWidth)
  const ctx = canvas.getContext('2d')
  ctx.drawImage(image, 0, 0, w, h)
  const layer = ctx.getImageData(0, 0, w, h)
  const pixels = layer.data
  const pending = new Int32Array(w * h)
  let size = 0
  function visit(k) {
    const p = k * 4
    if (pixels[p + 3] && Math.max(pixels[p], pixels[p + 1], pixels[p + 2]) < 18) {
      pixels[p + 3] = 0
      pending[size++] = k
    }
  }
  for (let j = 0; j < h; j++) {
    visit(j * w)
    visit(j * w + w - 1)
  }
  while (size) {
    const k = pending[--size]
    if (k % w > 0) visit(k - 1)
    if (k % w < w - 1) visit(k + 1)
    if (k >= w) visit(k - w)
    if (k < w * (h - 1)) visit(k + w)
  }
  for (let k = 0; k < pixels.length; k += 4) pixels[k] = pixels[k + 1] = pixels[k + 2] = 255
  ctx.putImageData(layer, 0, 0)
  return canvas.toDataURL()
}

export default function Portrait() {
  const frame = useRef()
  useEffect(() => {
    const el = frame.current
    const img = el.querySelector('img')
    const apply = () => {
      if (img.naturalWidth) {
        el.style.setProperty('--silhouette', 'url(' + silhouette(img) + ')')
        el.classList.add('loaded')
      }
    }
    if (img.complete) apply()
    else img.addEventListener('load', apply, { once: true })
    return () => img.removeEventListener('load', apply)
  }, [])
  return (
    <div ref={frame} className="cutout">
      <img className="subject" src={profile.portrait} alt={fullName} fetchPriority="high" />
    </div>
  )
}
