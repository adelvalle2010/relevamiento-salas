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
  se animan y se pueden tocar: la sala de 20 equipos en isométrico, en plano o como tablero.
  Por qué: el usuario rechazó las capturas («no me gustan para nada», 3 dic 2026) y antes el
  rediseño índigo/turquesa (PR #14).
- **Quedan las tres versiones publicadas** (lo pidió el usuario el 3 dic 2026): 1 Taller (`index.html`,
  estilo ORYZO del usuario: crema `#ffedd7` sobre nogal `#100904`, mayúsculas Inter 500, brasa `#dc5000`
  solo en el crédito), 2 Plano (`estilos/plano.html`, papel y tinta con lapicera roja) y 3 Señal
  (`estilos/senal.html`, verde `#133621` y amarillo `#f4d96c`). Arriba de cada una, en la barra, hay un
  selector «1 Taller · 2 Plano · 3 Señal» con el activo marcado ✓; el navegador recuerda el elegido
  (`localStorage relev.portada`) y `index.html` abre ese, salvo con `?estilo=taller`. Comparador en
  `estilos/index.html`. Un cambio de contenido de la portada va en las tres.
- **Menú ampliado** (4 dic 2026): botón «Menú» al final de la barra en las tres portadas, armado por
  `estilos/portada.js`. Abre un panel con «En esta página» (secciones con `id` y `data-menu`), «La app»
  (cada pestaña, enlazada con `app-web/Index.html#pestaña`) y «Recursos». Una pestaña nueva de la app se
  agrega en la lista `APP` de `portada.js`. Colores del panel: variables `--m-bg`, `--m-tx`, `--m-tx2`,
  `--m-ln`, `--m-ac` en el `:root` de cada portada.
- Movimiento y gráficas comunes en `estilos/portada.js`; estilo ORYZO en `estilos/oryzo.css`
  (subir `?v=` al cambiarlos). Los imprimibles siguen con su estilo propio.

## App (diciembre 2026)

- La app (`app-web/Index.html`) tiene cuatro estilos: Original (el verde azulado de siempre, por
  defecto), Plano, Taller y Señal, elegidos por el usuario el 3 dic 2026. Selector «Estilo» arriba,
  con el activo marcado ✓. Comparte la clave `localStorage relev.portada` con la portada.
- Los estilos solo cambian variables (`:root[data-tema=plano|taller|senal]`). Un color nuevo en la app
  va como variable con valor en los cuatro estilos, nunca fijo en una regla.
