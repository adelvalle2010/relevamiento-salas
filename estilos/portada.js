// Movimiento y piezas comunes de la portada: títulos que suben, apariciones, cifras que cuentan y gráficas de ejemplo.
(function(){
  // Selector de estilo de la portada (1 Taller, 2 Plano, 3 Señal). El elegido se recuerda en este navegador.
  var sel=document.querySelector('[data-estilos]');
  if(sel){
    var raiz=sel.dataset.estilos==='raiz'?'':'../',act=sel.dataset.actual;
    var E=[['taller','1','Taller',raiz+'index.html?estilo=taller'],['plano','2','Plano',raiz+'estilos/plano.html'],['senal','3','Señal',raiz+'estilos/senal.html']];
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
  if(conMouse&&!quieto){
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
