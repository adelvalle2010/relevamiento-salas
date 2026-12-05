/**
 * Relevamiento de Salas — versión 3.1.0
 * Autor: Prof. Andrés del Valle. © 2026 Prof. Andrés del Valle. Todos los derechos reservados.
 * Prohibida su copia, reproducción, modificación o distribución, total o parcial, sin autorización escrita del autor.
 *
 * Relevamiento de salas informáticas — app web conectada a la planilla.
 * Pegá este archivo en Extensiones > Apps Script (como Código.gs)
 * y el archivo Index.html como un archivo HTML llamado "Index".
 */

const HOJAS = {
  salas: 'Salas',
  rel: 'Relevamiento',
  mant: 'Mantenimiento',
  pend: 'Pendientes',
  eq: 'Equipos',
  fotos: 'Fotos',
  apps: 'Aplicaciones',
  hor: 'Horarios'
};
const VERSION = '3.1.0';
const FOTOS_COLS = ['Fecha', 'Hora', 'Escuela', 'Sala', 'Equipo', 'Foto', 'Responsable', 'ID archivo', 'Miniatura'];
const APPS_COLS = ['Escuela', 'Sala', 'Aplicación', 'Versión', 'Categoría', 'Equipos', 'Observación', 'Actualizado'];
const HOR_COLS = ['Escuela', 'Sala', 'Día', 'Inicio', 'Fin', 'Grupo', 'Docente', 'Materia', 'Observación'];
const DIAS_SEM = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const CARPETA_FOTOS = 'Relevamiento de salas - Fotos';

/* Hoja Equipos: una fila por equipo en cada relevamiento. Se crea sola si no existe. */
const EQ_COLS = ['Fecha', 'Hora', 'Escuela', 'Sala', 'Equipo', 'Estado', 'Enciende', 'Monitor', 'Teclado',
  'Teclas faltantes', 'Ratón', 'Internet', 'Cable de poder', 'Cable de video', 'Observación', 'Responsable'];

function doGet(e) {
  // ?api=1 devuelve los datos en JSON (lo usa la página publicada fuera de Apps Script, por ejemplo GitHub Pages)
  if (e && e.parameter && e.parameter.api) return api_('obtenerDatos', [], e.parameter.clave);
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Relevamiento de salas')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ---------- API para la página publicada fuera de Apps Script ----------
 * La página envía un POST con {fn, args, clave} y recibe {ok, data} o {ok:false, error}.
 * Para que funcione, la implementación tiene que tener acceso "Cualquier usuario".
 * Opcional pero recomendado: en Configuración del proyecto > Propiedades de la secuencia de comandos,
 * agregá la propiedad CLAVE con una palabra secreta. Sin esa clave nadie puede leer ni escribir.
 */
/** Ejecutala una vez desde el editor (botón Ejecutar) para autorizar el acceso a Drive que usan las fotos. */
function autorizarFotos() {
  return 'Carpeta de fotos lista: https://drive.google.com/drive/folders/' + carpetaFotos_();
}

function apiFunciones_() {
  return {
    obtenerDatos: obtenerDatos, guardarRelevamiento: guardarRelevamiento, guardarMantenimiento: guardarMantenimiento,
    guardarPendiente: guardarPendiente, cambiarEstadoPendiente: cambiarEstadoPendiente, guardarSala: guardarSala,
    guardarAplicacion: guardarAplicacion, borrarAplicacion: borrarAplicacion, obtenerFotos: obtenerFotos,
    guardarHorario: guardarHorario, borrarHorario: borrarHorario, importarHorarios: importarHorarios
  };
}

function doPost(e) {
  let req = {};
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return json_({ ok: false, error: 'Pedido inválido' }); }
  return api_(req.fn, Array.isArray(req.args) ? req.args : [], req.clave);
}

