/* Imprimibles de la sala: datos comunes (centro, sala, docentes, logo), íconos y barra.
   Los datos quedan en este navegador (localStorage "relev.imp"). Se pueden precargar con
   ?escuela=&sala=&docentes=&equipos= y, si la app está conectada a la planilla en este mismo sitio,
   se ofrecen las salas de la planilla. */
(function () {
  'use strict';
  const P = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    mouse: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    upload: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    door: '<path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M14 12h.01"/>',
    nofood: '<circle cx="12" cy="12" r="9.5"/><path d="M5.3 5.3l13.4 13.4"/><path d="M9 7v4M7.8 7v2.6a1.2 1.2 0 0 0 2.4 0V7M9 11v6M15.2 7c-1 0-1.7 1.2-1.7 3s.7 2.4 1.7 2.4V17"/>',
    droplet: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    sparkles: '<path d="M12 3l1.8 4.6L18 9.5l-4.2 1.9L12 16l-1.8-4.6L6 9.5l4.2-1.9z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    power: '<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 10h18M8 2v4M16 2v4"/>',
    school: '<path d="M2 10 12 4l10 6-10 6z"/><path d="M6 12.5V17c3 2.5 9 2.5 12 0v-4.5"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    grip: '<g fill="currentColor" stroke="none"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></g>',
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.9 1.4-1.9-.3-1 .4-2.1 1.5-2.1H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    minus: '<path d="M5 12h14"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4"/>',
    box: '<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
    pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
    tasks: '<path d="m3 6 1.5 1.5L7.5 4.5M3 13l1.5 1.5L7.5 11.5M3 20h4"/><path d="M11 6h10M11 13h10M11 20h10"/>',
    sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>'
  };
  const icon = (n) => P(ICON[n] || '');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

  // Modo claro / oscuro de la pantalla: auto (sistema), claro u oscuro
  const TK = 'relev.imp.tema', TEMAS = ['auto', 'light', 'dark'];
  let tema = 'auto';
  try { tema = localStorage.getItem(TK) || 'auto'; } catch (e) {}
  const aplicarTema = () => { if (tema === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', tema); };
  aplicarTema();
  const temaInfo = () => ({ auto: ['auto', 'Modo automático (según el sistema)'], light: ['sun', 'Modo claro'], dark: ['moon', 'Modo oscuro'] })[tema];

  const K = 'relev.imp';
  const base = { escuela: '', sala: '', docentes: '', anio: String(new Date().getFullYear()), turno: '', equipos: 20, logo: '' };
  let S;
  try { S = Object.assign({}, base, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) { S = Object.assign({}, base); }
  // Precarga por la URL (pisa lo guardado)
  const q = new URLSearchParams(location.search);
  if (q.get('escuela') != null) S.escuela = q.get('escuela');
  if (q.get('sala') != null) S.sala = q.get('sala');
  if (q.get('docentes') != null) S.docentes = q.get('docentes').split(/\s*[,;]\s*/).filter(Boolean).join('\n');
  if (q.get('equipos') && +q.get('equipos') > 0) S.equipos = Math.min(200, +q.get('equipos'));

  let tGuardar;
  function guardar() {
    clearTimeout(tGuardar);
    tGuardar = setTimeout(() => {
      try { localStorage.setItem(K, JSON.stringify(S)); }
      catch (e) { aviso('No pude guardar en este navegador (¿el logo es muy grande?).'); }
    }, 250);
  }
  function aviso(t) {
    let el = $('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600);
  }

  const docentes = () => String(S.docentes || '').split('\n').map((x) => x.trim()).filter(Boolean);
  function iniciales(n) {
    const pal = String(n || '').split(/\s+/).filter((w) => /^[A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(w) && !/^(de|del|la|las|el|los|y|n\.?º?|nro\.?|n°)$/i.test(w));
    const num = (String(n || '').match(/\d+/) || [''])[0];
    const ini = pal.slice(0, num ? 1 : 2).map((w) => w[0].toUpperCase()).join('');
    return (ini + num).slice(0, 4) || 'CE';
  }
  // Logo: el cargado o un monograma con las iniciales del centro
  function logoHTML() {
    if (S.logo) return `<img src="${S.logo}" alt="Logo del centro educativo">`;
    const t = iniciales(S.escuela);
    const fs = t.length > 3 ? 30 : t.length > 2 ? 36 : 44;
    return `<svg viewBox="0 0 100 100" width="100%" height="100%" role="img" aria-label="Logo del centro educativo">
      <rect x="3" y="3" width="94" height="94" rx="16" fill="#012624" stroke="#00827c" stroke-width="2"/>
      <rect x="3" y="78" width="94" height="19" rx="0" fill="#003734"/><rect x="3" y="78" width="94" height="3" fill="#00827c"/>
      <text x="50" y="${58 + (44 - fs) / 4}" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="500" font-size="${fs}" letter-spacing="-1.5" fill="#edfffe">${esc(t)}</text>
    </svg>`;
  }
  function cabecera(chipK, chipV) {
    return `<div class="hd">
      <div class="logo" data-c="logo">${logoHTML()}</div>
      <div><div class="k">Centro educativo</div><div class="esc" data-c="escuela">${esc(S.escuela || 'Nombre del centro educativo')}</div>
        <div class="meta" data-c="docentes-linea">${docLinea()}</div></div>
      <div class="chip"><div class="k">${esc(chipK || 'Sala')}</div><b data-c="${chipV ? '' : 'sala'}">${esc(chipV || S.sala || 'Sala de informática')}</b></div>
    </div><div class="rule"></div>`;
  }
  function docLinea() {
    const d = docentes();
    return d.length ? `${d.length > 1 ? 'Docentes' : 'Docente'}: ${esc(d.join(' · '))}` : 'Docentes: —';
  }
  function pintarComun() {
    $$('[data-c=logo]').forEach((el) => { el.innerHTML = logoHTML(); });
    $$('[data-c=escuela]').forEach((el) => { el.textContent = S.escuela || 'Nombre del centro educativo'; });
    $$('[data-c=sala]').forEach((el) => { el.textContent = S.sala || 'Sala de informática'; });
    $$('[data-c=anio]').forEach((el) => { el.textContent = S.anio || ''; });
    $$('[data-c=docentes-linea]').forEach((el) => { el.innerHTML = docLinea(); });
    $$('[data-c=pie]').forEach((el) => { el.textContent = [S.escuela, S.sala].filter(Boolean).join(' · ') || 'Sala de informática'; });
    const lg = $('#lgprev'); if (lg) lg.innerHTML = logoHTML();
  }

  const PAGINAS = [
    ['horarios', 'Horarios', 'clock'],
    ['qr', 'QR de horarios', 'qr'],
    ['numeracion', 'Numeración', 'hash'],
    ['reglamento', 'Reglamento', 'book'],
    ['bitacora', 'Bitácora', 'pen'],
    ['deberes', 'Deberes 433', 'tasks'],
    ['insumos', 'Insumos', 'box']
  ];
  function barra(actual) {
    return `<header class="bar"><div class="in">
      <a class="brand" href="../index.html"><span class="mk">${icon('printer')}</span><span><small>← Volver a la portada</small>Imprimibles de la sala</span></a>
      <nav class="tabs" aria-label="Imprimibles">${PAGINAS.map(([id, t, i]) => `<a href="${id}.html"${id === actual ? ' aria-current="page"' : ''}>${icon(i)}${t}</a>`).join('')}</nav>
      <button class="btn ver-panel" type="button" id="ver-panel" aria-controls="panel"></button>
      <button class="tema" type="button" id="tema" title="${temaInfo()[1]}" aria-label="${temaInfo()[1]}">${icon(temaInfo()[0])}</button>
      <button class="btn pri" type="button" id="imprimir">${icon('printer')}Imprimir</button>
    </div></header>`;
  }

  function panelComun() {
    return `<section class="grp" aria-labelledby="g-c"><h2 id="g-c">${icon('school')}Centro y sala</h2>
      <div id="desde-planilla"></div>
      <label class="fld">Centro educativo<input id="c-escuela" value="${esc(S.escuela)}" placeholder="Ej.: Escuela N.º 12 «Artigas»" autocomplete="organization"></label>
      <div class="row2">
        <label class="fld">Sala<input id="c-sala" value="${esc(S.sala)}" placeholder="Ej.: Sala 1"></label>
        <label class="fld">Año lectivo<input id="c-anio" value="${esc(S.anio)}" inputmode="numeric"></label>
      </div>
      <label class="fld">Docentes (uno por línea)<textarea id="c-docentes" placeholder="Prof. Ana García&#10;Prof. Luis Silva">${esc(S.docentes)}</textarea></label>
      <div class="fld" style="margin-bottom:4px">Logo del centro</div>
      <div class="logo-ed"><div class="lg" id="lgprev">${logoHTML()}</div>
        <div class="acts"><label class="btn lin mini" for="c-logo">${icon('upload')}Cargar logo</label>
        <input type="file" id="c-logo" accept="image/*" hidden>
        <button class="btn lin mini" type="button" id="c-logo-x"${S.logo ? '' : ' hidden'}>${icon('trash')}Quitar</button></div></div>
      <p class="hint">PNG con fondo transparente queda mejor. Si no cargás uno, se usa un monograma con las iniciales del centro.</p>
    </section>`;
  }

  function leerLogo(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const m = 600, k = Math.min(1, m / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        S.logo = c.toDataURL('image/png');
        if (S.logo.length > 1500000) S.logo = c.toDataURL('image/jpeg', 0.85);
        guardar(); pintarComun(); $('#c-logo-x').hidden = false; aviso('Logo cargado.');
        if (IMP.onCambio) IMP.onCambio('logo');
      };
      img.onerror = () => aviso('No pude leer esa imagen.');
      img.src = r.result;
    };
    r.readAsDataURL(file);
  }

  // Datos de la planilla conectada en este navegador (null si no hay ninguna). Se piden una sola vez por página.
  let pedido;
  function planilla() {
    if (pedido) return pedido;
    let api = '', clave = '';
    try { api = JSON.parse(localStorage.getItem('relev.api') || '""'); clave = JSON.parse(localStorage.getItem('relev.clave') || '""'); } catch (e) {}
    pedido = !api ? Promise.resolve(null) : fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'obtenerDatos', args: [], clave }) })
      .then((r) => r.json()).then((j) => { if (!j.ok) throw new Error(j.error); return j.data || {}; });
    return pedido;
  }
  async function salasDePlanilla() {
    if (!localStorage.getItem('relev.api') || localStorage.getItem('relev.api') === '""') return;
    const box = $('#desde-planilla');
    box.innerHTML = `<p class="hint" style="margin:0 0 10px">${icon('sheet')} Leyendo salas de tu planilla…</p>`;
    try {
      const salas = ((await planilla()) || {}).salas || [];
      if (!salas.length) { box.innerHTML = ''; return; }
      box.innerHTML = `<label class="fld">${'Cargar desde mi planilla'}<select id="c-planilla"><option value="">Elegí una sala…</option>${salas.map((s, i) => `<option value="${i}">${esc(s.sala)} · ${esc(s.escuela)}</option>`).join('')}</select></label>`;
      $('#c-planilla').addEventListener('change', (e) => {
        const s = salas[e.target.value]; if (!s) return;
        S.escuela = s.escuela; S.sala = s.sala; if (s.equipos) S.equipos = s.equipos;
        if (s.referente && !docentes().includes(s.referente)) S.docentes = [s.referente].concat(docentes()).join('\n');
        $('#c-escuela').value = S.escuela; $('#c-sala').value = S.sala; $('#c-docentes').value = S.docentes;
        guardar(); pintarComun(); if (IMP.onCambio) IMP.onCambio('planilla');
        aviso('Datos de la sala cargados.');
      });
    } catch (e) { box.innerHTML = `<p class="hint" style="margin:0 0 10px">No pude leer tu planilla. Podés completar los datos a mano.</p>`; }
  }

  function init(opt) {
    document.body.insertAdjacentHTML('afterbegin', barra(opt.pagina));
    $('#panel').insertAdjacentHTML('afterbegin', `<p class="eyebrow">${esc(opt.eyebrow || 'Para imprimir')}</p><h1>${esc(opt.titulo)}</h1><p class="d">${opt.desc || ''}</p>` + panelComun());
    const enl = (id, k) => $(id).addEventListener('input', (e) => { S[k] = e.target.value; guardar(); pintarComun(); if (IMP.onCambio) IMP.onCambio(k); });
    enl('#c-escuela', 'escuela'); enl('#c-sala', 'sala'); enl('#c-anio', 'anio'); enl('#c-docentes', 'docentes');
    $('#c-logo').addEventListener('change', (e) => { leerLogo(e.target.files[0]); e.target.value = ''; });
    $('#c-logo-x').addEventListener('click', () => { S.logo = ''; guardar(); pintarComun(); $('#c-logo-x').hidden = true; if (IMP.onCambio) IMP.onCambio('logo'); });
    $('#imprimir').addEventListener('click', () => window.print());
    $('#tema').addEventListener('click', (e) => {
      tema = TEMAS[(TEMAS.indexOf(tema) + 1) % 3]; aplicarTema();
      try { localStorage.setItem(TK, tema); } catch (er) {}
      const b = e.currentTarget, [ic, t] = temaInfo(); b.innerHTML = icon(ic); b.title = t; b.setAttribute('aria-label', t); aviso(t + '.');
    });
    zoomBarra();
    botonPanel();
    // El panel fijo empieza donde termina la barra, que puede ocupar una o dos filas
    const alto = () => document.documentElement.style.setProperty('--bh', $('.bar').offsetHeight + 'px');
    alto(); addEventListener('resize', alto); if (document.fonts) document.fonts.ready.then(alto);
    if (q.toString()) guardar();
    salasDePlanilla();
  }

  // Zoom de la vista previa (la impresión siempre sale al 100 %)
  let Z = null, ajustarZoom = () => {};
  // Ocultar el panel deja solo la hoja; el navegador recuerda la elección
  function botonPanel() {
    const PK = 'relev.imp.panel', b = $('#ver-panel');
    let oculto = false;
    try { oculto = localStorage.getItem(PK) === 'oculto'; } catch (e) {}
    const poner = () => {
      document.body.classList.toggle('sin-panel', oculto);
      b.innerHTML = icon('panel') + (oculto ? 'Mostrar panel' : 'Ocultar panel');
      b.setAttribute('aria-expanded', !oculto);
      ajustarZoom();
    };
    b.addEventListener('click', () => { oculto = !oculto; try { localStorage.setItem(PK, oculto ? 'oculto' : 'visible'); } catch (e) {} poner(); });
    poner();
  }
  function zoomBarra() {
    const pv = $('#hojas'); if (!pv) return;
    const el = document.createElement('div'); el.className = 'zoom'; el.setAttribute('role', 'toolbar'); el.setAttribute('aria-label', 'Zoom de la vista previa');
    el.innerHTML = `<button type="button" data-z="-" aria-label="Alejar">${icon('minus')}</button><output aria-live="polite"></output><button type="button" data-z="+" aria-label="Acercar">${icon('plus')}</button><button type="button" data-z="fit" title="Ajustar al ancho">AJUSTAR</button>`;
    document.body.appendChild(el);
    const ajustar = () => { const w = pv.clientWidth - 32; return Math.max(.3, Math.min(1.5, w / (210 * 96 / 25.4))); };
    const poner = (z) => { Z = Math.round(z * 100) / 100; pv.style.setProperty('--z', Z); el.querySelector('output').textContent = Math.round(Z * 100) + ' %'; };
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.z; poner(k === 'fit' ? ajustar() : Math.max(.3, Math.min(2, (Z || 1) + (k === '+' ? .1 : -.1)))); });
    ajustarZoom = () => poner(Math.min(1, ajustar()));
    ajustarZoom();
  }

  // Arrastrar y soltar con el mouse o con el dedo (Pointer Events).
  // opt: { cont, asa (selector del agarre), item (selector de destino), etiqueta(el), soltar(origen, destino) }
  function arrastrar(opt) {
    opt.cont.addEventListener('pointerdown', (e) => {
      const asa = e.target.closest(opt.asa); if (!asa || e.button > 0) return;
      const origen = asa.closest(opt.item); if (!origen) return;
      e.preventDefault();
      const g = document.createElement('div'); g.className = 'fantasma'; g.textContent = opt.etiqueta ? opt.etiqueta(origen) : 'Mover';
      document.body.appendChild(g); document.body.classList.add('arrastrando');
      let dest = null, raf = 0, vy = 0;
      const mover = (x, y) => {
        g.style.left = x + 'px'; g.style.top = y + 'px';
        const el = document.elementFromPoint(x, y), d = el && el.closest(opt.item);
        const ok = d && d !== origen && opt.cont.contains(d) ? d : null;
        if (ok !== dest) { if (dest) dest.classList.remove('destino'); dest = ok; if (dest) dest.classList.add('destino'); }
        vy = y < 60 ? -12 : y > innerHeight - 60 ? 12 : 0;
        if (vy && !raf) { const paso = () => { if (!vy) { raf = 0; return; } const sc = origen.closest('.panel') && getComputedStyle(origen.closest('.panel')).overflowY === 'auto' ? origen.closest('.panel') : null; (sc || window).scrollBy(0, vy); raf = requestAnimationFrame(paso); }; raf = requestAnimationFrame(paso); }
      };
      mover(e.clientX, e.clientY);
      const mv = (ev) => mover(ev.clientX, ev.clientY);
      const fin = (ev) => {
        removeEventListener('pointermove', mv); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
        vy = 0; g.remove(); document.body.classList.remove('arrastrando');
        if (dest) dest.classList.remove('destino');
        if (ev.type === 'pointerup' && dest) opt.soltar(origen, dest);
      };
      addEventListener('pointermove', mv); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
    });
  }

  // Registro que se va llenando con el tiempo (bitácora, deberes). Va en su propia clave y relee antes de
  // escribir, para que dos pestañas abiertas no se pisen lo anotado.
  function registro(clave) {
    const leer = () => { try { return JSON.parse(localStorage.getItem(clave) || '{}'); } catch (e) { return {}; } };
    return {
      todo: leer,
      ver: (k) => leer()[k],
      poner(k, v) {
        const d = leer();
        if (v === '' || v == null || v === false) delete d[k]; else d[k] = v;
        try { localStorage.setItem(clave, JSON.stringify(d)); } catch (e) { aviso('No pude guardar en este navegador.'); }
      },
      alCambiar(fn) { addEventListener('storage', (e) => { if (e.key === clave) fn(); }); }
    };
  }
  // Fechas locales (al mediodía, para que el cambio de hora no corra el día)
  const fecha = {
    iso: (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
    de: (t) => new Date(t + 'T12:00:00'),
    mas: (t, n) => { const d = fecha.de(t); d.setDate(d.getDate() + n); return fecha.iso(d); },
    lunes: (t) => fecha.mas(t, -((fecha.de(t).getDay() + 6) % 7)),
    dm: (t) => `${+t.slice(8)}/${+t.slice(5, 7)}`,
    hoy: () => fecha.iso(new Date())
  };
  const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  // Selector de semana del panel: avisa con el lunes elegido
  function selectorSemana(el, lunes, alElegir) {
    el.innerHTML = `<label class="fld">Semana (elegí cualquier día)<input type="date" value="${lunes}"></label>
      <div class="per"><button class="btn lin mini" type="button" data-n="-7">${icon('back')}Anterior</button><button class="btn lin mini" type="button" data-n="0">Esta semana</button><button class="btn lin mini" type="button" data-n="7">Siguiente</button></div>`;
    const inp = $('input', el);
    const ir = (t) => { lunes = fecha.lunes(t); inp.value = lunes; alElegir(lunes); };
    inp.addEventListener('change', () => { if (inp.value) ir(inp.value); });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b) ir(+b.dataset.n ? fecha.mas(lunes, +b.dataset.n) : fecha.hoy()); });
  }

  // Descarga en CSV para Excel en español: separador ; y BOM para las tildes
  function csv(nombre, filas) {
    // El apóstrofo evita que Excel tome como fórmula un texto que empieza con - o =
    const celda = (x) => { const t = typeof x === 'number' ? String(x).replace('.', ',') : String(x).replace(/^(?=[=+\-@])/, "'"); return /[;"\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + filas.map((r) => r.map(celda).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  window.IMP = { planilla, csv, registro, fecha, DIAS, selectorSemana, S, icon, esc, $, $$, guardar, aviso, docentes, logoHTML, cabecera, pintarComun, init, iniciales, arrastrar, onCambio: null };
})();
