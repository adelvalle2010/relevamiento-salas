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

## Portada: estilo ORYZO (diciembre 2026, en prueba)

La portada (`index.html`) y sus variantes en `estilos/` usan el estilo ORYZO que pidió el usuario:
crema `#ffedd7` sobre nogal `#100904`, corteza `#382416` como única superficie llena, bordes
punteados `#40372e`, todo en mayúsculas con Inter 500 (`"ss01" on`) salvo el texto de lectura,
sin sombras, y brasa `#dc5000` solo en la línea de crédito. Tokens y piezas comunes en
`estilos/oryzo.css` y `estilos/oryzo.js` (subir `?v=` al cambiarlos).

- **Por qué:** lo pidió el usuario con su propio archivo de estilo; el rediseño índigo/turquesa
  (PR #14) fue rechazado.
- **Cómo aplicarlo:** la app y los imprimibles siguen con su estilo propio. Hay tres versiones
  (A editorial en `index.html`, B `estilos/cine.html`, C `estilos/mosaico.html`) hasta que el
  usuario elija una; después se borran las otras.