function api_(fn, args, clave) {
  try {
    const esperada = PropertiesService.getScriptProperties().getProperty('CLAVE');
    if (esperada && String(clave || '') !== esperada) return json_({ ok: false, error: 'Clave incorrecta' });
    const f = apiFunciones_()[fn];
    if (!f) return json_({ ok: false, error: 'Función no permitida: ' + fn });
    return json_({ ok: true, data: f.apply(null, args) });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function hoja_(nombre) {
  const sh = SpreadsheetApp.getActive().getSheetByName(nombre);
  if (!sh) throw new Error('No encuentro la hoja "' + nombre + '"');
  return sh;
}

function fecha_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return v === '' || v == null ? '' : String(v);
}
function hora_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'HH:mm');
  return v === '' || v == null ? '' : String(v);
}
function aFecha_(s) {
  if (!s) return '';
  const p = String(s).split('-');
  return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}

/** Filas con datos (según una columna clave), sin contar las filas que solo tienen fórmulas. */
function filas_(sh, nCols, colClave) {
  const last = sh.getLastRow();
  if (last < 2) return [];
  const vals = sh.getRange(2, 1, last - 1, nCols).getValues();
  const out = [];
  vals.forEach((r, i) => { if (r[colClave] !== '' && r[colClave] != null) out.push({ fila: i + 2, v: r }); });
  return out;
}

/** Primera fila libre (columna clave vacía), respetando las fórmulas ya cargadas. */
function filaLibre_(sh, colClave) {
  const last = Math.max(sh.getLastRow(), 1);
  if (last >= 2) {
    const vals = sh.getRange(2, colClave + 1, last - 1, 1).getValues();
    for (let i = 0; i < vals.length; i++) if (vals[i][0] === '' || vals[i][0] == null) return i + 2;
  }
  return last + 1;
}

