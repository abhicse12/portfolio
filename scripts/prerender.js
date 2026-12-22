// Generate the same page React hydrates. No server or browser is needed at runtime.
import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  esbuild: { jsx: 'automatic' },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const html = await readFile('dist/index.html', 'utf8')
  const content = renderToString(createElement(App))
  await writeFile('dist/index.html', html.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'))
} finally {
  await vite.close()
}
