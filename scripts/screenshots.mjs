// Genera las capturas del README a 360, 768 y 1280 px en tema claro y oscuro.
// Uso: npm run build && npm run screenshots
// (Necesita Chromium de Playwright: npx playwright install chromium)
import { preview } from 'vite'
import { chromium } from 'playwright'

const anchos = [360, 768, 1280]
const temas = ['claro', 'oscuro']
const salida = new URL('../docs/capturas/', import.meta.url)

const servidor = await preview({ preview: { port: 4179, strictPort: true } })
const url = servidor.resolvedUrls.local[0]
const navegador = await chromium.launch()

for (const tema of temas) {
  for (const ancho of anchos) {
    const pagina = await navegador.newPage({
      viewport: { width: ancho, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce', // sin animaciones: la captura sale estable
      colorScheme: tema === 'oscuro' ? 'dark' : 'light',
    })
    await pagina.goto(url)
    await pagina.evaluate(() => document.fonts.ready)
    const nombre = `ronda-${ancho}-${tema}.png`
    await pagina.screenshot({ path: new URL(nombre, salida).pathname, fullPage: true })
    console.log('✓', nombre)
    await pagina.close()
  }
}

await navegador.close()
servidor.httpServer.close()