/** Copia fórmulas de la fila anterior si se escribe más allá de las filas preparadas. */
function asegurarFormulas_(sh, fila, desdeCol, nCols) {
  if (fila <= 2) return;
  const destino = sh.getRange(fila, desdeCol, 1, nCols);
  if (destino.getFormulas()[0].every(f => f === '')) {
    sh.getRange(fila - 1, 1, 1, sh.getLastColumn()).copyTo(sh.getRange(fila, 1, 1, sh.getLastColumn()), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false);
    sh.getRange(fila - 1, 1, 1, sh.getLastColumn()).copyTo(sh.getRange(fila, 1, 1, sh.getLastColumn()), SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
    sh.getRange(fila, 1, 1, desdeCol - 1).clearContent();
  }
}

function hojaEquipos_(crear) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(HOJAS.eq);
  if (!sh && crear) {
    sh = ss.insertSheet(HOJAS.eq);
    sh.getRange(1, 1, 1, EQ_COLS.length).setValues([EQ_COLS]).setFontWeight('bold').setBackground('#1d3fa8').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('dd/mm/yyyy');
    sh.getRange('B:B').setNumberFormat('@');
    sh.setColumnWidths(1, EQ_COLS.length, 110);
    sh.setColumnWidth(15, 260);
    const r = sh.getRange('F2:F');
    sh.setConditionalFormatRules([
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('No funciona').setBackground('#fde2df').setFontColor('#c4362b').setRanges([r]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Con fallas').setBackground('#fff1cc').setFontColor('#a86f00').setRanges([r]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('OK').setFontColor('#157a45').setRanges([r]).build()
    ]);
  }
  return sh;
}

/*
 * Las fotos usan el servicio avanzado Drive (API v3) con el permiso drive.file (solo los archivos que crea
 * la app). DriveApp exige permiso sobre todo el Drive y Google lo bloquea en apps sin verificar
 * («Esta aplicación está bloqueada»). El servicio Drive y los permisos están en appsscript.json.
 */
/** ID de la carpeta de Drive para las fotos (se crea la primera vez y se recuerda). */
function carpetaFotos_() {
  const props = PropertiesService.getScriptProperties(), id = props.getProperty('CARPETA_FOTOS');
  if (id) { try { if (!Drive.Files.get(id, { fields: 'id,trashed' }).trashed) return id; } catch (e) {} }
  const c = Drive.Files.create({ name: CARPETA_FOTOS, mimeType: 'application/vnd.google-apps.folder' }, null, { fields: 'id' });
  props.setProperty('CARPETA_FOTOS', c.id);
  return c.id;
}

/** Guarda las fotos (JPEG en base64) en Drive y las enlaza en la hoja Fotos. Devuelve un aviso si algo falló. */
function guardarFotos_(d) {
  const fotos = Array.isArray(d.fotos) ? d.fotos.slice(0, 12) : [];
  if (!fotos.length) return '';
  try {
    const carpeta = carpetaFotos_(), ss = SpreadsheetApp.getActive();
    let sh = ss.getSheetByName(HOJAS.fotos);
    if (!sh) {
      sh = ss.insertSheet(HOJAS.fotos);
      sh.getRange(1, 1, 1, FOTOS_COLS.length).setValues([FOTOS_COLS]).setFontWeight('bold').setBackground('#1d3fa8').setFontColor('#ffffff');
      sh.setFrozenRows(1); sh.getRange('A:A').setNumberFormat('dd/mm/yyyy'); sh.getRange('B:B').setNumberFormat('@');
      sh.setColumnWidths(1, FOTOS_COLS.length, 120);
    }
    [[8, 'ID archivo'], [9, 'Miniatura']].forEach(([c, t]) => { if (sh.getRange(1, c).getValue() === '') sh.getRange(1, c).setValue(t).setFontWeight('bold').setBackground('#1d3fa8').setFontColor('#ffffff'); });
    if (!sh.isColumnHiddenByUser(9)) sh.hideColumns(9);
    const filas = fotos.map((f, i) => {
      const nombre = [d.fecha, String(d.hora || '').replace(':', '.'), d.escuela, d.sala, f.equipo ? 'equipo ' + f.equipo : 'sala', i + 1].join(' - ') + '.jpg';
      const blob = Utilities.newBlob(Utilities.base64Decode(String(f.data || '')), 'image/jpeg', nombre);
      const archivo = Drive.Files.create({ name: nombre, parents: [carpeta], mimeType: 'image/jpeg' }, blob, { fields: 'id' });
      const mini = /^data:image\/jpeg;base64,/.test(String(f.mini || '')) && f.mini.length < 45000 ? f.mini : '';
      return [aFecha_(d.fecha), d.hora || '', d.escuela, d.sala, f.equipo ? Number(f.equipo) : 'Sala',
        '=HYPERLINK("https://drive.google.com/file/d/' + archivo.id + '/view","Ver foto")', d.responsable || '', archivo.id, mini];
    });
    sh.getRange(sh.getLastRow() + 1, 1, filas.length, FOTOS_COLS.length).setValues(filas);
    return '';
  } catch (err) {
    return 'El relevamiento se guardó, pero las fotos no: ' + (err && err.message || err) + '. Abrí Apps Script y autorizá el acceso a Drive.';
  }
}

/** Fotos guardadas (las más recientes primero), con una miniatura para mostrarlas en la app. */
function obtenerFotos(f) {
  f = f || {};
  const sh = SpreadsheetApp.getActive().getSheetByName(HOJAS.fotos);
  if (!sh || sh.getLastRow() < 2) return [];
  const n = sh.getLastRow() - 1, cols = 9;
  const vals = sh.getRange(2, 1, n, cols).getValues(), forms = sh.getRange(2, 6, n, 1).getFormulas();
  const out = [];
  for (let i = vals.length - 1; i >= 0 && out.length < 40; i--) {
    const v = vals[i];
    if (f.escuela && String(v[2]) !== f.escuela) continue;
    if (f.sala && String(v[3]) !== f.sala) continue;
    const url = (String(forms[i][0]).match(/HYPERLINK\("([^"]+)"/i) || [])[1] || '';
    const id = String(v[7] || '') || (url.match(/\/d\/([\w-]+)/) || url.match(/id=([\w-]+)/) || [])[1] || '';
    // Miniatura guardada al subir la foto (con drive.file no se pueden pedir miniaturas a Drive)
    const thumb = /^data:image\//.test(String(v[8] || '')) ? String(v[8]) : '';
    out.push({ fecha: fecha_(v[0]), hora: hora_(v[1]), escuela: String(v[2]), sala: String(v[3]), equipo: String(v[4]), url: url || (id ? 'https://drive.google.com/file/d/' + id + '/view' : ''), thumb: thumb });
  }
  return out;
}

/* ---------- Aplicaciones instaladas por sala ---------- */
function hojaApps_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(HOJAS.apps);
  if (!sh) {
    sh = ss.insertSheet(HOJAS.apps);
    sh.getRange(1, 1, 1, APPS_COLS.length).setValues([APPS_COLS]).setFontWeight('bold').setBackground('#1d3fa8').setFontColor('#ffffff');
    sh.setFrozenRows(1); sh.getRange('H:H').setNumberFormat('dd/mm/yyyy'); sh.setColumnWidths(1, APPS_COLS.length, 130); sh.setColumnWidth(7, 260);
  }
  return sh;
}
function aplicaciones_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(HOJAS.apps);
  if (!sh) return [];
  return filas_(sh, APPS_COLS.length, 2).map(x => ({
    fila: x.fila, escuela: String(x.v[0]), sala: String(x.v[1]), nombre: String(x.v[2]), version: String(x.v[3] || ''),
    categoria: String(x.v[4] || 'Otra'), equipos: String(x.v[5] || ''), obs: String(x.v[6] || ''), fecha: fecha_(x.v[7])
  }));
}
function guardarAplicacion(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hojaApps_();
    const nombre = String(d.nombre || '').trim();
    if (!nombre) throw new Error('Falta el nombre de la aplicación');
    const lista = filas_(sh, APPS_COLS.length, 2);
    let fila = null;
    if (d.fila) { const x = lista.find(r => r.fila === Number(d.fila)); if (x && String(x.v[0]) === d.escuela && String(x.v[1]) === d.sala) fila = x.fila; }
    if (!fila) { const x = lista.find(r => String(r.v[0]) === d.escuela && String(r.v[1]) === d.sala && String(r.v[2]).toLowerCase() === nombre.toLowerCase()); if (x) fila = x.fila; }
    if (!fila) fila = filaLibre_(sh, 2);
    sh.getRange(fila, 1, 1, APPS_COLS.length).setValues([[d.escuela, d.sala, nombre, d.version || '', d.categoria || 'Otra', d.equipos || '', d.obs || '', aFecha_(d.fecha)]]);
    return obtenerDatos();
  } finally { lock.releaseLock(); }
}
function borrarAplicacion(fila) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hojaApps_();
    fila = Number(fila);
    if (fila >= 2 && fila <= sh.getLastRow()) sh.deleteRow(fila);
    return obtenerDatos();
  } finally { lock.releaseLock(); }
}

