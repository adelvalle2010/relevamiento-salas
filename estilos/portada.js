// Movimiento y piezas comunes de la portada: títulos que suben, apariciones, cifras que cuentan y gráficas de ejemplo.
(function(){
  // Selector de estilo de la portada (1 Nocturno, 2 Recreo, 3 Consola). El elegido se recuerda en este navegador.
  var sel=document.querySelector('[data-estilos]');
  // Estilos reemplazados: Taller y Lino pasaron a Nocturno, Plano a Recreo, Señal a Consola. Se pasa la elección guardada al nuevo.
  try{var g=localStorage.getItem('relev.portada');if(g==='taller'||g==='lino')localStorage.setItem('relev.portada','nocturno');if(g==='plano')localStorage.setItem('relev.portada','recreo');if(g==='senal')localStorage.setItem('relev.portada','consola')}catch(e){}
  if(sel){
    var raiz=sel.dataset.estilos==='raiz'?'':'../',act=sel.dataset.actual;
    var E=[['nocturno','1','Nocturno',raiz+'index.html?estilo=nocturno'],['recreo','2','Recreo',raiz+'estilos/recreo.html'],['consola','3','Consola',raiz+'estilos/consola.html']];
    sel.className='estilos';sel.setAttribute('role','group');sel.setAttribute('aria-label','Estilo de la página');
    sel.innerHTML=E.map(function(e){var on=e[0]===act;return '<a href="'+e[3]+'" data-e="'+e[0]+'"'+(on?' aria-current="page"':'')+' title="Estilo '+e[1]+': '+e[2]+'">'+(on?'✓ ':'')+e[1]+'<span class="t"> '+e[2]+'</span></a>'}).join('');
    sel.addEventListener('click',function(ev){var a=ev.target.closest('a');if(a)try{localStorage.setItem('relev.portada',a.dataset.e)}catch(e){}});
    var st=document.createElement('style');
    st.textContent='.estilos{display:flex;gap:2px;border:1px solid currentColor;border-radius:999px;padding:2px;font-size:12px;line-height:1;text-transform:none}'+
      '.estilos a{padding:6px 10px;border-radius:999px;text-decoration:none;opacity:.62;white-space:nowrap;background:none!important;transition:opacity .2s}'+
      '.estilos a:hover{opacity:1}.estilos a[aria-current]{opacity:1;box-shadow:inset 0 0 0 1px currentColor;font-weight:600}'+
      '@media (max-width:860px){.estilos .t{display:none}}';
    document.head.appendChild(st);
  }

  // Menú ampliado: botón «Menú» en la barra que abre un panel con las secciones de esta página,
  // cada pestaña de la app y los recursos. Los colores salen de --m-* de cada página.
  var barra=document.querySelector('nav.barra');
  if(barra){
    var R=sel&&sel.dataset.estilos==='raiz'?'':'../';
    var esc=function(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    var secs=[].slice.call(document.querySelectorAll('main section[id]')).map(function(s){var h=s.dataset.menu||(s.querySelector('h2')||{}).textContent;return h?[s.id,h.replace(/\s*\/\s*/g,' ').trim()]:null}).filter(Boolean);
    var APP=[['relevar','Relevar','Estado de cada equipo y de la sala'],['mantenimiento','Mantenimiento','Reposiciones, reparaciones y mejoras'],['pendientes','Pendientes','Lo que falta arreglar'],['ocupacion','Ocupación','Horarios y huecos libres de cada sala',1],['reportes','Reportes','Mes, semestre y año'],['aplicaciones','Aplicaciones','Programas instalados por sala'],['fotos','Fotos','Evidencia de cada relevamiento'],['salas','Salas','Alta de salas y código QR'],['ayuda','Ayuda','Video y audio del manual']];
    var REC=[['manual/manual.html','Manual','Paso a paso, con capturas'],['manual/manual.html#vid','Video del manual','3 min 20 s, narrado y con subtítulos'],['imprimibles/horarios.html','Horarios','Imprimible A4 con colores'],['imprimibles/qr.html','QR de horarios','De una sala y de todas'],['imprimibles/numeracion.html','Numeración de equipos','Etiquetas para pegar'],['imprimibles/reglamento.html','Reglamento de la sala','Para colgar en la puerta'],['imprimibles/bitacora.html','Bitácora de trabajo','Cuaderno de novedades semanal'],['imprimibles/deberes.html','Deberes del asistente 433','Lista para tildar'],['imprimibles/insumos.html','Lista de insumos','Pedido de materiales informáticos'],['https://sites.google.com/view/profesoradoeninformtica/asistente','Asistente de Laboratorio','Página del profesor en Google Sites'],['planilla/Relevamiento%20de%20salas%20informaticas.xlsx','Planilla .xlsx','Para abrir en Google Sheets'],['https://github.com/adelvalle2010/relevamiento-salas','Código en GitHub','Instalación y archivos']];
    var li=function(href,t,d,nuevo){var ext=/^http/.test(href);return '<li><a href="'+href+'"'+(ext?' target="_blank" rel="noopener" title="Se abre en otra pestaña"':'')+'><b>'+esc(t)+(ext?' ↗':'')+(nuevo?' <em>nuevo</em>':'')+'</b>'+(d?'<span>'+esc(d)+'</span>':'')+'</a></li>'};
    var ul=barra.querySelector('ul');
    var bt=document.createElement('li');bt.className='m-li';
    bt.innerHTML='<button type="button" class="m-bt" aria-expanded="false" aria-controls="menu-panel"><span class="m-ic" aria-hidden="true"><i></i><i></i><i></i></span><span class="m-tx">Menú</span></button>';
    ul.appendChild(bt);
    var pn=document.createElement('div');pn.id='menu-panel';pn.className='m-panel';pn.hidden=true;pn.setAttribute('role','dialog');pn.setAttribute('aria-label','Menú');
    pn.innerHTML='<div class="m-in">'+
      '<div class="m-col"><h3>En esta página</h3><ul>'+li('#','Inicio','')+secs.map(function(s){return li('#'+s[0],s[1],'')}).join('')+'</ul></div>'+
      '<div class="m-col m-app"><h3>La app <a href="'+R+'app-web/Index.html">abrir →</a></h3><ul>'+APP.map(function(a){return li(R+'app-web/Index.html#'+a[0],a[1],a[2],a[3])}).join('')+'</ul></div>'+
      '<div class="m-col"><h3>Recursos</h3><ul>'+REC.map(function(r){return li(/^http/.test(r[0])?r[0]:R+r[0],r[1],r[2])}).join('')+'</ul></div>'+
      '</div>';
    document.body.appendChild(pn);
    var b=bt.querySelector('button');
    function abrir(si){if(si)pn.style.top=Math.max(0,barra.getBoundingClientRect().bottom)+'px';pn.hidden=!si;b.setAttribute('aria-expanded',si);document.documentElement.classList.toggle('m-abierto',si);if(si)pn.querySelector('a').focus()}
    b.addEventListener('click',function(){abrir(pn.hidden)});
    pn.addEventListener('click',function(e){if(e.target.closest('a'))abrir(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pn.hidden){abrir(false);b.focus()}});
    document.addEventListener('click',function(e){if(!pn.hidden&&!barra.contains(e.target)&&!pn.contains(e.target))abrir(false)});
    var ms=document.createElement('style');
    ms.textContent='.m-bt{appearance:none;border:1px solid currentColor;background:none;color:inherit;font:inherit;font-size:14px;text-transform:none;letter-spacing:0;display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;cursor:pointer}'+
      '.m-ic{display:grid;gap:3px;width:14px}.m-ic i{display:block;height:1.5px;background:currentColor;transition:transform .25s,opacity .2s}'+
      '.m-bt[aria-expanded=true] .m-ic i:nth-child(1){transform:translateY(4.5px) rotate(45deg)}.m-bt[aria-expanded=true] .m-ic i:nth-child(2){opacity:0}.m-bt[aria-expanded=true] .m-ic i:nth-child(3){transform:translateY(-4.5px) rotate(-45deg)}'+
      '.m-panel{position:fixed;z-index:30;left:0;right:0;top:64px;font-family:inherit;background:var(--m-bg);color:var(--m-tx);border-bottom:1px solid var(--m-ln);box-shadow:0 24px 48px rgba(0,0,0,.25);max-height:calc(100dvh - 72px);overflow:auto;text-transform:none;letter-spacing:0;animation:m-in .22s cubic-bezier(.23,1,.32,1)}'+
      '@keyframes m-in{from{opacity:0;transform:translateY(-8px)}}'+
      '.m-in{display:grid;grid-template-columns:1fr 1.5fr 1.2fr;gap:clamp(20px,3vw,48px);padding:28px clamp(16px,2.4vw,36px) 36px;max-width:1280px;margin:0 auto}'+
      '.m-panel h3{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--m-tx2);margin:0 0 12px;display:flex;justify-content:space-between;align-items:baseline}'+
      '.m-panel h3 a{letter-spacing:0;text-transform:none;font-size:13px;color:var(--m-ac);text-decoration:none}'+
      '.m-panel ul{list-style:none;margin:0;padding:0;display:block!important}.m-app ul{display:grid!important;grid-template-columns:1fr 1fr;column-gap:20px}'+
      '.m-panel li a{display:block;padding:9px 0;border-top:1px solid var(--m-ln);text-decoration:none;color:inherit;background:none!important}'+
      '.m-panel li a b{display:block;font-weight:500;font-size:16px}.m-panel li a span{display:block;font-size:13px;color:var(--m-tx2);margin-top:2px}'+
      '.m-panel li a:hover b,.m-panel li a:focus-visible b{color:var(--m-ac)}'+
      '.m-panel em{font-style:normal;font-size:11px;font-weight:600;padding:2px 6px;border-radius:999px;background:var(--m-ac);color:var(--m-bg);vertical-align:2px;margin-left:4px}'+
      '@media (max-width:860px){.m-in{grid-template-columns:1fr 1fr}.m-app{grid-column:1/-1;order:-1}}'+
      '@media (max-width:560px){.m-in{grid-template-columns:1fr}.m-app ul{grid-template-columns:1fr}.m-tx{display:none}.m-bt{width:36px;padding:0;justify-content:center}.m-panel{bottom:0;max-height:none}}'+
      '@media (prefers-reduced-motion:reduce){.m-panel{animation:none}.m-ic i{transition:none}}'+
      'html.m-abierto{overflow:hidden}@media (min-width:561px){html.m-abierto{overflow:auto}}';
    document.head.appendChild(ms);
  }

  var quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conMouse=matchMedia('(hover: hover) and (pointer: fine)').matches;
  var raiz=document.documentElement;

  // Franjas de cine que se abren al cargar.
  if(document.body.classList.contains('franjas'))requestAnimationFrame(function(){requestAnimationFrame(function(){document.body.classList.add('abierto')})});

  // Títulos que suben palabra por palabra.
  document.querySelectorAll('.letras').forEach(function(el){
    var n=0;
    el.setAttribute('aria-label',el.textContent.replace(/\s\/\s/g,' ').trim());
    el.innerHTML=el.textContent.trim().split(/\s+/).map(function(p){return p==='/'?'<br>':'<span aria-hidden="true"><span style="--i:'+(n++)+'">'+p+'</span></span>'}).join(' ');
  });

  // Aparición al entrar en pantalla (una sola vez).
  var vistos=document.querySelectorAll('[data-ap],.letras,[data-grafica],[data-sala],[data-dibujo]');
  if(quieto||!('IntersectionObserver' in window)){vistos.forEach(function(e){e.classList.add('ok');if(e.hasAttribute('data-grafica'))e.classList.add('gr')})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;
      setTimeout(function(){t.classList.add('ok');t.querySelectorAll('.letras').forEach(function(l){l.classList.add('ok')});if(t.hasAttribute('data-grafica'))t.classList.add('gr');if(t.hasAttribute('data-sala'))encender(t)},+(t.dataset.demora||0));
      io.unobserve(t)})},{rootMargin:'0px 0px -10% 0px'});
    vistos.forEach(function(e){io.observe(e)});
  }

  // Sala interactiva: los equipos se encienden en cascada; tocar uno lo marca con falla.
  var salas=[];
  document.querySelectorAll('[data-sala]').forEach(function(s){
    var total=+s.dataset.sala||20,html='';
    for(var i=1;i<=total;i++)html+='<button type="button" class="pc'+(quieto?' on':'')+'" aria-pressed="false" aria-label="Equipo '+i+'">'+i+'</button>';
    s.innerHTML=html;salas.push(s);
    s.addEventListener('click',function(e){var b=e.target.closest('.pc');if(!b)return;var f=!b.classList.contains('falla');
      b.classList.toggle('falla',f);b.classList.add('on');b.setAttribute('aria-pressed',f);contar(s)});
    if(!('IntersectionObserver' in window))encender(s);
    contar(s);
  });
  function encender(s){if(s._encendida)return;s._encendida=1;
    var pcs=[].slice.call(s.children),orden=pcs.map(function(_,i){return i}).sort(function(){return Math.random()-.5});
    orden.forEach(function(i,k){setTimeout(function(){pcs[i].classList.add('on');contar(s)},quieto?0:120+k*70)});
    // Dos equipos llegan con falla, como en una sala real.
    setTimeout(function(){[6,13].forEach(function(i){if(pcs[i]){pcs[i].classList.add('falla');pcs[i].setAttribute('aria-pressed','true')}});contar(s)},quieto?0:120+pcs.length*70+300);
  }
  function contar(s){var pcs=s.querySelectorAll('.pc'),ok=s.querySelectorAll('.pc.on:not(.falla)').length;
    var pts=Math.round(ok/pcs.length*100);
    document.querySelectorAll('[data-cuenta="'+s.id+'"]').forEach(function(c){c.textContent=ok});
    document.querySelectorAll('[data-puntaje="'+s.id+'"]').forEach(function(c){c.textContent=pts});
  }
  if(conMouse&&!quieto)document.addEventListener('pointermove',function(e){
    salas.forEach(function(s){[].forEach.call(s.children,function(b){var r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
      b.classList.toggle('cerca',b.classList.contains('on')&&!b.classList.contains('falla')&&dx*dx+dy*dy<9000)})});
  },{passive:true});

  // Puntero redondo sobre imágenes con data-puntero.
  if(conMouse&&!quieto&&document.querySelector('[data-puntero]')){
    var p=document.createElement('div');p.className='puntero';p.setAttribute('aria-hidden','true');document.body.appendChild(p);
    var x=0,y=0,px=0,py=0,anda=false;
    document.addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;var t=e.target.closest('[data-puntero]');
      if(t){p.textContent=t.dataset.puntero;p.classList.add('ver')}else p.classList.remove('ver');
      if(!anda){anda=true;requestAnimationFrame(mover)}},{passive:true});
    function mover(){px+=(x-px)*.22;py+=(y-py)*.22;p.style.translate=px+'px '+py+'px';
      if(Math.abs(x-px)+Math.abs(y-py)>.5)requestAnimationFrame(mover);else anda=false}
  }

  // En el celular, la imagen centrada recupera su color real.
  if(!conMouse&&'IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('vivo',e.isIntersecting)})},{rootMargin:'-40% 0px -40% 0px'});
    document.querySelectorAll('.grado').forEach(function(g){io2.observe(g)});
  }

  // Paralaje y escenas fijas: --p va de 0 a 1 mientras la escena cruza la pantalla.
  var par=[].slice.call(document.querySelectorAll('[data-par]')),esc=[].slice.call(document.querySelectorAll('[data-escena]'));
  if(!quieto&&(par.length||esc.length)){
    var pend=false;
    function cuadro(){pend=false;var h=innerHeight;
      par.forEach(function(el){var r=el.getBoundingClientRect(),c=(r.top+r.height/2-h/2)/h;el.style.transform='translate3d(0,'+(c*parseFloat(el.dataset.par)*-100).toFixed(1)+'px,0)'});
      esc.forEach(function(el){var r=el.getBoundingClientRect(),rec=r.height-h,p=rec>0?Math.min(1,Math.max(0,-r.top/rec)):0;el.style.setProperty('--p',p.toFixed(4));
        if(el._paso)el._paso(p)});
    }
    addEventListener('scroll',function(){if(!pend){pend=true;requestAnimationFrame(cuadro)}},{passive:true});
    addEventListener('resize',cuadro);cuadro();
  }
  window.ORYZO=window.PORTADA={quieto:quieto,conMouse:conMouse};

  // Cifras que cuentan hasta su valor al aparecer.
  var cifras=document.querySelectorAll('[data-hasta]');
  function contarHasta(b){var fin=+b.dataset.hasta,t0=performance.now(),d=quieto?0:1400;
    (function paso(t){var k=d?Math.min(1,(t-t0)/d):1;b.textContent=Math.round(fin*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(paso)})(t0)}
  if(cifras.length){if('IntersectionObserver' in window){var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){contarHasta(e.target);io3.unobserve(e.target)}})},{threshold:.5});cifras.forEach(function(b){io3.observe(b)})}else cifras.forEach(contarHasta)}

  // Gráficas de ejemplo.
  document.querySelectorAll('[data-grafica]').forEach(function(sec){
    var MESES=['Mar','Abr','May','Jun','Jul','Ago','Set','Oct','Nov','Dic'],
        ML=['marzo','abril','mayo','junio','julio','agosto','setiembre','octubre','noviembre','diciembre'],
        D={s1:{m:[82,78,74,69,71,77,83,86,88,90],eq:[17,2,1]},s2:{m:[70,72,65,61,58,66,72,75,79,81],eq:[13,3,2]}};
    D.todas={m:D.s1.m.map(function(v,i){return Math.round((v+D.s2.m[i])/2)}),eq:D.s1.eq.map(function(v,i){return v+D.s2.eq[i]})};
    var cur='todas',bar=sec.querySelector('.barras'),fijo=-1;
    function estado(v){return v>=80?'bueno':v>=65?'regular':'malo'}
    bar.innerHTML=MESES.map(function(m,i){return '<button type="button" style="--n:'+i+'"><b></b><i></i></button>'}).join('');
    sec.querySelector('.meses').innerHTML=MESES.map(function(m){return '<span>'+m+'</span>'}).join('');
    var lect=sec.querySelector('.lectura');
    function pintar(){var d=D[cur];
      [].forEach.call(bar.children,function(b,i){b.querySelector('i').style.setProperty('--h',d.m[i]/100);b.querySelector('b').textContent=d.m[i];
        b.setAttribute('aria-label',ML[i]+': puntaje '+d.m[i]+', '+estado(d.m[i]))});
      var tot=d.eq[0]+d.eq[1]+d.eq[2];
      sec.querySelector('.numero').textContent=d.eq[0];
      sec.querySelector('.de').textContent='de '+tot+' equipos funcionan';
      sec.querySelector('.apilada').innerHTML='<span class="c-ok" style="flex:'+d.eq[0]+' 1 0"></span><span class="c-fa" style="flex:'+d.eq[1]+' 1 0"></span><span class="c-no" style="flex:'+d.eq[2]+' 1 0"></span>';
      sec.querySelector('.ley').innerHTML=[['c-ok','Funcionan'],['c-fa','Con alguna falla'],['c-no','No encienden']].map(function(e,i){return '<li><i class="'+e[0]+'"></i><span>'+e[1]+'</span><span>'+d.eq[i]+'</span></li>'}).join('');
      mostrar(fijo>=0?fijo:d.m.length-1,true);
    }
    function mostrar(i,silencio){var v=D[cur].m[i];
      [].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i&&!silencio)});
      if(lect)lect.textContent=ML[i]+' · '+v+' · '+estado(v);
    }
    bar.addEventListener('pointerover',function(e){var b=e.target.closest('button');if(b)mostrar([].indexOf.call(bar.children,b))});
    bar.addEventListener('focusin',function(e){var b=e.target.closest('button');if(b)mostrar([].indexOf.call(bar.children,b))});
    bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=[].indexOf.call(bar.children,b);fijo=fijo===i?-1:i;mostrar(i)});
    bar.addEventListener('pointerleave',function(){if(fijo<0)mostrar(D[cur].m.length-1,true)});
    sec.querySelectorAll('.filtros button').forEach(function(b){b.onclick=function(){cur=b.dataset.v;sec.querySelectorAll('.filtros button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});pintar()}});
    pintar();
  });
})();
