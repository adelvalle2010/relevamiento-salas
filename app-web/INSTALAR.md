# Instalar la app web de relevamiento en tu planilla

Se hace una sola vez y lleva unos 5 minutos.

1. Abrí la planilla **Relevamiento de salas informáticas** en Google Sheets.
2. Menú **Extensiones > Apps Script**.
3. En el archivo `Código.gs`, borrá lo que haya y pegá todo el contenido de **Codigo.gs**.
4. Tocá el **+** junto a "Archivos" > **HTML**, ponele de nombre `Index` (sin .html) y pegá todo el contenido de **Index.html**.
5. Permiso de Drive acotado (para las fotos): en **Configuración del proyecto** (engranaje de la izquierda) marcá **Mostrar el archivo de manifiesto "appsscript.json" en el editor**. Volvé al editor, abrí `appsscript.json` y reemplazá su contenido por el de **appsscript.json**. Así la app pide acceso solo a los archivos de Drive que crea ella (la carpeta de fotos) y no a todo tu Drive; si pide todo el Drive, Google muestra «Esta aplicación está bloqueada».
6. Guardá (ícono del disquete).
7. Arriba a la derecha: **Implementar > Nueva implementación**.
   - En el engranaje elegí **Aplicación web**.
   - *Ejecutar como*: **Yo**.
   - *Quién tiene acceso*: **Solo yo**. Si otros docentes van a cargar, elegí **Cualquier usuario con una cuenta de Google**.
8. **Implementar** y luego **Autorizar acceso** con tu cuenta. Si aparece "Google no verificó esta app", tocá **Configuración avanzada > Ir a … (no seguro)**: es tu propio script y solo accede a esta planilla.
9. Copiá la **URL de la aplicación web** (termina en `/exec`). Abrila en el celular y guardala en la pantalla de inicio.

## Usarla desde la página de GitHub (o cualquier otra web)

La página publicada en GitHub Pages es la misma app. Al abrirla está en vista previa; para que guarde en tu planilla:

1. En Apps Script, **Implementar > Administrar implementaciones >** lápiz. En *Quién tiene acceso* elegí **Cualquier usuario** y en *Versión* **Nueva versión**. **Implementar**. La URL `/exec` no cambia.
2. Recomendado: poné una clave. En Apps Script, **Configuración del proyecto** (engranaje) **> Propiedades de la secuencia de comandos > Agregar propiedad**. Nombre `CLAVE`, valor la palabra secreta que quieras. Guardá.
3. En la página, tocá **Conectar mi planilla**, pegá la URL `/exec` y la clave. Queda guardado solo en ese navegador (en cada celular o PC se conecta una vez).

Por qué: con acceso *Cualquier usuario* la URL `/exec` sirve sin iniciar sesión, así que quien la tenga puede leer y cargar datos. Por eso la URL **no** va escrita en el código público, y la clave agrega un segundo candado. La planilla en sí sigue privada en tu Drive.

Atajo para compartir con otro docente: `https://…/app-web/Index.html#conectar=URL_EXEC&clave=TU_CLAVE` conecta su navegador de una vez (mandalo por un canal privado).

## Uso
- **Salas**: cargá primero cada escuela y sala con su cantidad de equipos.
- **Relevar**: elegís la sala, tocás cada equipo y marcás enciende, monitor, teclado, ratón, internet y cables; después el estado general de la sala. Al guardar se agrega una fila en la hoja *Relevamiento* (totales de la sala), una fila por equipo en la hoja *Equipos* (se crea sola) y los pendientes que tildes en la hoja *Pendientes*.
- **Fotos y voz**: en Relevar podés tocar *Dictar* y hablar, o *Sacar foto*. Para que las fotos se guarden en Drive, ejecutá una vez la función `autorizarFotos` desde el editor de Apps Script (elegila arriba y tocá *Ejecutar*) y aceptá los permisos. Si Google dice «Esta aplicación está bloqueada», falta el paso 5 (manifiesto con el permiso acotado).
- **QR**: en Salas, *Ver QR*. Lleva el docente y abre en el celular la vista de esa sala.
- **Mantenimiento**: lo repuesto, reparado o mejorado. Puede cerrar un pendiente.
- **Reportes**: semana, mes, semestre o año, por sala. *Imprimir* abre el reporte en formato A4 (elegí *Guardar como PDF* si lo querés en archivo).
- **Pendientes**: botones *Excel* (descarga CSV que abre Excel o Sheets) y *PDF*.
- **Aplicaciones**: programas instalados por sala; se guardan en la hoja *Aplicaciones* (se crea sola).
- **Fotos**: galería de las fotos guardadas en Drive. Si no aparece ninguna, falta ejecutar `autorizarFotos`.
- **Salas > Para imprimir**: horarios, numeración y reglamento de cada sala.

## Si cambiás el código más adelante
**Implementar > Administrar implementaciones >** lápiz **> Versión: Nueva versión > Implementar**. La URL no cambia.