/* ---------- Horarios: qué grupo ocupa cada sala y cuándo ----------
 * Hoja "Horarios": una fila por clase (escuela, sala, día, hora de inicio y de fin, grupo, docente...).
 * Se crea sola la primera vez. Las horas se guardan como texto HH:mm.
 */
function hojaHorarios_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(HOJAS.hor);
  if (!sh) {
    sh = ss.insertSheet(HOJAS.hor);
    sh.getRange(1, 1, 1, HOR_COLS.length).setValues([HOR_COLS]).setFontWeight('bold').setBackground('#1d3fa8').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange('C:E').setNumberFormat('@');
    sh.setColumnWidths(1, HOR_COLS.length, 120);
    sh.setColumnWidth(9, 240);
  }
  return sh;
}
function diaNorm_(v) {
  const t = String(v || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 2);
  const i = ['lu', 'ma', 'mi', 'ju', 'vi', 'sa', 'do'].indexOf(t);
  return i < 0 ? '' : DIAS_SEM[i];
}
function horaNorm_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'HH:mm');
  if (typeof v === 'number' && v < 1) { const m = Math.round(v * 1440); return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  const m = String(v || '').match(/(\d{1,2})(?:\s*[:.hH]\s*(\d{2}))?/);
  if (!m || Number(m[1]) > 24) return '';
  return ('0' + Number(m[1])).slice(-2) + ':' + (m[2] || '00');
}
function filaHorario_(d) {
  const dia = diaNorm_(d.dia), ini = horaNorm_(d.inicio), fin = horaNorm_(d.fin);
  if (!d.escuela || !d.sala) throw new Error('Falta la escuela o la sala');
  if (!dia) throw new Error('Día no reconocido: ' + d.dia);
  if (!ini || !fin || fin <= ini) throw new Error('Revisá las horas de inicio y fin (' + d.inicio + ' a ' + d.fin + ')');
  return [d.escuela, d.sala, dia, ini, fin, String(d.grupo || '').trim(), String(d.docente || '').trim(), String(d.materia || '').trim(), String(d.obs || '').trim()];
}
function horarios_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(HOJAS.hor);
  if (!sh) return [];
  return filas_(sh, HOR_COLS.length, 1).map(x => ({
    fila: x.fila, escuela: String(x.v[0]), sala: String(x.v[1]), dia: diaNorm_(x.v[2]) || String(x.v[2]),
    inicio: horaNorm_(x.v[3]), fin: horaNorm_(x.v[4]), grupo: String(x.v[5] || ''), docente: String(x.v[6] || ''),
    materia: String(x.v[7] || ''), obs: String(x.v[8] || '')
  }));
}
/** Agrega una clase, o la cambia si viene con fila. */
function guardarHorario(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hojaHorarios_(), fila = filaHorario_(d);
    let f = Number(d.fila) || 0;
    if (!(f >= 2 && f <= sh.getLastRow())) f = filaLibre_(sh, 1);
    sh.getRange(f, 1, 1, HOR_COLS.length).setValues([fila]);
    return obtenerDatos();
  } finally { lock.releaseLock(); }
}
function borrarHorario(fila) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hojaHorarios_();
    fila = Number(fila);
    if (fila >= 2 && fila <= sh.getLastRow()) sh.deleteRow(fila);
    return obtenerDatos();
  } finally { lock.releaseLock(); }
}
/**
 * Importa muchas clases de una vez (las lee la app desde un Excel o CSV).
 * d = { escuela, reemplazar: ['Sala 1', ...], filas: [{sala, dia, inicio, fin, grupo, docente, materia, obs}] }
 * Las salas de "reemplazar" pierden su horario anterior antes de cargar el nuevo.
 */
