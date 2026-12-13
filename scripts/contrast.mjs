// Comprueba el contraste WCAG 2.x de las combinaciones de color que usa la página,
// leyendo los valores directamente de los tokens de @theme en src/style.css.
// Sale con código 1 si alguna combinación no llega al mínimo (CI la usa).
import { readFileSync } from 'node:fs'
import { parse, wcagContrast } from 'culori'

const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8')
const tokens = Object.fromEntries(
  [...css.matchAll(/--color-([a-z]+(?:-\d+)?):\s*([^;]+);/g)].map(([, nombre, valor]) => [nombre, valor.trim()]),
)

const color = (nombre) => {
  const c = parse(tokens[nombre])
  if (!c) throw new Error(`Token desconocido: --color-${nombre}`)
  return c
}

// AA: 4.5 texto normal · 3 texto grande (≥24px o ≥18.66px en negrita) y elementos de interfaz
const NORMAL = 4.5
const GRANDE = 3

// [texto, fondo, mínimo, dónde se usa]
const combinaciones = {
  claro: [
    ['lona-950', 'lona-50', NORMAL, 'texto principal'],
    ['lona-700', 'lona-50', NORMAL, 'texto secundario'],
    ['lona-700', 'lona-100', NORMAL, 'texto secundario en Modos y Preguntas'],
    ['sangre-700', 'lona-50', NORMAL, 'antetítulos, numeración, checks'],
    ['sangre-700', 'lona-100', NORMAL, 'antetítulos en Modos y Preguntas'],
    ['sangre-600', 'lona-50', GRANDE, 'titular "la campana" (texto grande)'],
    ['white', 'sangre-600', NORMAL, 'botón principal'],
    ['white', 'sangre-700', NORMAL, 'botón principal (hover)'],
    ['campana-300', 'lona-950', NORMAL, 'etiquetas sobre tinta'],
    ['lona-950', 'campana-400', NORMAL, 'tarjeta Circuito, cinta, testimonio destacado'],
    ['lona-100', 'lona-950', NORMAL, 'testimonios y panel del héroe'],
    ['lona-300', 'lona-950', NORMAL, 'texto secundario sobre tinta'],
    ['lona-600', 'white', NORMAL, 'placeholder del correo'],
    ['sangre-600', 'lona-50', GRANDE, 'anillo de foco'],
  ],
  oscuro: [
    ['lona-100', 'lona-950', NORMAL, 'texto principal'],
    ['lona-300', 'lona-950', NORMAL, 'texto secundario'],
    ['lona-300', 'lona-900', NORMAL, 'texto secundario en Modos y Preguntas'],
    ['sangre-400', 'lona-950', NORMAL, 'antetítulos, numeración, checks'],
    ['sangre-400', 'lona-900', NORMAL, 'antetítulos en Modos y Preguntas'],
    ['white', 'sangre-600', NORMAL, 'botón principal'],
    ['white', 'sangre-800', NORMAL, 'tarjeta Sparring rotativo'],
    ['lona-950', 'campana-300', NORMAL, 'etiqueta del héroe'],
    ['lona-100', 'lona-900', NORMAL, 'panel del héroe y testimonios'],
    ['lona-200', 'lona-800', NORMAL, 'tarjeta Solo campana'],
    ['campana-300', 'lona-800', NORMAL, 'tarjeta Solo campana (etiqueta)'],
    ['lona-400', 'lona-900', NORMAL, 'placeholder del correo'],
    ['campana-300', 'lona-950', GRANDE, 'anillo de foco'],
  ],
}

let fallos = 0
for (const [tema, lista] of Object.entries(combinaciones)) {
  console.log(`\nTema ${tema}`)
  for (const [texto, fondo, minimo, uso] of lista) {
    const ratio = wcagContrast(color(texto), color(fondo))
    const ok = ratio >= minimo
    if (!ok) fallos++
    console.log(`${ok ? '✓' : '✗'} ${ratio.toFixed(2).padStart(5)}:1 (mín. ${minimo}) ${texto} sobre ${fondo} · ${uso}`)
  }
}

if (fallos) {
  console.error(`\n${fallos} combinación(es) por debajo de AA`)
  process.exit(1)
}
console.log('\nTodas las combinaciones cumplen WCAG AA')
