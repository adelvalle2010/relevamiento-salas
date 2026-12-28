# Relevamiento de salas informáticas

Proyecto para relevar a diario las salas de informática, registrar mantenimiento y pendientes, y sacar reportes mensuales, semestrales y anuales. Los datos se guardan en Google Sheets.

> Antes de crear o cambiar la interfaz, leé [DESIGN.md](DESIGN.md).

## Página web
https://adelvalle2010.github.io/relevamiento-salas/ : vista previa de la app con datos de ejemplo, manual con video y descarga de la planilla.

## Cómo funciona
- La planilla de Google Sheets tiene las hojas Instrucciones, Relevamiento, Mantenimiento, Pendientes, Reportes y Salas, con desplegables, puntaje automático (0 a 100) y reportes por mes, semestre y año.
- Relevamiento por equipo: en la app se toca cada equipo y se marca si enciende, monitor, teclado (y teclas faltantes), ratón, internet, cable de poder y cable de video, con una observación. Se guarda en la hoja **Equipos** (una fila por equipo en cada relevamiento; la app la crea sola la primera vez). Los totales de la sala en *Relevamiento* se calculan desde los equipos, así que la hoja Reportes sigue igual.
- Desde el celular: el QR de cada sala lleva escuela, sala y docente, y abre una vista solo para relevar esa sala. Se puede dictar por voz (“equipo 5 no enciende”, “limpieza regular”) y sacar fotos de la sala o de cada equipo. Las fotos van a la carpeta de Drive «Relevamiento de salas - Fotos» y quedan enlazadas en la hoja **Fotos**. La primera vez hay que autorizar el acceso a Drive (en Apps Script, ejecutar la función `autorizarFotos`).
- El QR generado desde la app de Apps Script abre la página pública (`PAGINA_PUBLICA` en `Index.html`), donde funcionan el micrófono y la cámara, y la conecta sola con la planilla. Si la dejás vacía, el QR abre la app de Apps Script.
- Pestaña **Fotos**: muestra las fotos guardadas en Drive (miniaturas traídas desde tu Drive) con enlace a cada archivo y a la carpeta.
- Pestaña **Ocupación**: muestra qué grupo usa cada sala en la semana y resalta los huecos libres para trabajar. Arriba, el estado de cada sala en este momento («Libre ahora hasta las 10:30» u «Ocupada por 3.º B»). Tocá un hueco libre para anotar una clase. Se guarda en la hoja **Horarios** (se crea sola). Botón **Importar Excel**: lee .xlsx, .xls, .ods o .csv en forma de lista (una fila por clase: Día, Inicio, Fin, Grupo, Docente, Sala…) o de grilla (días en columnas y franjas en filas); reconoce las columnas solo y deja corregirlas antes de importar.
- En **Ocupación** y en **Salas**, los botones **QR de la sala** y **QR de todas las salas** (también en `imprimibles/qr.html`, listos en A4) arman un código con los horarios de esa sala o de toda la escuela. Se abre en `horario/`, que muestra qué hay ahora y la semana con los huecos libres. Los horarios van escritos en el enlace (no da acceso a la planilla), así que hay que generarlo de nuevo si cambian.
- Pestaña **Aplicaciones**: registra los programas instalados en cada sala (versión, categoría, en qué equipos, observación). Se guarda en la hoja **Aplicaciones** (se crea sola). Se puede imprimir o exportar a Excel.
- **Reportes** por semana, mes, semestre o año, con botón *Imprimir* (formato A4 claro, sirve para guardar como PDF). **Pendientes** se exporta a Excel (CSV) o PDF.
- En **Salas** cada sala tiene enlaces al material para imprimir (horarios, numeración de equipos y reglamento, en `imprimibles/`) con sus datos ya cargados.
- La app web es un proyecto de Google Apps Script vinculado a esa planilla: lee y escribe directamente en sus hojas.

## Carpetas
- `app-web/`: código de la app. `Codigo.gs` e `Index.html` son los dos archivos del proyecto Apps Script. `INSTALAR.md` explica cómo instalarla en una planilla nueva. Si abrís Index.html directo en el navegador, funciona en modo de vista previa con datos de ejemplo.
- `planilla/`: copia en Excel de la planilla original, vacía, con hojas, desplegables, fórmulas y reportes.
- `manual/`: manual de usuario (`manual.html`, abrir en el navegador), video narrado, audio, subtítulos, capturas y guion de la narración.
- `imprimibles/`: hojas A4 para imprimir: horarios de los asistentes de laboratorio (`horarios.html`), numeración de equipos con el logo del centro para recortar y pegar (`numeracion.html`) reglamento de la sala (`reglamento.html`), bitácora de trabajo semanal (`bitacora.html`) y deberes del asistente 433 para tildar (`deberes.html`, sale de los documentos de UTU «Funciones del asistente de laboratorio informático área 433» y «Sugerencias de trabajo para el asistente 433»; cada tarea cita su origen), QR de horarios (`qr.html`) y lista de insumos informáticos (`insumos.html`). Se completan en el navegador (los datos quedan solo en ese navegador) y se pueden precargar con `?escuela=&sala=&docentes=&equipos=`; si la app está conectada a la planilla, ofrecen elegir la sala.
- `herramientas/`: script en Python (openpyxl) que genera la planilla desde cero.

## Para actualizar la app
1. Editá `app-web/Index.html` o `Codigo.gs`.
2. Pegá el contenido en el archivo del mismo nombre en Apps Script y guardá.
3. Implementar > Gestionar implementaciones > lápiz > Versión nueva > Implementar. La URL no cambia.

## Pestaña Ayuda (video y audio)
Subí `manual/manual-relevamiento.mp4` y `manual/manual-relevamiento.mp3` a Google Drive y reemplazá `ID_DEL_VIDEO_EN_DRIVE` e `ID_DEL_AUDIO_EN_DRIVE` en `app-web/Index.html` por los IDs de esos archivos (la parte de la URL entre `/d/` y `/view`). Para que otros los vean, compartilos con cualquiera que tenga el enlace.

## Crear tu propia copia
1. Subí `planilla/Relevamiento de salas informaticas.xlsx` a Google Drive y abrilo como Hoja de cálculo de Google (o generalo con `python herramientas/generar_planilla.py salida.xlsx`).
2. Seguí `app-web/INSTALAR.md`.

## Versión y derechos
Versión 3.1.0. Autor: Prof. Andrés del Valle. © 2026. Todos los derechos reservados: prohibida su copia, reproducción, modificación o distribución, total o parcial, sin autorización escrita del autor. Ver `LICENSE`.