function importarHorarios(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const sh = hojaHorarios_();
    const nuevas = (Array.isArray(d.filas) ? d.filas : []).map(r => filaHorario_(Object.assign({}, r, { escuela: d.escuela })));
    const quitar = {}; (Array.isArray(d.reemplazar) ? d.reemplazar : []).forEach(s => quitar[s] = true);
    let quedan = [];
    if (sh.getLastRow() >= 2) {
      quedan = sh.getRange(2, 1, sh.getLastRow() - 1, HOR_COLS.length).getValues()
        .filter(v => v[1] !== '' && !(String(v[0]) === d.escuela && quitar[String(v[1])]))
        .map(v => v.map((c, i) => i === 3 || i === 4 ? horaNorm_(c) : c));
      sh.getRange(2, 1, sh.getLastRow() - 1, HOR_COLS.length).clearContent();
    }
    const todo = quedan.concat(nuevas);
    if (todo.length) sh.getRange(2, 1, todo.length, HOR_COLS.length).setNumberFormat('@').setValues(todo);
    const datos = obtenerDatos();
    datos.importadas = nuevas.length;
    return datos;
  } finally { lock.releaseLock(); }
}

/** Filas de la hoja Equipos con algún problema u observación (el resto es "todo bien" y no hace falta mandarlo). */
function equiposConFallas_() {
  const sh = hojaEquipos_(false);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, EQ_COLS.length).getValues()
    .filter(v => v[2] !== '' && (String(v[5]) !== 'OK' || String(v[14] || '') !== ''))
    .map(v => ({
      fecha: fecha_(v[0]), hora: hora_(v[1]), escuela: String(v[2]), sala: String(v[3]), n: Number(v[4]) || 0,
      estado: String(v[5]), enciende: String(v[6] || 'Sí'), monitor: String(v[7] || 'Bien'), teclado: String(v[8] || 'Bien'),
      teclas: Number(v[9]) || 0, raton: String(v[10] || 'Bien'), internet: String(v[11] || 'Sí'),
      poder: String(v[12] || 'Bien'), video: String(v[13] || 'Bien'), obs: String(v[14] || '')
    }));
}

