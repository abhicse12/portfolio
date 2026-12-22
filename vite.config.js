import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seo, profile } from './src/data/portfolio.js'

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core'
          if (id.endsWith('/three/build/three.module.js')) return 'three-renderer'
        },
      },
    },
  },
  plugins: [
    react(), tailwindcss(),
    {
      name: 'portfolio-head',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: profile.resume, source: readFileSync(profile.resume) })
      },
      transformIndexHtml() {
        const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
        const base = (seo.siteUrl || (host ? 'https://' + host : '')).replace(/\/$/, '')
        const meta = (name, content) => ({
          tag: 'meta', attrs: { [name.startsWith('og:') ? 'property' : 'name']: name, content: escape(content) },
        })
        return [
          { tag: 'title', children: escape(seo.title) },
          meta('author', profile.firstName + ' ' + profile.lastName),
          meta('description', seo.description), meta('og:type', 'website'),
          meta('og:title', seo.title), meta('og:description', seo.description),
          meta('og:image', base + seo.image), meta('og:image:alt', seo.title),
          meta('twitter:card', 'summary_large_image'),
          ...(base ? [meta('og:url', base + '/'), { tag: 'link', attrs: { rel: 'canonical', href: base + '/' } }] : []),
        ]
      },
    },
  ],
})
