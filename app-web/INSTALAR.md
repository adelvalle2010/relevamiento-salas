# Instalar la app web de relevamiento en tu planilla

Se hace una sola vez y lleva unos 5 minutos.

1. Abrí la planilla **Relevamiento de salas informáticas** en Google Sheets.
2. Menú **Extensiones > Apps Script**.
3. En el archivo `Código.gs`, borrá lo que haya y pegá todo el contenido de **Codigo.gs**.
4. Tocá el **+** junto a "Archivos" > **HTML**, ponele de nombre `Index` (sin .html) y pegá todo el contenido de **Index.html**.
5. Guardá (ícono del disquete).
6. Arriba a la derecha: **Implementar > Nueva implementación**.
   - En el engranaje elegí **Aplicación web**.
   - *Ejecutar como*: **Yo**.
   - *Quién tiene acceso*: **Solo yo**. Si otros docentes van a cargar, elegí **Cualquier usuario con una cuenta de Google**.
7. **Implementar** y luego **Autorizar acceso** con tu cuenta. Si aparece "Google no verificó esta app", tocá **Configuración avanzada > Ir a … (no seguro)**: es tu propio script y solo accede a esta planilla.
8. Copiá la **URL de la aplicación web** (termina en `/exec`). Abrila en el celular y guardala en la pantalla de inicio.

## Uso
- **Salas**: cargá primero cada escuela y sala con su cantidad de equipos.
- **Relevar**: elegís la sala, tocás los equipos que no funcionan y marcás cada punto. Al guardar se agrega una fila en la hoja *Relevamiento* y los pendientes que tildes en la hoja *Pendientes*.
- **Mantenimiento**: lo repuesto, reparado o mejorado. Puede cerrar un pendiente.
- **Reportes**: mes, semestre o año, por sala.

## Si cambiás el código más adelante
**Implementar > Administrar implementaciones >** lápiz **> Versión: Nueva versión > Implementar**. La URL no cambia.
