# Declaración de uso de inteligencia artificial

## Herramienta utilizada

- **Claude (modelo Claude Opus 5.5, de Anthropic)**, a través de Claude Code.
- Fecha: diciembre de 2026.

## Qué ha hecho la IA

A partir del enunciado y la rúbrica de la práctica M5, la IA:

- propuso el producto inventado (RONDA, un temporizador de asaltos para gimnasios) y la dirección visual de «cartel de velada»;
- definió el sistema de diseño en `@theme` (paleta, tipografía, espaciado, sombras y animaciones);
- maquetó `index.html` con Tailwind y escribió el JavaScript del tema, el menú y el formulario;
- escribió los scripts de comprobación de contraste y de capturas, y el workflow de CI;
- redactó este README y organizó el historial de commits.

Los commits generados con IA llevan el trailer `Co-Authored-By: Claude`, de modo que el historial muestra qué partes se hicieron con ayuda de la IA.

## Qué se ha verificado

- `npm run build` y `npm run check:contrast` pasan sin errores (27 combinaciones de color, todas AA).
- La página se ha abierto con Playwright (Chromium) a 320, 360, 768, 1024 y 1280 px sin scroll horizontal; las capturas de `docs/capturas` salen de esa prueba.
- Se ha probado el menú móvil, el cambio de tema y la validación del formulario.

## Revisión del alumno

<!-- Completa esta sección con tus palabras antes de entregar: qué has revisado, qué
has entendido o cambiado y qué partes podrías explicar en una defensa oral
(por ejemplo: por qué @custom-variant, cómo se generan utilidades desde @theme,
por qué grid en el bento y flex en las tarjetas). -->

## Por qué se declara

La rúbrica pide una declaración explícita del uso de IA. Se declara también para dejar claro qué parte del trabajo es asistida y cuál es revisión y comprensión propia.
