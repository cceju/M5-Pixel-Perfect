import './style.css'

const raiz = document.documentElement

/* ---------- Modo oscuro ---------- */
const botonTema = document.querySelector('[data-tema]')

function pintarBotonTema() {
  const oscuro = raiz.classList.contains('dark')
  botonTema.setAttribute('aria-pressed', String(oscuro))
}

botonTema.addEventListener('click', () => {
  const oscuro = raiz.classList.toggle('dark')
  localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro')
  pintarBotonTema()
})

// Si el usuario no ha elegido nada, se sigue al sistema también en caliente
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (evento) => {
  if (localStorage.getItem('tema')) return
  raiz.classList.toggle('dark', evento.matches)
  pintarBotonTema()
})

pintarBotonTema()

/* ---------- Menú móvil ---------- */
const botonMenu = document.querySelector('[data-menu]')
const menu = document.getElementById('menu-movil')

function cerrarMenu() {
  menu.hidden = true
  botonMenu.setAttribute('aria-expanded', 'false')
}

botonMenu.addEventListener('click', () => {
  const abrir = menu.hidden
  menu.hidden = !abrir
  botonMenu.setAttribute('aria-expanded', String(abrir))
})

menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) cerrarMenu()
})

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && !menu.hidden) {
    cerrarMenu()
    botonMenu.focus()
  }
})

/* ---------- Reloj de la maqueta del héroe ---------- */
const reloj = document.querySelector('[data-reloj]')
const reducirMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches
let segundos = 2 * 60 + 47

function formatear(total) {
  const m = String(Math.floor(total / 60)).padStart(2, '0')
  const s = String(total % 60).padStart(2, '0')
  return `${m}:${s}`
}

if (!reducirMovimiento) {
  setInterval(() => {
    segundos = segundos > 0 ? segundos - 1 : 180
    reloj.textContent = formatear(segundos)
  }, 1000)
}

/* ---------- Formulario de aviso (demo, no envía nada) ---------- */
const formulario = document.querySelector('[data-reserva]')
const estado = document.getElementById('estado-reserva')

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const correo = formulario.elements.correo

  if (!correo.checkValidity()) {
    correo.setAttribute('aria-invalid', 'true')
    estado.textContent = 'Escribe un correo válido, por ejemplo nombre@gimnasio.es.'
    estado.className = 'min-h-6 text-sm font-semibold text-sangre-700 dark:text-sangre-400'
    correo.focus()
    return
  }

  correo.removeAttribute('aria-invalid')
  estado.textContent = 'Apuntado. (Es una demo: el correo no se envía a ningún sitio.)'
  estado.className = 'min-h-6 text-sm font-semibold text-lona-950 dark:text-lona-100'
  formulario.reset()
})
