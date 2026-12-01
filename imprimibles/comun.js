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
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'
  };
  const icon = (n) => P(ICON[n] || '');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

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
      <rect x="3" y="3" width="94" height="94" rx="16" fill="#012624"/>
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
    ['numeracion', 'Numeración', 'hash'],
    ['reglamento', 'Reglamento', 'book']
  ];
  function barra(actual) {
    return `<header class="bar"><div class="in">
      <a class="brand" href="index.html"><span class="mk">${icon('printer')}</span><span><small>Relevamiento de salas</small>Imprimibles de la sala</span></a>
      <nav class="tabs" aria-label="Imprimibles">${PAGINAS.map(([id, t, i]) => `<a href="${id}.html"${id === actual ? ' aria-current="page"' : ''}>${icon(i)}${t}</a>`).join('')}</nav>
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

  async function salasDePlanilla() {
    let api = '', clave = '';
    try { api = JSON.parse(localStorage.getItem('relev.api') || '""'); clave = JSON.parse(localStorage.getItem('relev.clave') || '""'); } catch (e) {}
    if (!api) return;
    const box = $('#desde-planilla');
    box.innerHTML = `<p class="hint" style="margin:0 0 10px">${icon('sheet')} Leyendo salas de tu planilla…</p>`;
    try {
      const r = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'obtenerDatos', args: [], clave }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      const salas = (j.data && j.data.salas) || [];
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
    if (q.toString()) guardar();
    salasDePlanilla();
  }

  window.IMP = { S, icon, esc, $, $$, guardar, aviso, docentes, logoHTML, cabecera, pintarComun, init, iniciales, onCambio: null };
})();