function obtenerDatos() {
  const salas = filas_(hoja_(HOJAS.salas), 6, 1).map(x => ({
    escuela: String(x.v[0]), sala: String(x.v[1]), equipos: Number(x.v[2]) || 0,
    numeracion: String(x.v[3] || ''), referente: String(x.v[4] || '')
  }));
  const rel = filas_(hoja_(HOJAS.rel), 21, 3).map(x => {
    const v = x.v;
    return {
      fila: x.fila, fecha: fecha_(v[0]), hora: hora_(v[1]), escuela: String(v[2]), sala: String(v[3]),
      responsable: String(v[4] || ''), total: Number(v[5]) || 0, funcionan: Number(v[6]) || 0,
      problemas: String(v[7] || ''), teclados: Number(v[8]) || 0, ratones: Number(v[9]) || 0,
      faltanTeclas: String(v[10] || ''), teclas: Number(v[11]) || 0, internet: String(v[12] || ''),
      poder: String(v[13] || ''), video: String(v[14] || ''), limpieza: String(v[15] || ''),
      orden: String(v[16] || ''), rayado: String(v[17] || ''), obs: String(v[18] || '')
    };
  });
  const mant = filas_(hoja_(HOJAS.mant), 11, 0).map(x => {
    const v = x.v;
    return {
      fila: x.fila, fecha: fecha_(v[0]), escuela: String(v[1]), sala: String(v[2]), tipo: String(v[3]),
      elemento: String(v[4] || ''), equipo: String(v[5] || ''), descripcion: String(v[6] || ''),
      cantidad: Number(v[7]) || 0, costo: Number(v[8]) || 0, por: String(v[9] || ''), obs: String(v[10] || '')
    };
  });
  const pend = filas_(hoja_(HOJAS.pend), 9, 4).map(x => {
    const v = x.v;
    return {
      fila: x.fila, fecha: fecha_(v[0]), escuela: String(v[1]), sala: String(v[2]), equipo: String(v[3] || ''),
      tarea: String(v[4]), prioridad: String(v[5] || ''), estado: String(v[6] || ''),
      responsable: String(v[7] || ''), resuelto: fecha_(v[8])
    };
  });
  const carpeta = PropertiesService.getScriptProperties().getProperty('CARPETA_FOTOS');
  return { salas: salas, rel: rel, mant: mant, pend: pend, eq: equiposConFallas_(), apps: aplicaciones_(), hor: horarios_(), version: VERSION,
    fotosCarpeta: carpeta ? 'https://drive.google.com/drive/folders/' + carpeta : '', url: SpreadsheetApp.getActive().getUrl(), appUrl: ScriptApp.getService().getUrl() };
}

