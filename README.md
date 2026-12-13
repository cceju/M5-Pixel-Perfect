# M5 · Pixel Perfect — *RONDA*

> «Utility-first o nada.»

Landing page de **RONDA**, un temporizador de asaltos de pared para gimnasios de boxeo, kickboxing y MMA. El producto es **inventado**: precios, especificaciones y testimonios son ficticios (la propia página lo dice en el pie y en las preguntas frecuentes).

Maquetada con **Tailwind CSS v4 en modo CSS-first**: no hay `tailwind.config.js`, todo el sistema de diseño vive en `@theme` dentro de [`src/style.css`](src/style.css).

![RONDA a 1280 px en tema claro](docs/capturas/ronda-1280-claro.png)

## Puesta en marcha

Requisitos: Node 20.19 o superior.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build |
| `npm run check:contrast` | Comprueba el contraste WCAG AA de todas las combinaciones de color usadas |
| `npm run screenshots` | Regenera las capturas de `docs/capturas` (necesita `npm run build` antes y Chromium de Playwright: `npx playwright install chromium`) |

La CI (GitHub Actions) ejecuta la comprobación de contraste y el build, y falla si alguien añade un `tailwind.config.*`.

## Stack

- Vite 8 + plugin oficial `@tailwindcss/vite`
- Tailwind CSS 4.3 (configuración solo en CSS)
- HTML semántico y un poco de JavaScript sin framework (tema, menú móvil, reloj de la maqueta y formulario de demostración)
- Fuentes autoalojadas con Fontsource: **Anton** (titulares de cartel), **Archivo** (texto) y **JetBrains Mono** (cifras del reloj y precios). No se hacen peticiones a Google Fonts.

## Estructura

```
index.html              Toda la maquetación (una sola página)
src/style.css           @import "tailwindcss", @theme, variante dark y utilidades propias
src/main.js             Tema claro/oscuro, menú móvil, reloj y formulario
scripts/contrast.mjs    Verificación de contraste AA leyendo los tokens de @theme
scripts/screenshots.mjs Capturas a 360/768/1280 en ambos temas
docs/capturas/          Capturas de este README
```

## Sistema de diseño (`@theme`)

| Grupo | Tokens | Utilidades que generan |
| --- | --- | --- |
| Color | `--color-lona-50…950` (neutros cálidos), `--color-sangre-300…900` (rojo de esquina), `--color-campana-200…600` (latón). Se eliminan los colores por defecto con `--color-*: initial`, así no se cuela un `blue-500` | `bg-lona-50`, `text-sangre-700`, `border-campana-400`… |
| Tipografía | `--font-display`, `--font-sans`, `--font-mono`, `--text-cartel`, `--text-cartel-lg`, `--text-reloj`, `--tracking-cartel`, `--tracking-etiqueta` | `font-display`, `text-cartel`, `tracking-etiqueta`… |
| Espaciado | `--spacing-seccion`, `--spacing-seccion-lg`, `--spacing-margen`, `--spacing-margen-md`, `--container-pagina`, `--container-texto` | `py-seccion`, `lg:py-seccion-lg`, `max-w-texto`… |
| Forma | `--radius-tarjeta`, `--shadow-golpe`, `--shadow-golpe-lg` (sombras duras, sin desenfoque, como un cartel impreso) | `rounded-tarjeta`, `shadow-golpe-lg`… |
| Movimiento | `--ease-golpe`, `--animate-entrada`, `--animate-entrada-lateral`, `--animate-cinta`, `--animate-latido` + sus `@keyframes` | `animate-entrada`, `animate-cinta`… |

Utilidades propias con `@utility`: `envoltorio` (contenedor de página con el margen del sistema), `retraso-*` (retraso escalonado de animaciones, p. ej. `retraso-200`), `rayado` (cinta diagonal tipo venda) y `trama` (puntos de cartel).

Todas las secciones usan la misma escala: `py-seccion` / `lg:py-seccion-lg` entre secciones, `gap-12` entre cabecera y contenido de sección, `gap-4`/`gap-6` entre tarjetas.

## Responsive (mobile-first)

Las clases sin prefijo son las de móvil; los prefijos solo **añaden** cambios hacia arriba. Breakpoints usados y por qué:

| Breakpoint | Ancho | Qué cambia |
| --- | --- | --- |
| *(base)* | 360 px | Una columna, botones a todo el ancho, navegación en menú desplegable |
| `sm` | 640 px | Botones del héroe en fila, botón «Reservar» visible en la cabecera, bento a 2 columnas |
| `md` | 768 px | Navegación completa, pasos a 3 columnas, precios a 2 columnas con «Velada» ocupando las dos |
| `lg` | 1024 px | Héroe a 2 columnas, bento 4×2 con la tarjeta estrella ocupando 2×2, ficha técnica con cabecera fija (`sticky`), precios a 3 columnas |

