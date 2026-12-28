# DESIGN.md

Reglas de diseño de este repo, salidas de correcciones del autor. Antes de crear o cambiar la interfaz, leé este archivo.

## Color

- **El modo oscuro de los imprimibles (`imprimibles/`) usa siempre estos tokens (estilo Raycast): fondo `#040506`, tarjetas `#07080a`, campos `#111214`, bordes `#363739`, texto `#ffffff` y secundario `#9c9c9d`, botón `#e6e6e6` / `#454647`. El coral `#ff6363` se usa solo como marca, nunca en botones ni fondos. Nunca un oscuro inventado.**
  Por qué: el autor dio su DESIGN.md estilo Raycast como la referencia del modo oscuro.
  <!-- 2026-12-01: "el modo oscuro debe tomarse del DESIGN.md adjunto (estilo Raycast)". Pendiente: confirmar si aplica también a la portada y a la app. -->

## Interacción

- **Todo control que cambia lo que se ve en la hoja o la página (paleta, tema, tamaño) va arriba de todo en su panel y se ve sin desplazar. La opción activa siempre lleva una marca visible (✓).**
  Por qué (supuesto, aprobado): si el control y su efecto no se ven juntos, parece que la función no existe.
  <!-- 2026-12-01: "lo de los colores NO está resuelto": el selector de paleta estaba abajo y no se encontraba. -->

## Publicación

- **Cada cambio en un `.css` o `.js` compartido (por ejemplo `imprimibles/comun.css` y `comun.js`) sube el `?v=N` en todos los enlaces que lo cargan.**
  Por qué (supuesto, aprobado): GitHub Pages y el navegador guardan la versión vieja, y el cambio parece no haberse hecho.
  Lo controla `herramientas/verificar_version.sh`, que corre en el workflow de publicación.
  <!-- 2026-12-01: el autor vio la versión anterior después de fusionar el PR #9. -->

## Portada (diciembre 2026)

- **La portada no usa capturas de la app como imagen.** Las imágenes son dibujos propios (SVG) que
  se animan y se pueden tocar: la sala de 20 equipos como personajes o como terminal.
  Por qué: el usuario rechazó las capturas («no me gustan para nada», 3 dic 2026) y antes el
  rediseño índigo/turquesa (PR #14).
- **Tres versiones publicadas** (3 dic 2026; Taller y Señal reemplazadas el 4 dic 2026 por elección del usuario):
  1 Nocturno (`index.html`, reemplazó a Lino el 28 dic 2026 con el DESIGN.md «AWE» que pasó el autor: fondo `#010101`,
  paneles `#16191b`, pastillas `#1f1f23`, texto `#e0e0e0` y secundario `#828b8d`, filetes `#252525`; Cormorant Garamond 400
  para títulos, Inter para texto, IBM Plex Mono 300 en mayúscula para etiquetas; sin sombras ni botones llenos de color;
  el cian va solo dentro del dibujo; la sala son 20 equipos de porcelana con ojos), 2 Recreo
  (`estilos/recreo.html`, reemplazó a Plano el 28 dic 2026 con el DESIGN.md «Duolingo» que pasó el autor: blanco, verde
  `#58cc02` en títulos, botón principal y pie, azul para enlaces, grises `#4b4b4b`/`#777777`, bordes de 2px y radio de 12px,
  sin sombras ni degradados; Nunito 900 y Nunito Sans; la sala son 20 computadoras con cara, y los colores de los personajes
  no se usan en la interfaz; personajes propios, nunca los de Duolingo) y 3 Consola (`estilos/consola.html`, ficha
  *Dark Dev Guide*: `#191a23`, tarjetas `#22232f`, un solo acento ámbar `#f2a154`, verde `#7bd88f` para lo que
  anda, Inter + JetBrains Mono; la sala es una terminal que releva línea por línea). Arriba de cada una, en la
  barra, hay un selector «1 Nocturno · 2 Recreo · 3 Consola» con el activo marcado ✓; el navegador recuerda el elegido
  (`localStorage relev.portada`) y `index.html` abre ese, salvo con `?estilo=nocturno`. Los valores viejos
  `taller` y `lino` se pasan solos a `nocturno`, `plano` a `recreo` y `senal` a `consola`; `estilos/senal.html` redirige a Consola y `estilos/plano.html` a Recreo.
  Comparador en `estilos/index.html`. Un cambio de contenido de la portada va en las tres.
- Nocturno y Consola comparten la estructura en `estilos/portada-base.css` (cada página pone sus colores y
  letras en `:root`). Movimiento, gráficas y menú comunes en `estilos/portada.js` (subir `?v=` al cambiarlos).
  Los imprimibles siguen con su estilo propio.
- No volver a Taller (ORYZO) ni a Señal, Lino o Plano sin preguntar: el usuario los reemplazó.
- **Menú ampliado** (4 dic 2026): botón «Menú» al final de la barra en las tres portadas, armado por
  `estilos/portada.js`. Abre un panel con «En esta página» (secciones con `id` y `data-menu`), «La app»
  (cada pestaña, enlazada con `app-web/Index.html#pestaña`) y «Recursos». Una pestaña nueva de la app se
  agrega en la lista `APP` de `portada.js`. Colores del panel: variables `--m-bg`, `--m-tx`, `--m-tx2`,
  `--m-ln`, `--m-ac` en el `:root` de cada portada.

- **Volver a la portada:** en la app, los imprimibles y el manual, el logo o el encabezado lleva a la portada y lo dice a la vista
  («← Volver a la portada»). Los enlaces a otros sitios se abren en pestaña nueva y llevan ↗; «Asistente de Laboratorio» va
  también en el pie de las tres portadas y, en la app, arriba junto a «Volver a la portada» y en el pie.
  <!-- 2026-12-28: "quiero que se abra en una nueva pestaña y que esté a la vista" y "un botón o en el logo poder volver a la portada". -->

## App (diciembre 2026)

- La app (`app-web/Index.html`) tiene cuatro estilos: Original (el verde azulado de siempre, por
  defecto), Recreo, Nocturno y Consola. Selector «Estilo» arriba,
  con el activo marcado ✓. Comparte la clave `localStorage relev.portada` con la portada.
- Los estilos solo cambian variables (`:root[data-tema=recreo|nocturno|consola]`). Un color nuevo en la app
  va como variable con valor en los cuatro estilos, nunca fijo en una regla.
- En Nocturno los estados (anda, regular, falla) llevan tonos casi sin saturar: su DESIGN.md no usa colores de
  estado, pero la app necesita distinguirlos de un vistazo.
- En Recreo, la app usa verde `#3f8a00` y azul `#0b7fb8`, más oscuros que en la portada, para que los textos chicos se lean.

## Apps Script (HtmlService)

- **En el JavaScript de `app-web/Index.html` nunca escribir `https://` literal dentro de cadenas: va como
  `https:\/\/`. Tampoco barra+asterisco juntos fuera de un comentario real.**
  Por qué: HtmlService quita comentarios al servir la app y a veces toma el `//` de `'https://...'` como
  comentario; corta el resto de la línea y la app queda en «Cargando…» (pasó con la Versión 11, 4 dic 2026).