function guardarRelevamiento(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hoja_(HOJAS.rel);
    const f = filaLibre_(sh, 3);
    asegurarFormulas_(sh, f, 20, 2);
    sh.getRange(f, 1, 1, 19).setValues([[
      aFecha_(d.fecha), d.hora || '', d.escuela, d.sala, d.responsable || '',
      Number(d.total) || 0, Number(d.funcionan) || 0, d.problemas || '',
      Number(d.teclados) || 0, Number(d.ratones) || 0, d.faltanTeclas || 'No', Number(d.teclas) || 0,
      d.internet, d.poder, d.video, d.limpieza, d.orden, d.rayado || 'No', d.obs || ''
    ]]);
    // Detalle por equipo (una fila por equipo)
    const eqs = Array.isArray(d.equipos) ? d.equipos : [];
    if (eqs.length) {
      const he = hojaEquipos_(true);
      he.getRange(he.getLastRow() + 1, 1, eqs.length, EQ_COLS.length).setValues(eqs.map(e => [
        aFecha_(d.fecha), d.hora || '', d.escuela, d.sala, Number(e.n) || 0, e.estado || 'OK',
        e.enciende || 'Sí', e.monitor || 'Bien', e.teclado || 'Bien', Number(e.teclas) || 0, e.raton || 'Bien',
        e.internet || 'Sí', e.poder || 'Bien', e.video || 'Bien', e.obs || '', d.responsable || ''
      ]));
    }
    // Tareas pendientes creadas desde el relevamiento
    (d.pendientes || []).forEach(p => guardarPendiente_(p));
    const aviso = guardarFotos_(d);
    const datos = obtenerDatos();
    if (aviso) datos.avisoFotos = aviso;
    return datos;
  } finally { lock.releaseLock(); }
}

function guardarMantenimiento(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hoja_(HOJAS.mant);
    const f = filaLibre_(sh, 0);
    sh.getRange(f, 1, 1, 11).setValues([[
      aFecha_(d.fecha), d.escuela, d.sala, d.tipo, d.elemento || '', d.equipo || '', d.descripcion || '',
      Number(d.cantidad) || 1, Number(d.costo) || 0, d.por || '', d.obs || ''
    ]]);
    if (d.cerrarFila) marcarResuelto_(Number(d.cerrarFila), d.fecha);
    return obtenerDatos();
  } finally { lock.releaseLock(); }
}

function guardarPendiente_(d) {
  const sh = hoja_(HOJAS.pend);
  const f = filaLibre_(sh, 4);
  asegurarFormulas_(sh, f, 10, 1);
  sh.getRange(f, 1, 1, 9).setValues([[
    aFecha_(d.fecha), d.escuela, d.sala, d.equipo || '', d.tarea, d.prioridad || 'Media',
    d.estado || 'Pendiente', d.responsable || '', ''
  ]]);
}

function guardarPendiente(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { guardarPendiente_(d); return obtenerDatos(); } finally { lock.releaseLock(); }
}

function marcarResuelto_(fila, fecha) {
  const sh = hoja_(HOJAS.pend);
  sh.getRange(fila, 7).setValue('Resuelto');
  sh.getRange(fila, 9).setValue(aFecha_(fecha));
}

function cambiarEstadoPendiente(fila, estado, fecha) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hoja_(HOJAS.pend);
    if (estado === 'Resuelto') marcarResuelto_(fila, fecha);
    else { sh.getRange(fila, 7).setValue(estado); sh.getRange(fila, 9).setValue(''); }
    return obtenerDatos();
  } finally { lock.releaseLock(); }
}

function guardarSala(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = hoja_(HOJAS.salas);
    const existentes = filas_(sh, 6, 1);
    const ya = existentes.find(x => String(x.v[0]) === d.escuela && String(x.v[1]) === d.sala);
    const f = ya ? ya.fila : filaLibre_(sh, 1);
    sh.getRange(f, 1, 1, 5).setValues([[d.escuela, d.sala, Number(d.equipos) || 0, d.numeracion || '', d.referente || '']]);
    return obtenerDatos();
  } finally { lock.releaseLock(); }
}