Verificado con Playwright a 320, 360, 768, 1024 y 1280 px: sin scroll horizontal en ninguno.

| 360 px | 768 px | 1280 px |
| --- | --- | --- |
| ![360 claro](docs/capturas/ronda-360-claro.png) | ![768 claro](docs/capturas/ronda-768-claro.png) | ![1280 claro](docs/capturas/ronda-1280-claro.png) |
| ![360 oscuro](docs/capturas/ronda-360-oscuro.png) | ![768 oscuro](docs/capturas/ronda-768-oscuro.png) | ![1280 oscuro](docs/capturas/ronda-1280-oscuro.png) |

## Flexbox y Grid

- **Grid** donde hay dos dimensiones o columnas que deben alinearse: héroe (`lg:grid-cols-[1.1fr_0.9fr]`), pasos, bento de modos (`col-span`/`row-span`), ficha técnica (`dl` con `gap-px` para pintar las líneas divisorias sin bordes sueltos), testimonios, precios y preguntas.
- **Flex** para alinear en un solo eje: cabecera, grupos de botones, el contenido interno de cada tarjeta (`flex-col` + `mt-auto` para pegar el botón abajo) y la cinta animada.
- **Sin hacks de posición**: la trama de puntos detrás del panel del héroe se apila en la misma celda de grid (`col-start-1 row-start-1`) en vez de usar `position: absolute`. Los únicos `position` son la cabecera `sticky`, la cabecera de la ficha técnica `sticky` en escritorio y el enlace «Saltar al contenido», que es el patrón estándar de accesibilidad.

## Modo oscuro

- Variante propia `@custom-variant dark (&:where(.dark, .dark *));` para poder elegir tema con un botón.
- Un script en `<head>` aplica el tema **antes de pintar** (sin parpadeo): primero la elección guardada en `localStorage`, si no hay, `prefers-color-scheme`. Si no has elegido, también sigue los cambios del sistema en caliente.
- `dark:` se usa con criterio, no invirtiendo todo: las superficies pasan de lona clara a tinta, el rojo de texto sube de `sangre-700` a `sangre-400` para mantener contraste, las sombras duras pasan de negras a rojas (`dark:shadow-sangre-700`) porque una sombra negra sobre fondo negro no se ve, y la tarjeta estrella baja a `sangre-800` para no deslumbrar.
- **Contraste AA verificado** con `npm run check:contrast`: 27 combinaciones de texto/fondo en ambos temas, todas ≥ 4,5:1 (texto normal) o ≥ 3:1 (texto grande y anillo de foco). La comprobación corre en la CI.

## Accesibilidad

Enlace para saltar al contenido, `aria-label` en las dos navegaciones, `aria-expanded`/`aria-controls` en el menú móvil (se cierra con Escape), `aria-pressed` en el botón de tema, anillo de foco visible en ambos temas, la maqueta del panel como `role="img"` con descripción, preguntas con `<details>` nativo y estado del formulario con `role="status"`. Todas las animaciones van con `motion-safe:` y el reloj se detiene con `prefers-reduced-motion`.

## ★ Bonus: animación de entrada

Las animaciones están registradas en `@theme` como `--animate-*` con sus `@keyframes` dentro del propio bloque, así Tailwind genera las utilidades `animate-entrada`, `animate-entrada-lateral`, `animate-cinta` y `animate-latido`:

```css
@theme {
  --ease-golpe: cubic-bezier(0.2, 0.9, 0.25, 1.15);
  --animate-entrada: entrada 700ms var(--ease-golpe) both;

  @keyframes entrada {
    from { opacity: 0; transform: translateY(1.5rem) scale(0.98); }
    to   { opacity: 1; transform: none; }
  }
}
```

En el héroe se escalonan con la utilidad propia `retraso-*`: `motion-safe:animate-entrada motion-safe:retraso-200`. La curva `--ease-golpe` se pasa un poco de largo y vuelve, como un golpe que entra.

## Limitaciones conocidas

- El formulario es una demostración: no envía datos a ningún sitio y lo dice al enviarlo.
- Las capturas se generan con `prefers-reduced-motion: reduce` para que salgan estables; por eso no se ve la animación en ellas.
- No se ha probado en Safari real (solo Chromium vía Playwright).

## Uso de IA

Ver [DECLARACION_IA.md](DECLARACION_IA.md).
