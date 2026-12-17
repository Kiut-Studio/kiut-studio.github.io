/* Dina Estudia — motor común de las materias.
   Cada materia tiene su carpeta con index.html y datos.js. datos.js define window.MATERIA:
     nombre, titulo, lema, pie, clave (localStorage), muestra (texto de ejemplo del panel Aa)
     temas  {id:{nom, sub, c, s}}           colores: var(--b1)…var(--b4), var(--b1s)…, o un color
     banco  [{id, b, q, o:[correcta, …], e, s, fig?}]   la primera opción es la correcta
     resumen [{titulo, notas:[{t, d, ojo?, html?}]}]     d pasa por F(); html va tal cual
     ejercicios? {titulo, sub, ayuda, tipos:[{id, nom, sub, gen()}]}
        gen() → {t, q, fig?, p:[[etiqueta, texto|{html}]], r: texto|{html}}
     simulacro {porTema, problemas?:[id de tipo…]}  o  {total}
   Física 1 tiene su propio archivo y no usa este motor. */
(function(){
"use strict";
const M = window.MATERIA;
const A = "../fisica-1/assets/";                       // dibujos de Sofía
const TEMAS = M.temas, BANCO = M.banco;
const TIPOS = M.ejercicios ? M.ejercicios.tipos : [];

/* =====================  ESCRITURA  =====================
   [[a::b]] → fracción, 10⁻⁶ → potencia, q₁ → subíndice, X^H → X con superíndice, \n → renglón nuevo. */
const SUP = {"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"−","⁺":"+"};
const SUB = {"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9"};
function F(t){
  let s = String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  s = s.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
  s = s.replace(/\[\[(.+?)::(.+?)\]\]/g,(m,a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`);
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,m=>`<sup>${[...m].map(c=>SUP[c]).join("")}</sup>`);
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]+/g,m=>`<sub>${[...m].map(c=>SUB[c]).join("")}</sub>`);
  s = s.replace(/([A-Za-z])\^([A-Za-z])/g,"$1<sup>$2</sup>");
  s = s.replace(/ (=|≈|→|×) /g," $1 ").replace(/(\d) (%|años|días|horas)/g,"$1 $2");
  return s.replace(/\n/g,"<br>");
}
const T = x => (x && typeof x==="object") ? x.html : F(x);   // texto o HTML ya armado
window.F = F;

/* =====================  GUARDADO  ===================== */
let datos = {est:{}, mejor:{}, vistas:{}, ej:{}, apuro:true, mudo:false, nombre:"Sofi", cola:[], letra:"andika", escala:1};
try{ const g = JSON.parse(localStorage.getItem(M.clave)||"null"); if(g) datos = Object.assign(datos,g); }catch(_){}
// el nombre, la letra y el tamaño se comparten con Física 1 si acá todavía no se eligieron
try{ const f = JSON.parse(localStorage.getItem("dinaFisica.v1")||"null");
  if(f && !localStorage.getItem(M.clave)){ ["nombre","letra","escala","apuro","mudo"].forEach(k=>{ if(f[k]!=null) datos[k]=f[k]; }); } }catch(_){}
function guardar(ya){ try{ localStorage.setItem(M.clave, JSON.stringify(datos)); }catch(_){} if(window.Nube) Nube.subir(M.clave, datos, ya); }
// nombre de la materia, temas y texto de las preguntas vistas, para la pantalla de progreso
if(window.Nube) Nube.meta(datos, M.nombre, TEMAS, BANCO);

const LETRAS = {
  andika:  {nom:"Escolar",   f:"Andika",                g:"Andika:wght@400;700"},
  atkinson:{nom:"Muy clara", f:"Atkinson Hyperlegible", g:"Atkinson+Hyperlegible:wght@400;700"},
  lexend:  {nom:"Lectura",   f:"Lexend",                g:"Lexend:wght@400;700"},
  comic:   {nom:"A mano",    f:"Comic Neue",            g:"Comic+Neue:wght@400;700"},
  nunito:  {nom:"Redonda",   f:"Nunito",                g:"Nunito:wght@600;800"},
  open:    {nom:"Común",     f:"Open Sans",             g:"Open+Sans:wght@400;700"},
  literata:{nom:"De libro",  f:"Literata",              g:"Literata:wght@400;700"},
  fredoka: {nom:"Del juego", f:"Fredoka",               g:"Fredoka:wght@500;700"}
};
const ESCALAS = [0.9, 1, 1.15, 1.3, 1.5];
const cargadas = new Set();
function cargarLetra(k){ const l=LETRAS[k]; if(!l || cargadas.has(k)) return; cargadas.add(k);
  const ln=document.createElement("link"); ln.rel="stylesheet"; ln.href="https://fonts.googleapis.com/css2?family="+l.g+"&display=swap"; document.head.appendChild(ln); }
function ponerLetra(){
  if(!LETRAS[datos.letra]) datos.letra="andika";
  if(!ESCALAS.includes(datos.escala)) datos.escala=1;
  cargarLetra(datos.letra);
  const st=document.documentElement.style;
  st.setProperty("--texto", '"'+LETRAS[datos.letra].f+'","Verdana","Segoe UI",system-ui,sans-serif');
  st.setProperty("--escala", datos.escala);
}
ponerLetra();

/* =====================  HOJA DE GOOGLE  =====================
   Misma planilla que Física 1 (config de ../fisica-1/config.js). Cada envío lleva la materia. */
const HOJA = (window.HOJA_URL||"").trim();
async function mandarUno(d){
  try{ const r = await fetch(HOJA,{method:"POST",body:JSON.stringify(d)}); const j = await r.json(); return !!j; }catch(_){ return false; }
}
async function anotar(d){
  if(!HOJA) return;
  d.materia = M.nombre; d.nombre = datos.nombre || "Sofi"; d.cuando = new Date().toISOString();
  datos.cola.push(d); if(datos.cola.length>200) datos.cola.shift(); guardar();
  await reenviar();
}
let enviando=false;
async function reenviar(){
  if(!HOJA || enviando) return; enviando=true;
  try{ while(datos.cola.length){ const ok = await mandarUno(datos.cola[0]); if(!ok) break; datos.cola.shift(); guardar(); } }
  finally{ enviando=false; }
}
const conMateria = t => (M.corto||M.nombre)+" · "+t;

/* =====================  SONIDO  ===================== */
let AC=null;
function audio(){ if(datos.mudo) return null; try{ AC = AC || new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==="suspended") AC.resume(); }catch(_){ AC=null; } return AC; }
function tono(f,t0,d,tipo="sine",v=.18){ const a=audio(); if(!a) return; const o=a.createOscillator(),g=a.createGain(); o.type=tipo; o.frequency.value=f;
  const t=a.currentTime+t0; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.01); g.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(g).connect(a.destination); o.start(t); o.stop(t+d+.02); }
function rocio(){ const a=audio(); if(!a) return; const n=a.sampleRate*.35, b=a.createBuffer(1,n,a.sampleRate), d=b.getChannelData(0);
  for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2); const s=a.createBufferSource(); s.buffer=b; const f=a.createBiquadFilter(); f.type="highpass"; f.frequency.value=3000;
  const g=a.createGain(); g.gain.value=.25; s.connect(f).connect(g).connect(a.destination); s.start(); }
const sBien = ()=>{ rocio(); tono(880,.12,.18); tono(1175,.22,.3); };
const sMal  = ()=>{ tono(160,0,.18,"triangle",.3); tono(120,.12,.25,"triangle",.3); };

/* =====================  ELECCIÓN DE PREGUNTAS  ===================== */
function mezclar(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function peso(p){ const v=datos.vistas[p.id]; if(!v) return 3; return 1 + 3*v.mal/(v.bien+v.mal) + (v.ultimaMal?2:0); }
function elegir(lista,n){ const pool=lista.slice(), r=[]; while(r.length<n && pool.length){ const tot=pool.reduce((s,p)=>s+peso(p),0); let x=Math.random()*tot, i=0;
  for(;i<pool.length;i++){ x-=peso(pool[i]); if(x<=0) break; } r.push(pool.splice(Math.min(i,pool.length-1),1)[0]); } return r; }
const claves = Object.keys(TEMAS);
const MIX = M.mixPorTema || Math.max(2, Math.round(12/claves.length));
const N_MIX = MIX*claves.length;
/* reparte n preguntas entre los temas, lo más parejo posible */
function repartir(n){ const base=Math.floor(n/claves.length); let resto=n-base*claves.length;
  return mezclar(claves).flatMap(k=>elegir(BANCO.filter(p=>p.b===k), base+(resto-->0?1:0))); }

/* =====================  PANTALLAS  ===================== */
const app = document.getElementById("app");
const $ = s => app.querySelector(s);
const fresas = n => "🍓".repeat(n) + "<span style='opacity:.3'>" + "🍓".repeat(3-n) + "</span>";
function estrellasDe(ok,tot){ const p=ok/tot; return p>=.99?3:p>=.75?2:p>=.5?1:0; }
const AA_BTN = `<button class="redondo aa" aria-label="Cambiar letra y tamaño">Aa</button>`;
const fig = p => p.fig ? `<div class="marco">${p.fig}</div>` : "";
/* preguntas escritas en otro idioma (Guaraní): "es" es la ayuda en castellano, se abre con un toque */
const ayudaEs = p => p.es ? `<details class="ayuda-es"><summary>💬 Ver en castellano</summary><p>${F(p.es)}</p></details>` : "";
const SIM = M.simulacro || {total:20};
const conProblemas = !!(SIM.problemas && SIM.problemas.length && TIPOS.length);

/* una pregunta respondida: cuenta para que las falladas vuelvan más seguido y para el progreso */
function marcarVista(p, bien, seg){
  const v = datos.vistas[p.id] || {bien:0,mal:0}; v[bien?"bien":"mal"]++; v.ultimaMal=!bien;
  if(seg>0){ v.seg=(v.seg||0)+Math.min(seg,300); v.nseg=(v.nseg||0)+1; }   // para saber en qué temas tarda más
  v.b=p.b; v.q=p.q; v.c=p.o[0]; datos.vistas[p.id]=v;
}
/* simulacro terminado, con el detalle de cada pregunta (se ve después en Mi progreso) */
function guardarSim(S, pct, pT, nombres){
  const fila = {f:Date.now(), pct, teoria:S.okT, nT:S.teoria.length, pT, problemas:S.notas, probs:nombres, min:S.min, usado:S.usado, acabo:S.seAcabo||undefined,
    t:Nube.porTema(S.teoria.map(x=>({b:x.p.b, ok:x.elegida>=0&&x.ops[x.elegida].bien}))),
    det:S.teoria.map(x=>({id:x.p.id, b:x.p.b, ok:(x.elegida>=0&&x.ops[x.elegida].bien)?1:0, q:x.p.q, c:x.p.o[0], el:x.elegida>=0?x.ops[x.elegida].txt:"", seg:Math.round(x.seg||0)}))};
  if(window.Nube){ Nube.simulacro(datos, fila); Nube.sumarTiempo(datos, (Date.now()-S.inicio)/1000 - S.teoria.reduce((a,x)=>a+(x.seg||0),0), S.min*60); }
  else datos.simulacros=(datos.simulacros||[]).concat([fila]).slice(-60);
  guardar(true);
}
/* abrir la materia con "#falladas" (desde Mi progreso): repaso de las preguntas que más falló */
function masFalladas(n){
  return BANCO.filter(p=>{ const v=datos.vistas[p.id]; return v && v.mal>0; })
    .sort((a,b)=>{ const x=datos.vistas[a.id], y=datos.vistas[b.id]; return (y.mal/(y.bien+y.mal)+(y.ultimaMal?1:0)) - (x.mal/(x.bien+x.mal)+(x.ultimaMal?1:0)) || y.mal-x.mal; })
    .slice(0,n);
}

function menu(){
  pararReloj(); pararSim(); S=null; P=null;
  let h = `<div class="top"><span class="izq"><a class="redondo" href="../" aria-label="Volver a las materias">🏠</a>${AA_BTN}</span><button class="redondo" id="mudo" aria-label="Sonido">${datos.mudo?"🔇":"🔊"}</button></div>
  <h1>${M.titulo}</h1><p class="lema">${M.lema||"¡Psst! Respondé bien y Dina no se come la torta"}</p>
  <div class="duo"><img src="${A}sofi.webp" alt="Sofi"><img class="d" src="${A}dina_corre.webp" alt="Dina"></div>
  <p class="ayuda">Mientras pensás, Dina baja hacia la torta. Si tocás la respuesta correcta, Sofi le echa agua y Dina se escapa.</p>
  <div class="lista">
   <button class="btn mix" data-modo="mix"><span class="nom">🎯 Prueba mezclada<small>${N_MIX} preguntas de todos los temas · empezá por esta</small></span><span class="der">${datos.mejor.mix!=null?"récord "+datos.mejor.mix+"/"+N_MIX:""}</span></button>`;
  if(window.EJEMPLOS) h += `<button class="btn mix" id="dinaej"><span class="nom">🐾 Ejemplos con Dina<small>situaciones animadas para entender</small></span></button>`;
  for(const k in TEMAS){ const t=TEMAS[k], e=datos.est[k]||0;
    h += `<button class="btn" data-modo="${k}" style="background:${t.c};--s:${t.s}"><span class="nom">${t.nom}<small>${t.sub}</small></span><span class="der"><span class="frs">${fresas(e)}</span>${datos.mejor[k]!=null?"<br>récord "+datos.mejor[k]+"/8":""}</span></button>`; }
  const ultSim=(datos.simulacros||[]).slice(-1)[0];
  h += `<button class="btn sim" id="sim"><span class="nom">📋 Simulacro de examen<small>${conProblemas?"teoría + problemas, con tiempo":SIM.total+" preguntas, con tiempo"}</small></span><span class="der">${ultSim?"último: "+ultSim.pct+"/100":""}</span></button>`;
  if(TIPOS.length){ const bien=TIPOS.filter(t=>datos.ej[t.id]==="si").length;
    h += `<button class="btn ej" id="ejs"><span class="nom">✏️ ${M.ejercicios.titulo}<small>${M.ejercicios.sub}</small></span><span class="der">${bien}/${TIPOS.length} ✓</span></button>`; }
  if(M.material){ const its=M.material.grupos.flatMap(g=>g.items), n=its.filter(x=>datos.ej["mat-"+x.id]==="si").length;
    h += `<button class="btn tex" id="mat"><span class="nom">📝 ${M.material.titulo}<small>${M.material.sub}</small></span><span class="der">${n}/${its.length} ✓</span></button>`; }
  h += `<button class="btn res" id="res"><span class="nom">📖 Resumen<small>${M.resumenSub||"lo más importante del cuaderno"}</small></span></button>`;
  if(M.textos) h += `<button class="btn tex" id="tex"><span class="nom">📚 Textos para leer<small>${M.textosSub||"con guía, vocabulario y tus fotos"}</small></span></button>`;
  h += `</div>
  <div class="chips"><a class="chip" href="../progreso/#${M.clave}">📈 Mi progreso</a><button class="chip" id="quien">👤 Juega: ${datos.nombre}</button>${yaInstalada()?"":`<button class="chip" id="instalar">📲 Instalar</button>`}</div>
  <p class="ayuda" id="ayudaInst" hidden></p>
  <div class="chips" role="group" aria-label="Tiempo">
    <button class="chip" id="conApuro" aria-pressed="${datos.apuro}">⏱ Con reloj</button>
    <button class="chip" id="sinApuro" aria-pressed="${!datos.apuro}">🐢 Sin apuro</button>
  </div>
  <p class="pie">${M.pie}<br>Dibujos de Sofía · Kiut Studio</p>`;
  app.innerHTML = h; window.scrollTo(0,0);
  app.querySelectorAll("[data-modo]").forEach(b=>b.onclick=()=>{ audio(); empezar(b.dataset.modo); });
  $("#mudo").onclick=()=>{ datos.mudo=!datos.mudo; guardar(); menu(); };
  if($("#ejs")) $("#ejs").onclick=listaEj;
  $("#res").onclick=resumen;
  if($("#dinaej")) $("#dinaej").onclick=()=>listaDina();
  if($("#mat")) $("#mat").onclick=()=>listaMaterial();
  if($("#tex")) $("#tex").onclick=listaTextos;
  $("#sim").onclick=simulacro;
  if($("#instalar")) $("#instalar").onclick=instalar;
  $("#quien").onclick=()=>{
    const c=$("#quien"); c.innerHTML=`👤 <input id="nom" maxlength="16" aria-label="Nombre" value="${datos.nombre.replace(/"/g,"")}">`;
    const i=$("#nom"); i.focus(); i.select();
    const listo=()=>{ const v=i.value.replace(/[<>"]/g,"").trim().slice(0,16); if(v) datos.nombre=v; guardar(); menu(); };
    i.onkeydown=e=>{ if(e.key==="Enter") listo(); }; i.onblur=listo; c.onclick=null;
  };
  $("#conApuro").onclick=()=>{ datos.apuro=true; guardar(); menu(); };
  $("#sinApuro").onclick=()=>{ datos.apuro=false; guardar(); menu(); };
}

/* ---------- partida ---------- */
let P = null;
const DURA = M.segundos || 40;

function empezar(modo, soloEstas){
  let qs;
  if(soloEstas) qs = mezclar(soloEstas);
  else if(modo==="mix") qs = mezclar(claves.flatMap(k=>elegir(BANCO.filter(p=>p.b===k),MIX)));
  else qs = elegir(BANCO.filter(p=>p.b===modo),8);
  P = {modo, qs, i:0, ok:0, racha:0, torta:8, res:[], repaso:!!soloEstas};
  pantallaJuego(); mostrar();
}
function pantallaJuego(){
  app.innerHTML = `<div class="hud">
     <button class="redondo" id="salir" aria-label="Volver al menú">✕</button>
     <div class="porciones" id="porc">${"<span></span>".repeat(8)}</div>
     <div><div class="puntos"><img src="${A}frutilla.webp" alt=""><span id="pts">0</span></div><div class="racha" id="racha"></div></div>
     ${AA_BTN}
   </div>
   <div class="puntitos" id="dots">${P.qs.map(()=>"<i></i>").join("")}</div>
   <div class="escena" id="esc"><div class="riel"></div><img class="sofi" src="${A}sofi.webp" alt="Sofi">
     <img class="torta" id="torta" src="${A}torta.webp" alt="Torta"><img class="dina bob" id="dina" src="${A}dina_corre.webp" alt="Dina">
     <span class="reloj" id="reloj" ${datos.apuro?"":"hidden"}></span></div>
   <div class="tarjeta" id="tarj"></div>`;
  $("#salir").onclick=menu;
}
function mostrar(){
  const p = P.qs[P.i], t = TEMAS[p.b];
  const ops = mezclar(p.o.map((txt,k)=>({txt,bien:k===0})));
  P.ops = ops; P.listo=false; P.t0=performance.now(); P.f=0; P.pausa=0;
  $("#dots").querySelectorAll("i").forEach((d,k)=>d.classList.toggle("ya",k===P.i));
  $("#tarj").innerHTML = `<span class="tema" style="--tc:${t.c}">${t.nom}</span>
    <p class="preg">${F(p.q)}</p>${ayudaEs(p)}${fig(p)}
    <div class="opciones">${ops.map((o,k)=>`<button class="op" data-k="${k}"><b>${"ABCD"[k]}</b><span>${F(o.txt)}</span></button>`).join("")}</div>
    <div id="dev"></div>`;
  $("#tarj").querySelectorAll(".op").forEach(b=>b.onclick=()=>responder(+b.dataset.k));
  const dina=$("#dina"); dina.className="dina bob"; dina.src=A+"dina_corre.webp"; dina.style.transform=""; dina.style.opacity="";
  arrancarReloj();
}
let raf=0;
function pararReloj(){ cancelAnimationFrame(raf); raf=0; }
function arrancarReloj(){
  pararReloj();
  const dina=$("#dina"), esc=$("#esc"), reloj=$("#reloj");
  const inicio = performance.now() - (P && P.pausa ? P.pausa*1000 : 0); if(P) P.pausa=0;
  const paso = ahora=>{
    if(!P || P.listo || !dina.isConnected) return;
    const fin = esc.clientHeight - 64 - 56;
    if(!datos.apuro){ dina.style.top = (fin*.12)+"px"; return; }
    const f = Math.min(1,(ahora-inicio)/1000/DURA); P.f=f;
    dina.style.top = (f*fin)+"px";
    if(reloj) reloj.textContent = Math.ceil(DURA*(1-f))+" s";
    if(f>=1){ responder(-1); return; }
    raf = requestAnimationFrame(paso);
  };
  raf = requestAnimationFrame(paso);
}
function gotas(){
  const esc=$("#esc"), sofi=esc.querySelector(".sofi"), r=esc.getBoundingClientRect(), s=sofi.getBoundingClientRect(), d=$("#dina").getBoundingClientRect();
  const x0=s.right-r.left-14, y0=s.top-r.top+s.height*.45, dx=d.left+d.width/2-r.left-x0, dy=d.top+d.height/2-r.top-y0;
  for(let k=0;k<14;k++){ const g=document.createElement("i"); g.className="gota"; g.style.left=x0+"px"; g.style.top=y0+"px";
    g.style.setProperty("--dx",(dx*(.6+Math.random()*.5))+"px"); g.style.setProperty("--dy",(dy*(.6+Math.random()*.5)+(Math.random()*30-15))+"px");
    g.style.animationDelay=(k*.02)+"s"; esc.appendChild(g); setTimeout(()=>g.remove(),900); }
}
function globo(txt,color){ if(!$("#esc")) return; const g=document.createElement("div"); g.className="globo"; g.textContent=txt; g.style.color=color; $("#esc").appendChild(g); setTimeout(()=>g.remove(),950); }
function responder(k){
  if(P.listo) return; P.listo=true; pararReloj();
  const p=P.qs[P.i], bien = k>=0 && P.ops[k].bien, dina=$("#dina");
  $("#tarj").querySelectorAll(".op").forEach((b,j)=>{ b.disabled=true; if(P.ops[j].bien) b.classList.add("bien"); else if(j===k) b.classList.add("mal"); });
  const crudo = (performance.now()-P.t0)/1000, seg = Math.round(crudo);
  marcarVista(p, bien, crudo); if(window.Nube) Nube.sumarTiempo(datos, crudo); guardar();
  P.res.push({p,bien,elegida:k>=0?P.ops[k].txt:null,seg});
  $("#dots").querySelectorAll("i")[P.i].classList.add(bien?"ok":"no");
  if(bien){
    P.ok++; P.racha++; sBien(); gotas(); globo(P.racha>=3?"¡Psst! ×"+P.racha:"¡Psst!", "var(--b4s)");
    dina.classList.remove("bob"); setTimeout(()=>dina.classList.add("huye"),120);
    if(P.racha>0 && P.racha%4===0 && P.torta<8){ P.torta++; }
  }else{
    P.racha=0; sMal(); P.torta=Math.max(0,P.torta-1);
    dina.classList.remove("bob"); const esc=$("#esc"); dina.style.transition="top .35s ease-in"; dina.style.top=(esc.clientHeight-64-48)+"px";
    setTimeout(()=>{ dina.style.transition=""; dina.classList.add("come"); dina.src=A+"dina.webp"; $("#torta") && $("#torta").classList.add("tiembla"); globo(k<0?"¡Ñam! Se acabó el tiempo":"¡Ñam!","var(--mal)"); },350);
    setTimeout(()=>$("#torta") && $("#torta").classList.remove("tiembla"),800);
  }
  $("#pts").textContent=P.ok;
  $("#racha").textContent = P.racha>=2 ? "🔥 "+P.racha : "";
  $("#porc").querySelectorAll("span").forEach((s,j)=>s.classList.toggle("comida",j>=P.torta));
  $("#dev").innerHTML = `<div class="devolucion ${bien?"si":"no"}">
     <h3>${bien?"¡Bien! Dina sale corriendo":(k<0?"Se acabó el tiempo":"Uy, Dina mordió la torta")}</h3>
     ${bien?"":`<p><b>Correcta:</b> ${F(p.o[0])}</p>`}
     <p>${F(p.e)}</p><span class="sec">📖 ${p.s}</span></div>
     <button class="sig" id="sig">${P.i+1<P.qs.length?"Siguiente →":"Ver resultado"}</button>`;
  const sig=$("#sig"); sig.onclick=()=>{ P.i++; if(P.i<P.qs.length) mostrar(); else resultado(); };
  sig.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function resultado(){
  pararReloj();
  const n=P.qs.length, est=estrellasDe(P.ok,n), mix=P.modo==="mix";
  if(!P.repaso){
    if(!mix) datos.est[P.modo]=Math.max(datos.est[P.modo]||0,est);
    datos.mejor[P.modo]=Math.max(datos.mejor[P.modo]??0,P.ok);
  }
  if(window.Nube) Nube.partida(datos, {f:Date.now(), m:P.modo, rep:P.repaso||undefined, ok:P.ok, n, seg:P.res.reduce((a,r)=>a+r.seg,0),
    t:Nube.porTema(P.res.map(r=>({b:r.p.b, ok:r.bien}))), mal:P.res.filter(r=>!r.bien).map(r=>r.p.id)});
  guardar(true);
  anotar({tipo:"partida", modo: conMateria(mix?"Prueba mezclada":TEMAS[P.modo].nom), repaso:P.repaso, aciertos:P.ok, total:n,
    respuestas:P.res.map(r=>({id:r.p.id, tema:TEMAS[r.p.b].nom, pregunta:r.p.q, bien:r.bien, elegida:r.elegida||"(se acabó el tiempo)", correcta:r.p.o[0], seg:r.seg}))});
  const tit = est===3?"¡Torta intacta!":est===2?"¡Muy bien!":est===1?"¡Vas bien!":"Dina se comió casi toda la torta";
  const msj = est===3?"Sabés este tema. Ahora probá con otro tema o con la prueba mezclada.":est>=1?"Mirá abajo las que fallaste y jugá otra vez.":"Leé el resumen de este tema y jugá de nuevo. Las preguntas que fallaste van a volver a salir.";
  let h = `<div class="top"><span></span>${AA_BTN}</div><div class="res-cab"><img src="${A}${est>=2?"sofi":"dina"}.webp" alt=""><h2>${tit}</h2>
    <div class="nota">${P.ok} de ${n} bien</div><div class="estrellas">${fresas(est)}</div><p>${msj}</p></div>`;
  if(mix){
    h += `<div class="temas"><h3>Cómo te fue en cada tema</h3>`;
    for(const k in TEMAS){ const rs=P.res.filter(r=>r.p.b===k); if(!rs.length) continue; const ok=rs.filter(r=>r.bien).length;
      h += `<div class="fila" style="--tc:${TEMAS[k].c}"><span>${TEMAS[k].nom}</span><span>${ok}/${rs.length}${ok===rs.length?" ✓":ok===0?" · a repasar":""}</span><div class="barra"><i style="width:${100*ok/rs.length}%"></i></div></div>`; }
    h += `</div>`;
  }
  const fall = P.res.filter(r=>!r.bien);
  if(fall.length){
    h += `<div class="falladas"><h3>Para repasar</h3>${fall.map(r=>`<div class="falla"><div class="q">${F(r.p.q)}</div>
      <div class="r">✓ ${F(r.p.o[0])}</div><div class="e">${F(r.p.e)} · 📖 ${r.p.s}</div></div>`).join("")}</div>`;
  } else h += `<p class="todo-bien">¡Ninguna fallada!</p>`;
  const tc = mix?"var(--rosa)":TEMAS[P.modo].c, ts = mix?"var(--rosa-osc)":TEMAS[P.modo].s;
  h += `<div class="acciones">
    ${fall.length?`<button class="sig" id="rep">Repasar solo las falladas (${fall.length})</button>`:""}
    <button class="btn" id="otra" style="background:${tc};--s:${ts};justify-content:center"><span class="nom" style="text-align:center;flex:none">Jugar otra vez</span></button>
    <button class="btn mix" id="volver" style="justify-content:center"><span class="nom" style="text-align:center;flex:none">Menú</span></button></div>`;
  app.innerHTML = h; window.scrollTo(0,0);
  const modo=P.modo;
  if(fall.length) $("#rep").onclick=()=>empezar(modo, fall.map(r=>r.p));
  $("#otra").onclick=()=>empezar(modo);
  $("#volver").onclick=menu;
}

/* ---------- textos para leer ----------
   M.textos: [{id, titulo, autor, intro, enlace?, enlaceNom?, partes?:[{t,d}], lineas?:[[original, castellano]], glosario?:[[palabra, significado]]}]
   Los textos con derechos de autor no se copian: van con guía en castellano, vocabulario y el enlace al original.
   Sofi puede guardar fotos de su fotocopia: quedan solo en el teléfono (IndexedDB), no se suben a ningún lado. */
function listaTextos(){
  pararReloj(); P=null;
  let h = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver al menú">←</button><h2>Textos para leer</h2>${AA_BTN}</div>
    <p class="ayuda" style="text-align:left;margin:4px 0 8px">Leelos todas las veces que quieras. Tocá uno para ver la guía en castellano, las palabras y tus fotos.</p>`;
  M.textos.forEach((t,i)=> h += `<button class="ej-item" data-t="${i}"><span class="n">${i+1}</span><span class="t">${F(t.titulo)}<br><small style="color:var(--tinta-suave)">${F(t.autor)}</small></span><span class="st">›</span></button>`);
  app.innerHTML = h; window.scrollTo(0,0);
  $("#volver").onclick=menu;
  app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>verTexto(+b.dataset.t));
}
function verTexto(i){
  const t=M.textos[i];
  let h = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver a los textos">←</button><h2>${F(t.titulo)}</h2>${AA_BTN}</div>
    <div class="nota-res"><p style="margin:0"><b>${F(t.autor)}</b></p>${t.intro?`<p>${F(t.intro)}</p>`:""}
      ${t.enlace?`<a class="sig enlace" href="${t.enlace}" target="_blank" rel="noopener">📄 ${t.enlaceNom||"Leer el texto completo"} ↗</a>`:""}</div>
    <div class="nivel">📷 Mis fotos del texto</div>
    <div class="nota-res"><p style="margin:0">Sacale foto a tu fotocopia (o elegila de la galería) y queda acá para leerla cuando quieras, aunque no haya internet. Se guarda <b>solo en este teléfono</b>.</p>
      <div class="fotos" id="fotos"></div>
      <label class="sig foto-btn">➕ Agregar fotos<input type="file" id="subirFoto" accept="image/*" multiple hidden></label></div>`;
  if(t.lineas) h += `<div class="nivel">Texto y traducción</div><div class="nota-res lineas">${t.lineas.map(([o,c])=>`<p class="gn">${F(o)}</p><p class="es">${F(c)}</p>`).join("")}</div>`;
  if(t.partes) h += `<div class="nivel">Guía de lectura en castellano</div>` + t.partes.map(n=>`<div class="nota-res">${n.t?`<h3>${F(n.t)}</h3>`:""}<p>${F(n.d)}</p></div>`).join("");
  if(t.glosario) h += `<div class="nivel">Palabras, en el orden en que aparecen</div><div class="nota-res"><table class="tabla">${t.glosario.map(([a,b])=>`<tr><td><b>${F(a)}</b></td><td>${F(b)}</td></tr>`).join("")}</table></div>`;
  app.innerHTML = h; window.scrollTo(0,0);
  $("#volver").onclick=listaTextos;
  $("#subirFoto").onchange=async e=>{ const fs=[...e.target.files]; e.target.value="";
    for(const f of fs){ try{ await Fotos.agregar(M.clave+":"+t.id, await achicar(f)); }catch(_){ alert("No se pudo guardar la foto en el teléfono."); break; } }
    pintarFotos(t); };
  pintarFotos(t);
}
async function pintarFotos(t){
  const caja=$("#fotos"); if(!caja) return;
  let fs=[]; try{ fs=await Fotos.de(M.clave+":"+t.id); }catch(_){ caja.innerHTML=`<p class="ayuda">Este navegador no deja guardar fotos.</p>`; return; }
  caja.querySelectorAll("img").forEach(im=>URL.revokeObjectURL(im.src));
  caja.innerHTML = fs.length ? fs.map((x,k)=>`<button class="foto" data-k="${k}" aria-label="Ver foto ${k+1}"><img src="${URL.createObjectURL(x.blob)}" alt=""></button>`).join("") : `<p class="ayuda" style="margin:8px 0 0;text-align:left">Todavía no agregaste fotos.</p>`;
  caja.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>verFoto(fs, +b.dataset.k, t));
}
function verFoto(fs, k, t){
  let zoom=1; const x=fs[k], url=URL.createObjectURL(x.blob);
  const v=document.createElement("div"); v.className="visor";
  v.innerHTML=`<div class="visor-bar"><button id="vCerrar" aria-label="Cerrar">✕</button><span>${k+1} de ${fs.length}</span>
    <button id="vMenos" aria-label="Achicar">−</button><button id="vMas" aria-label="Agrandar">+</button><button id="vBorrar" aria-label="Borrar foto">🗑</button></div>
    <div class="visor-img"><img src="${url}" alt="Foto del texto"></div>
    <div class="visor-nav">${k>0?`<button id="vAnt">← Anterior</button>`:"<span></span>"}${k<fs.length-1?`<button id="vSig">Siguiente →</button>`:"<span></span>"}</div>`;
  document.body.appendChild(v);
  const img=v.querySelector("img"), cerrar=()=>{ URL.revokeObjectURL(url); v.remove(); };
  const z=d=>{ zoom=Math.min(4,Math.max(1,zoom+d)); img.style.width=(zoom*100)+"%"; };
  v.querySelector("#vCerrar").onclick=cerrar; v.querySelector("#vMas").onclick=()=>z(.5); v.querySelector("#vMenos").onclick=()=>z(-.5);
  if(v.querySelector("#vAnt")) v.querySelector("#vAnt").onclick=()=>{ cerrar(); verFoto(fs,k-1,t); };
  if(v.querySelector("#vSig")) v.querySelector("#vSig").onclick=()=>{ cerrar(); verFoto(fs,k+1,t); };
  const borrar=v.querySelector("#vBorrar");
  borrar.onclick=async()=>{ if(!borrar.dataset.ok){ borrar.dataset.ok=1; borrar.textContent="¿Borrar?"; return; } await Fotos.borrar(x.id); cerrar(); pintarFotos(t); };
}
/* fotos más livianas: máximo 2000 px de lado, en JPEG */
function achicar(f){ return new Promise(ok=>{ const u=URL.createObjectURL(f), im=new Image();
  im.onload=()=>{ const r=Math.min(1,2000/Math.max(im.width,im.height)), c=document.createElement("canvas"); c.width=Math.round(im.width*r); c.height=Math.round(im.height*r);
    c.getContext("2d").drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(b=>ok(b||f),"image/jpeg",.85); };
  im.onerror=()=>{ URL.revokeObjectURL(u); ok(f); }; im.src=u; }); }
const Fotos = (()=>{
  let base=null;
  const abrir=()=> base || (base=new Promise((ok,mal)=>{ const r=indexedDB.open("dinaFotos",1);
    r.onupgradeneeded=()=>r.result.createObjectStore("fotos",{keyPath:"id",autoIncrement:true}).createIndex("texto","texto");
    r.onsuccess=()=>ok(r.result); r.onerror=()=>mal(r.error); }));
  const op=(modo,fn)=>abrir().then(d=>new Promise((ok,mal)=>{ const q=fn(d.transaction("fotos",modo).objectStore("fotos")); q.onsuccess=()=>ok(q.result); q.onerror=()=>mal(q.error); }));
  return { de:t=>op("readonly",s=>s.index("texto").getAll(t)), agregar:(t,blob)=>op("readwrite",s=>s.add({texto:t,blob,f:Date.now()})), borrar:id=>op("readwrite",s=>s.delete(id)) };
})();

/* ---------- resumen ---------- */
function resumen(){
  pararReloj(); P=null;
  let h = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver al menú">←</button><h2>Resumen</h2>${AA_BTN}</div>`;
  M.resumen.forEach(g=>{
    const t = g.tema ? TEMAS[g.tema] : null;
    h += `<div class="nivel">${t?`<span class="tema" style="--tc:${t.c}">${t.nom}</span>`:F(g.titulo)}</div>`;
    g.notas.forEach(n=> h += `<div class="nota-res${n.ojo?" ojo":""}">${n.t?`<h3>${n.ojo?"⚠️ ":""}${F(n.t)}</h3>`:""}${n.d?`<p>${F(n.d)}</p>`:""}${n.html||""}</div>`);
  });
  if(window.EJEMPLOS) h += `<button class="btn mix" id="dinaej" style="margin-top:14px"><span class="nom">🐾 Ejemplos con Dina</span></button>`;
  app.innerHTML = h; window.scrollTo(0,0);
  $("#volver").onclick=menu;
  if($("#dinaej")) $("#dinaej").onclick=()=>listaDina();
}

/* ---------- ejemplos animados (window.EJEMPLOS) ---------- */
function listaDina(){
  pararReloj(); P=null;
  app.innerHTML = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver al menú">←</button><h2>Ejemplos con Dina</h2>${AA_BTN}</div>
    <p class="ayuda" style="text-align:left;margin:4px 0 8px">Primero adiviná qué va a pasar. Después tocá ▶.</p>`
    + window.EJEMPLOS.map((e,i)=>`<button class="ej-item" data-d="${i}"><span class="n">${i+1}</span><span class="t">${e.titulo}<br><small>${e.tema}</small></span><span class="st">›</span></button>`).join("");
  window.scrollTo(0,0);
  $("#volver").onclick=menu;
  app.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>verDina(+b.dataset.d));
}
/* ejemplos paso a paso (sin movimiento): cada paso es [escena, explicación] */
function verPasos(n){
  const e=window.EJEMPLOS[n]; let i=0;
  app.innerHTML = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver a los ejemplos">←</button><h2>Ejemplos con Dina</h2>${AA_BTN}</div>
    <div class="tarjeta"><h3 style="margin:0 0 6px">${e.titulo}</h3><p class="enun" style="margin-top:0">${F(e.historia)}</p>
    <div id="esc" style="min-height:120px;margin:10px 0;padding:10px;border-radius:14px;background:#e8f5ff;color:#4a2a3f"></div>
    <div class="papel" id="dice" style="white-space:pre-line"></div>
    <div class="chips"><button class="chip" id="atras">← Antes</button><button class="chip" id="paso">Ver el paso ▶</button></div>
    <div class="nota-res ojo"><p>⚠️ ${F(e.ojo)}</p></div>
    <p class="enun">📚 Tema: <b>${TEMAS[e.k].nom}</b> · ${e.tema}</p>
    <div class="chips"><button class="chip" id="practica">🎯 Practicar este tema</button></div>
    <button class="sig" id="sigue">${n+1<window.EJEMPLOS.length?"Siguiente ejemplo":"Volver a la lista"}</button></div>`;
  window.scrollTo(0,0);
  const pintar=()=>{
    $("#esc").innerHTML=e.pasos[i][0]; $("#dice").innerHTML=F(e.pasos[i][1]);
    $("#atras").disabled=!i; $("#atras").style.opacity=i?1:.4;
    $("#paso").textContent = i+1<e.pasos.length ? `Ver el paso ▶ (${i+1}/${e.pasos.length})` : "↻ De nuevo";
  };
  $("#paso").onclick=()=>{ i=(i+1)%e.pasos.length; pintar(); };
  $("#atras").onclick=()=>{ if(i){ i--; pintar(); } };
  $("#volver").onclick=listaDina;
  $("#practica").onclick=()=>{ audio(); empezar(e.k); };
  $("#sigue").onclick=()=>{ n+1<window.EJEMPLOS.length ? verDina(n+1) : listaDina(); };
  pintar();
}
function verDina(n){
  if(window.EJEMPLOS[n].pasos) return verPasos(n);
  const e=window.EJEMPLOS[n], V=!!e.vertical, [x0,x1]=e.x;
  const pos = s => 8 + 80*(s-x0)/(x1-x0);                    // % dentro del escenario
  const carril = i => V ? "" : `bottom:${e.actores.length>1 ? [66,12][i] : 12}px`;
  const figura = o => o.emoji ? `<span style="font-size:34px;line-height:1">${o.emoji}</span>` : `<img src="${A}${o.img}.webp" alt="${o.nom||""}" style="height:${o.img==="frutilla"||o.img==="pancito"?30:44}px;display:block">`;
  const lugar = (s,i) => V ? `left:${i<0?70:40}%;bottom:${pos(s)}%;transform:translate(-50%,0)` : `left:${pos(s)}%;${i<0?"bottom:12px":carril(i)};transform:translateX(-50%)`;
  const gr = M.material && M.material.grupos.find(g=>g.titulo.startsWith(e.g));
  const rango = gr ? gr.items[0].n+" al "+gr.items[gr.items.length-1].n : "";
  const num = x => String(Math.round(x*10)/10).replace("-","−").replace(".",",");
  const marcas = [0,.25,.5,.75,1].map(k=>{ const s=x0+(x1-x0)*k; return `<span style="position:absolute;white-space:nowrap;font-size:11px;font-weight:700;${V?`left:6px;bottom:${pos(s)}%`:`bottom:-18px;left:${pos(s)}%;transform:translateX(-50%)`}">${num(s)} m</span>`; }).join("");
  const P2=!!e.plano;                                        // vista desde arriba (arroyo)
  const enY = y => 6 + 68*y/20;
  // gráficos s-t y v-t: los mismos s(t) y v(t) de la animación
  const COL=["#1c7ed6","#d6336c"];
  const grafico=(cual,nombre,uni)=>{
    const N=240, W=300, H=112, ts=[...Array(N+1).keys()].map(i=>e.T*i/N);
    const vals=e.actores.flatMap(a=>ts.map(t=>a[cual](t))), lo=Math.min(0,...vals), hi=Math.max(0,...vals), r=(hi-lo)||1;
    const X=t=>34+(W-44)*t/e.T, Y=v=>10+(H-30)*(hi-v)/r;
    const linea=(a,hasta)=>{ let d="", ant=null; ts.filter(t=>t<=hasta+1e-9).concat(hasta).forEach(t=>{ const v=a[cual](t); d+=(ant===null||Math.abs(v-ant)>r/6?"M":"L")+X(t).toFixed(1)+" "+Y(v).toFixed(1); ant=v; }); return d; };
    const tx=(x,y,s,an)=>`<text x="${x}" y="${y}" font-size="11" font-weight="700" text-anchor="${an}" fill="#4a2a3f">${s}</text>`;
    return {cual, html:`<svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;background:#fff;border-radius:12px;margin-bottom:6px" role="img" aria-label="Gráfico ${nombre}">
      <line x1="34" y1="${Y(0)}" x2="${W-8}" y2="${Y(0)}" stroke="#4a2a3f" stroke-width="1"/><line x1="34" y1="8" x2="34" y2="${H-18}" stroke="#4a2a3f" stroke-width="1"/>
      ${tx(30,Y(hi)+4,num(hi),"end")}${lo<0?tx(30,Y(lo)+4,num(lo),"end"):""}${tx(30,Y(0)+4,"0","end")}${tx(W-8,H-4,num(e.T)+" s","end")}${tx(40,H-4,nombre+" ("+uni+")","start")}
      ${e.actores.map((a,i)=>`<path data-l="${i}" fill="none" stroke="${COL[i]}" stroke-width="3" stroke-linecap="round"/><circle data-p="${i}" r="4" fill="${COL[i]}"/>`).join("")}</svg>`,
      pintar(svg,t){ e.actores.forEach((a,i)=>{ svg.querySelector(`[data-l="${i}"]`).setAttribute("d",linea(a,t)); const p=svg.querySelector(`[data-p="${i}"]`); p.setAttribute("cx",X(t)); p.setAttribute("cy",Y(a[cual](t))); }); }};
  };
  const graficos = P2 ? [] : [grafico("s","s - t","m"), grafico("v","v - t","m/s")];
  app.innerHTML = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver a los ejemplos">←</button><h2>Ejemplos con Dina</h2>${AA_BTN}</div>
  <div class="tarjeta"><h3 style="margin:0 0 6px">${e.titulo}</h3><p class="enun" style="margin-top:0">${F(e.historia)}</p>
    <div id="esc" style="position:relative;height:${V?300:P2?220:e.actores.length>1?140:90}px;margin:10px 0 24px;border-radius:14px;background:${P2?"#bfe4ff":"#e8f5ff"};${V?"border-bottom:6px solid #7cc36b":"border-bottom:6px solid #7cc36b"};color:#4a2a3f">
      ${marcas}<div id="huellas"></div>
      ${(e.cosas||[]).map(c=>`<div data-cosa="${c.img||""}" style="position:absolute;width:max-content;${P2?`left:${pos(c.s)}%;bottom:${enY(c.y)}%;transform:translateX(-50%)`:lugar(c.s,-1)}">${figura(c)}</div>`).join("")}
      ${e.actores.map((a,i)=>`<div class="actor" style="position:absolute;width:max-content;z-index:2;${lugar(a.s(0),i)}">${figura(a)}</div>`).join("")}
    </div>
    ${graficos.length?`<p class="ayuda" style="text-align:left;margin:0 0 4px">📈 El gráfico se dibuja mientras se mueve</p>`+graficos.map(g=>g.html).join(""):""}
    <p id="datos" style="margin:0 0 8px;font-weight:700;line-height:1.6"></p>
    <input id="rango" type="range" min="0" max="${e.T}" step="0.01" value="0" aria-label="Tiempo" style="width:100%">
    <div class="chips"><button class="chip" id="play">▶ Ver</button><button class="chip" id="otra">↻ De nuevo</button></div>
    <div class="papel" id="dice" style="margin-top:10px"></div>
    <p class="enun">${F(e.formula)}</p>
    <div class="nota-res ojo"><p>⚠️ ${F(e.ojo)}</p></div>
    <p class="enun" style="margin-bottom:4px">📚 Tema: ${e.k?`<b>${TEMAS[e.k].nom}</b> · `:""}${e.tema}${rango?`<br>En el libro: ejercicios ${rango}`:""}</p>
    <div class="chips">${e.k?`<button class="chip" id="practica">🎯 Practicar este tema</button>`:""}${rango?`<button class="chip" id="libro">📝 Ver ejercicios</button>`:""}</div>
    <button class="sig" id="sigue">${n+1<window.EJEMPLOS.length?"Siguiente ejemplo":"Volver a la lista"}</button></div>`;
  window.scrollTo(0,0);
  let t=0, andando=false, antes=0;
  const caja=$("#esc"), actores=[...caja.querySelectorAll(".actor")];
  const pintar=()=>{
    let huellas="";
    e.actores.forEach((a,i)=>{
      const s=a.s(t), v=a.v(t);
      actores[i].style[V?"bottom":"left"]=pos(s)+"%";
      if(P2) actores[i].style.bottom=enY(4*t)+"%";
      const im=actores[i].querySelector("img"); if(im && !V) im.style.transform = v<0 ? "scaleX(-1)" : "";
      if(e.come && im && a.nom==="Dina"){ const come = t>=e.T; im.src = A+(come && e.come==="torta" ? "dina" : a.img)+".webp"; im.style.height = come && e.come==="torta" ? "70px" : "44px";
        const premio=caja.querySelector(`[data-cosa="${e.come}"]`); if(premio) premio.style.visibility = come ? "hidden" : ""; }
      for(let k=0;k<=Math.floor(t+1e-6);k++) huellas+=`<i style="position:absolute;width:8px;height:8px;border-radius:50%;background:${i?"#d6336c":"#1c7ed6"};${P2?`left:${pos(a.s(k))}%;bottom:${enY(4*k)}%;margin-left:-4px`:V?`left:55%;bottom:${pos(a.s(k))}%`:`left:${pos(a.s(k))}%;bottom:${e.actores.length>1?[60,6][i]:4}px;margin-left:-4px`}"></i>`;
    });
    $("#huellas").innerHTML=huellas + (e.duerme && t<e.duerme ? `<span style="position:absolute;left:14%;bottom:45px;font-size:24px">💤</span>` : "");
    caja.parentNode.querySelectorAll("svg[role=img]").forEach((svg,j)=>graficos[j].pintar(svg,t));
    $("#datos").innerHTML=`⏱ t = ${num(t)} s<br>`+(P2 ? `Cruzó: ${num(4*t)} m · La corriente la llevó: ${num(3*t)} m<br>Recorrió: ${num(5*t)} m a 5 m/s`
      : e.actores.map(a=>`${a.nom}: s = ${num(a.s(t))} m · v = ${num(a.v(t))} m/s`).join("<br>"));
    $("#dice").innerHTML=F(e.momentos.filter(m=>t>=m[0]-1e-6).pop()[1]);
    $("#rango").value=t;
  };
  const parar=()=>{ andando=false; $("#play") && ($("#play").textContent="▶ Ver"); };
  const paso=ahora=>{
    if(!andando || !caja.isConnected) return;
    t=Math.min(e.T, t+(ahora-antes)/1000/(e.lento||1)); antes=ahora; pintar();
    if(t>=e.T) parar(); else requestAnimationFrame(paso);
  };
  $("#play").onclick=()=>{
    if(andando) return parar();
    if(t>=e.T) t=0;
    andando=true; $("#play").textContent="⏸ Pausa"; antes=performance.now(); requestAnimationFrame(paso);
  };
  $("#otra").onclick=()=>{ parar(); t=0; pintar(); };
  $("#rango").oninput=ev=>{ parar(); t=+ev.target.value; pintar(); };
  $("#volver").onclick=()=>{ parar(); listaDina(); };
  if($("#practica")) $("#practica").onclick=()=>{ parar(); audio(); empezar(e.k); };
  if($("#libro")) $("#libro").onclick=()=>{ parar(); listaMaterial(0);
    const t=[...app.querySelectorAll(".nivel")].find(x=>x.textContent.startsWith(e.g)); if(t) t.scrollIntoView(); };
  $("#sigue").onclick=()=>{ parar(); n+1<window.EJEMPLOS.length ? verDina(n+1) : listaDina(); };
  pintar();
}

/* ---------- ejercicios fijos del material ----------
   M.material: {titulo, sub, grupos:[{titulo, items:[{id, q, r}]}]}   se marcan en datos.ej como "mat-<id>" */
function listaMaterial(y){
  pararReloj(); P=null;
  let h = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver al menú">←</button><h2>${M.material.titulo}</h2>${AA_BTN}</div>
    <p class="ayuda" style="text-align:left;margin:4px 0 0">Primero resolvé en el cuaderno. Después mirá la respuesta.</p>`;
  const its=[];
  // temas que ya se dieron en clase (datos.clase[titulo] = {v, f}): van primero
  const visto = g => !!(M.material.marcarClase && datos.clase && datos.clase[g.titulo] && datos.clase[g.titulo].v);
  const grupos = [...M.material.grupos].sort((a,b)=>visto(b)-visto(a));
  grupos.forEach(g=>{ h+=`<div class="nivel">${F(g.titulo)}</div>`;
    if(M.material.marcarClase) h+=`<button class="chip" data-clase="${M.material.grupos.indexOf(g)}" aria-pressed="${visto(g)}" style="margin-bottom:8px">${visto(g)?"✓ Ya lo dimos en clase":"Ya lo dimos en clase"}</button>`;
    g.items.forEach(x=>{ const st=datos.ej["mat-"+x.id];
      h+=`<button class="ej-item" data-i="${its.length}"><span class="n">${x.n||its.length+1}</span><span class="t">${F(x.q.split("\n")[0])}</span><span class="st">${st?ICONO[st]:"›"}</span></button>`; its.push(x); }); });
  app.innerHTML = h; window.scrollTo(0,y||0);
  $("#volver").onclick=menu;
  app.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>verMaterial(its[+b.dataset.i], window.scrollY));
  app.querySelectorAll("[data-clase]").forEach(b=>b.onclick=()=>{
    const g=M.material.grupos[+b.dataset.clase], v=!visto(g);
    datos.clase=Object.assign({}, datos.clase, {[g.titulo]:{v, f:Date.now()}}); guardar(true);
    listaMaterial(0);
    const nuevo=app.querySelector(`[data-clase="${b.dataset.clase}"]`); if(nuevo) nuevo.scrollIntoView({block:"center"});
  });
}
function verMaterial(x,y){
  app.innerHTML = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver a la lista">←</button><h2>${M.material.titulo}</h2>${AA_BTN}</div>
    <div class="tarjeta"><p class="enun" style="margin-top:0">${F(x.q)}</p>${x.fig||""}<div class="papel">📝 Resolvé en el cuaderno.</div>
      <div class="pasos" id="pasos"></div><button class="sig" id="mas">Ver la respuesta</button><div id="fin"></div></div>`;
  window.scrollTo(0,0);
  $("#volver").onclick=()=>listaMaterial(y);
  $("#mas").onclick=()=>{
    $("#pasos").innerHTML=`<div class="paso final"><b>Respuesta</b>${F(x.r)}${x.rfig||""}</div>`; $("#mas").hidden=true;
    $("#fin").innerHTML=`<p class="preg" style="font-size:17px">¿Pudiste resolver?</p><div class="tal">
      <button data-r="si">✅ Sí</button><button data-r="masomenos">🟡 Más o menos</button><button data-r="no">❌ No</button></div>`;
    $("#fin").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{
      const r=b.dataset.r, id="mat-"+x.id; datos.ej[id]=r; if(window.Nube) Nube.ejercicio(datos, {f:Date.now(), id, nom:M.material.titulo, r}); guardar(true);
      anotar({tipo:"ejercicio", id, nivel:conMateria(M.material.titulo), ejercicio:x.q.split("\n")[0], resultado:{si:"Sí",masomenos:"Más o menos",no:"No"}[r], enunciado:x.q, respuesta:x.r});
      if(r==="si") sBien();
      $("#fin").innerHTML=`<p class="anotado">${r==="si"?"¡Muy bien! ":""}Anotado ${ICONO[r]}</p>`;
    });
  };
}

/* ---------- ejercicios generados (cruzamientos, etc.) ---------- */
const ICONO = {si:"✅", masomenos:"🟡", no:"❌"};
function listaEj(){
  pararReloj(); P=null; pararSim();
  let h = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver al menú">←</button><h2>${M.ejercicios.titulo}</h2>${AA_BTN}</div>
    <p class="ayuda" style="text-align:left;margin:4px 0 0">${M.ejercicios.ayuda}</p>
    <button class="btn dado" id="sorpresa"><span class="nom">🎲 Ejercicio sorpresa<small>cualquier tipo, siempre distinto</small></span></button>
    <div class="nivel">Elegí el tipo</div>`;
  TIPOS.forEach((t,i)=>{ const st=datos.ej[t.id];
    h += `<button class="ej-item" data-i="${i}"><span class="n">${i+1}</span><span class="t">${F(t.nom)}<br><small style="color:var(--tinta-suave)">${F(t.sub)}</small></span><span class="st">${st?ICONO[st]:""}</span></button>`; });
  app.innerHTML = h; window.scrollTo(0,0);
  $("#volver").onclick=menu;
  $("#sorpresa").onclick=()=>verEj(Math.floor(Math.random()*TIPOS.length));
  app.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>verEj(+b.dataset.i));
}
function verEj(i){
  const tipo=TIPOS[i], e=tipo.gen(); let vistos=0;
  app.innerHTML = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver a la lista">←</button><h2>${F(tipo.nom)} 🎲</h2>${AA_BTN}</div>
    <div class="tarjeta"><span class="tema" style="--tc:var(--tinta)">${F(e.t)}</span>
      <p class="enun">${F(e.q)}</p>${fig(e)}
      <div class="papel">📝 ${M.ejercicios.papel||"Primero resolvé en el cuaderno."}</div>
      <div class="pasos" id="pasos"></div>
      <button class="sig" id="mas">Ver el primer paso</button>
      <div id="fin"></div></div>
    <button class="btn dado" id="otraVez"><span class="nom">🎲 Otro del mismo tipo</span></button>`;
  window.scrollTo(0,0);
  $("#volver").onclick=listaEj;
  $("#otraVez").onclick=()=>verEj(i);
  const mas=$("#mas");
  mas.onclick=()=>{
    const cont=$("#pasos");
    if(vistos<e.p.length){ const [et,tx]=e.p[vistos++]; cont.insertAdjacentHTML("beforeend",`<div class="paso"><b>${F(et)}</b>${T(tx)}</div>`);
      mas.textContent = vistos<e.p.length ? "Ver el siguiente paso" : "Ver la respuesta"; }
    else{
      cont.insertAdjacentHTML("beforeend",`<div class="paso final"><b>Respuesta</b>${T(e.r)}</div>`); mas.hidden=true;
      $("#fin").innerHTML=`<p class="preg" style="font-size:17px">¿Pudiste resolver?</p><div class="tal">
        <button data-r="si">✅ Sí</button><button data-r="masomenos">🟡 Más o menos</button><button data-r="no">❌ No</button></div>`;
      $("#fin").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{
        const r=b.dataset.r; datos.ej[tipo.id]=r; if(window.Nube) Nube.ejercicio(datos, {f:Date.now(), id:tipo.id, nom:tipo.nom, r}); guardar(true);
        anotar({tipo:"ejercicio", id:tipo.id+"*", nivel:conMateria(M.ejercicios.titulo), ejercicio:tipo.nom, resultado:{si:"Sí",masomenos:"Más o menos",no:"No"}[r], enunciado:e.q, respuesta:textoPlano(e.r)});
        if(r==="si") sBien();
        $("#fin").innerHTML=`<p class="anotado">${r==="si"?"¡Muy bien! ":""}Anotado ${ICONO[r]}</p>`;
      });
    }
    mas.scrollIntoView({behavior:"smooth",block:"nearest"});
  };
}
function textoPlano(x){ if(x && typeof x==="object"){ const d=document.createElement("div"); d.innerHTML=x.html; return d.textContent.replace(/\s+/g," ").trim(); } return String(x); }

/* =====================  SIMULACRO DE EXAMEN  =====================
   Con problemas: teoría (porTema por tema, 5 puntos c/u = 40) + 3 problemas (20 c/u = 60).
   Sin problemas: total preguntas que suman 100. */
let S=null, simTick=0;
function pararSim(){ clearInterval(simTick); simTick=0; }
function simulacro(){
  pararReloj(); P=null; pararSim(); S=null;
  const opciones = M.simMinutos || (conProblemas?[40,60,90]:[20,30,45]);
  const min = opciones.includes(datos.simMin) ? datos.simMin : opciones[1];
  const nT = conProblemas ? SIM.porTema*claves.length : SIM.total;
  const ptsT = conProblemas ? 40/nT : 100/nT;
  const hechos = (datos.simulacros||[]).slice(-3).reverse();
  app.innerHTML = `<div class="cab-ej"><button class="redondo" id="volver" aria-label="Volver al menú">←</button><h2>Simulacro de examen</h2>${AA_BTN}</div>
    <div class="tarjeta">
      <p class="enun" style="margin-top:0">Como un examen de verdad: sin explicaciones hasta el final.</p>
      <ol class="metodo" style="box-shadow:none;background:var(--crema);margin-top:10px">
        <li><b>Teoría:</b> ${nT} preguntas de opción múltiple (${F(String(+ptsT.toFixed(2)).replace(".",","))} puntos cada una).</li>
        ${conProblemas?`<li><b>Problemas:</b> ${SIM.problemas.length} para resolver en el cuaderno (20 puntos cada uno).</li>
        <li><b>Corrección:</b> la teoría se corrige sola. Los problemas los corregís vos, comparando con la solución.</li>`
        :`<li><b>Corrección:</b> se corrige sola al final, con la explicación de cada una.</li>`}</ol>
      <p class="sub-t">Tiempo total</p>
      <div class="chips" role="group" aria-label="Tiempo total">${opciones.map(m=>`<button class="chip" data-min="${m}" aria-pressed="${m===min}">${m} minutos</button>`).join("")}</div>
      ${conProblemas?`<p class="papel">📝 Tené a mano el cuaderno${M.calculadora?", la calculadora y la tabla periódica":""}.</p>`:""}
      <button class="sig" id="empezarSim">Empezar el simulacro</button>
    </div>
    ${hechos.length?`<div class="temas"><h3>Últimos simulacros</h3>${hechos.map(x=>`<div class="fila" style="--tc:var(--rosa)"><span>${new Date(x.f).toLocaleDateString("es-PY",{day:"numeric",month:"short"})}</span><span>${x.pct} / 100</span><div class="barra"><i style="width:${x.pct}%"></i></div></div>`).join("")}</div>`:""}`;
  window.scrollTo(0,0);
  $("#volver").onclick=menu;
  app.querySelectorAll("[data-min]").forEach(b=>b.onclick=()=>{ datos.simMin=+b.dataset.min; guardar(); simulacro(); });
  $("#empezarSim").onclick=()=>{
    const qs = conProblemas ? mezclar(claves.flatMap(k=>elegir(BANCO.filter(p=>p.b===k),SIM.porTema))) : mezclar(repartir(SIM.total));
    const teoria = qs.map(p=>({p, ops:mezclar(p.o.map((txt,k)=>({txt,bien:k===0}))), elegida:-1}));
    const probs = conProblemas ? SIM.problemas.map(x=>{ const id=Array.isArray(x)?x[Math.floor(Math.random()*x.length)]:x; const t=TIPOS.find(y=>y.id===id); return {...t.gen(), nom:t.nom}; }) : [];
    S = {fin: Date.now()+min*60000, inicio: Date.now(), min, teoria, probs, ptsT, parte:"t", i:0, notas:[]};
    simTick = setInterval(crono,1000);
    simPantalla();
  };
}
function crono(){
  if(!S) return pararSim();
  const resta=Math.max(0,S.fin-Date.now()), el=document.getElementById("crono");
  if(el){ const m=Math.floor(resta/60000), s=Math.floor(resta/1000)%60; el.textContent=`⏱ ${m}:${String(s).padStart(2,"0")}`; el.classList.toggle("poco",resta<5*60000); }
  if(resta<=0 && (S.parte==="t"||S.parte==="p")){ pararSim(); S.seAcabo=true; corregirTeoria(); }
}
const cabSim = ()=>`<div class="cab-ej sim"><button class="redondo" id="salirSim" aria-label="Salir del simulacro">✕</button><span class="crono" id="crono">⏱</span>${AA_BTN}</div>`;
function salirConfirmando(){
  const b=$("#salirSim");
  b.onclick=()=>{ if(b.dataset.ok){ pararSim(); S=null; menu(); return; } b.dataset.ok=1; b.textContent="¿Salir?"; b.classList.add("ancho"); setTimeout(()=>{ if(b.isConnected){ delete b.dataset.ok; b.textContent="✕"; b.classList.remove("ancho"); } },3000); };
}
function contarTiempo(){ if(S && S.parte==="t" && S.tEntra){ const it=S.teoria[S.i]; it.seg=(it.seg||0)+(Date.now()-S.tEntra)/1000; } if(S) S.tEntra=Date.now(); }
function simPantalla(){
  if(S.parte==="t"){
    const it=S.teoria[S.i], t=TEMAS[it.p.b], n=S.teoria.length, ult=S.i+1>=n;
    app.innerHTML = cabSim()+`<div class="puntitos">${S.teoria.map((x,k)=>`<i class="${x.elegida>=0?"ok":""} ${k===S.i?"ya":""}"></i>`).join("")}</div>
      <div class="tarjeta"><span class="tema" style="--tc:${t.c}">Teoría · ${S.i+1} de ${n}</span>
        <p class="preg">${F(it.p.q)}</p>${ayudaEs(it.p)}${fig(it.p)}
        <div class="opciones">${it.ops.map((o,k)=>`<button class="op ${k===it.elegida?"elegida":""}" data-k="${k}"><b>${"ABCD"[k]}</b><span>${F(o.txt)}</span></button>`).join("")}</div>
        <div class="nav">${S.i>0?`<button class="chip" id="ant">← Anterior</button>`:"<span></span>"}
          <button class="sig" id="sigS">${!ult?"Siguiente →":S.probs.length?"Pasar a los problemas →":"Terminar y corregir"}</button></div></div>`;
    app.querySelectorAll(".op").forEach(b=>b.onclick=()=>{ it.elegida=+b.dataset.k; contarTiempo(); simPantalla(); });
    if($("#ant")) $("#ant").onclick=()=>{ contarTiempo(); S.i--; simPantalla(); };
    $("#sigS").onclick=()=>{ contarTiempo(); if(!ult) S.i++; else if(S.probs.length){ S.parte="p"; S.i=0; } else { pararSim(); corregirTeoria(); return; } simPantalla(); };
  }else if(S.parte==="p"){
    const e=S.probs[S.i], n=S.probs.length;
    app.innerHTML = cabSim()+`<div class="tarjeta"><span class="tema" style="--tc:var(--tinta)">Problema ${S.i+1} de ${n} · ${F(e.nom)}</span>
        <p class="enun">${F(e.q)}</p>${fig(e)}
        <div class="papel">📝 Resolvé en el cuaderno, con todos los pasos.</div>
        <div class="nav"><button class="chip" id="ant">← ${S.i>0?"Anterior":"Volver a la teoría"}</button>
          <button class="sig" id="sigS">${S.i+1<n?"Siguiente problema →":"Terminar y corregir"}</button></div></div>`;
    $("#ant").onclick=()=>{ if(S.i>0) S.i--; else { S.parte="t"; S.i=S.teoria.length-1; } simPantalla(); };
    $("#sigS").onclick=()=>{ if(S.i+1<n){ S.i++; simPantalla(); } else { pararSim(); corregirTeoria(); } };
  }
  salirConfirmando(); crono(); window.scrollTo(0,0);
}
const pts = x => String(+x.toFixed(1)).replace(".",",");
function corregirTeoria(){
  contarTiempo(); S.usado=Math.round((Date.now()-S.inicio)/60000);
  S.parte="c";
  const ok=S.teoria.filter(x=>x.elegida>=0 && x.ops[x.elegida].bien).length;
  S.okT=ok;
  S.teoria.forEach(x=>marcarVista(x.p, x.elegida>=0 && x.ops[x.elegida].bien, x.seg)); guardar();
  const maxT = S.probs.length ? 40 : 100;
  app.innerHTML = `<div class="cab-ej"><span></span><h2>Corrección</h2>${AA_BTN}</div>
    ${S.seAcabo?`<p class="aviso">⏱ Se terminó el tiempo. Corregimos lo que hiciste.</p>`:""}
    <div class="tarjeta"><span class="tema" style="--tc:var(--rosa-osc)">Teoría</span>
      <p class="preg">${ok} de ${S.teoria.length} bien → ${pts(ok*S.ptsT)} de ${maxT} puntos</p></div>
    <div class="falladas">${S.teoria.map(x=>{ const bien=x.elegida>=0&&x.ops[x.elegida].bien;
      return `<div class="falla ${bien?"bienc":""}"><div class="q">${bien?"✅":"❌"} ${F(x.p.q)}</div>
        ${bien?"":`<div class="tu">Elegiste: ${x.elegida>=0?F(x.ops[x.elegida].txt):"(sin responder)"}</div><div class="r">✓ ${F(x.p.o[0])}</div><div class="e">${F(x.p.e)} · 📖 ${x.p.s}</div>`}</div>`; }).join("")}</div>
    <div class="acciones"><button class="sig" id="aProb">${S.probs.length?"Corregir los problemas →":"Ver la nota →"}</button></div>`;
  window.scrollTo(0,0);
  anotar({tipo:"partida", modo:conMateria("Simulacro (teoría)"), repaso:false, aciertos:ok, total:S.teoria.length,
    respuestas:S.teoria.map(x=>({id:x.p.id, tema:TEMAS[x.p.b].nom, pregunta:x.p.q, bien:x.elegida>=0&&x.ops[x.elegida].bien,
      elegida:x.elegida>=0?x.ops[x.elegida].txt:"(sin responder)", correcta:x.p.o[0], seg:Math.round(x.seg||0)}))});
  $("#aProb").onclick=()=>{ S.i=0; if(S.probs.length) corregirProblema(); else notaFinal(); };
}
function corregirProblema(){
  const e=S.probs[S.i], n=S.probs.length;
  app.innerHTML = `<div class="cab-ej"><span></span><h2>Problema ${S.i+1} de ${n}</h2>${AA_BTN}</div>
    <div class="tarjeta"><span class="tema" style="--tc:var(--tinta)">${F(e.t)}</span>
      <p class="enun">${F(e.q)}</p>${fig(e)}
      <div class="pasos">${e.p.map(([et,tx])=>`<div class="paso"><b>${F(et)}</b>${T(tx)}</div>`).join("")}<div class="paso final"><b>Respuesta</b>${T(e.r)}</div></div>
      <p class="preg" style="font-size:17px">Comparalo con tu cuaderno. ¿Cómo te salió?</p>
      <div class="tal"><button data-n="20">✅ Bien<br><small>20 puntos</small></button><button data-n="10">🟡 A medias<br><small>10 puntos</small></button><button data-n="0">❌ Mal<br><small>0 puntos</small></button></div>
      <p class="ayuda" style="text-align:left;margin-top:8px">"A medias": ${M.ejercicios.aMedias||"el planteo estaba bien pero hubo un error en el camino."}</p></div>`;
  window.scrollTo(0,0);
  app.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{
    const p=+b.dataset.n; S.notas[S.i]=p;
    anotar({tipo:"ejercicio", id:"sim*", nivel:conMateria("Simulacro"), ejercicio:e.nom, resultado:p===20?"Bien":p===10?"A medias":"Mal", enunciado:e.q, respuesta:textoPlano(e.r)});
    if(S.i+1<n){ S.i++; corregirProblema(); } else notaFinal();
  });
}
function notaFinal(){
  const pT=Math.round(S.okT*S.ptsT), pP=S.notas.reduce((a,b)=>a+b,0), pct=Math.min(100,pT+pP);
  const maxT = S.probs.length ? 40 : 100;
  guardarSim(S, pct, Math.min(40,pT), S.probs.map(e=>e.nom));
  anotar({tipo:"simulacro", nota:pct, teoria:`${S.okT} de ${S.teoria.length}`, puntosTeoria:Math.min(40,pT),
    problemas:S.probs.map((e,k)=>({ejercicio:e.nom, puntos:S.notas[k]})), minutos:S.min, usados:S.usado, seAcabo:!!S.seAcabo});
  const tit = pct>=80?"¡Muy bien preparada!":pct>=60?"¡Vas bien!":"Todavía falta un poco";
  const msj = pct>=80?"Seguí repasando con la prueba mezclada para no perder el ritmo."
    : pct>=60?"Repasá las preguntas que fallaste y leé otra vez el resumen de esos temas."
    : "Volvé a los temas con menos frutillas y leé el resumen. Después hacé otro simulacro.";
  app.innerHTML = `<div class="top"><span></span>${AA_BTN}</div>
    <div class="res-cab"><img src="${A}${pct>=60?"sofi":"dina"}.webp" alt=""><h2>${tit}</h2>
      <div class="nota">${pct} de 100 puntos</div><p>${msj}</p></div>
    <div class="temas"><h3>Detalle</h3>
      <div class="fila" style="--tc:var(--b1)"><span>Teoría (${S.okT} de ${S.teoria.length})</span><span>${pT} / ${maxT}</span><div class="barra"><i style="width:${pT/maxT*100}%"></i></div></div>
      ${S.probs.map((e,k)=>`<div class="fila" style="--tc:var(--b3)"><span>Problema ${k+1}: ${F(e.nom)}</span><span>${S.notas[k]} / 20</span><div class="barra"><i style="width:${S.notas[k]/20*100}%"></i></div></div>`).join("")}
    </div>
    <div class="acciones"><button class="sig" id="otroSim">Hacer otro simulacro</button>
      <button class="btn mix" id="volver" style="justify-content:center"><span class="nom" style="text-align:center;flex:none">Menú</span></button></div>`;
  window.scrollTo(0,0);
  if(pct>=60) sBien();
  S=null;
  $("#otroSim").onclick=simulacro; $("#volver").onclick=menu;
}

/* ---------- teclado ---------- */
document.addEventListener("keydown",e=>{
  if(!P || !$("#tarj") || document.querySelector(".hoja")) return;
  const k="1234abcd".indexOf(e.key.toLowerCase());
  if(k>=0 && !P.listo){ if(k%4 < P.ops.length) responder(k%4); }
  else if((e.key==="Enter"||e.key===" ") && P.listo && $("#sig")){ e.preventDefault(); $("#sig").click(); }
});
/* ---------- panel de letra y tamaño ---------- */
function abrirLetras(){
  if(document.querySelector(".hoja")) return;
  Object.keys(LETRAS).forEach(cargarLetra);
  const enJuego = P && !P.listo && datos.apuro && document.getElementById("dina");
  if(enJuego){ P.pausa = (P.f||0)*DURA; pararReloj(); }
  const hoja=document.createElement("div"); hoja.className="hoja";
  const pintar=()=>{
    const pct=Math.round(datos.escala*100);
    hoja.innerHTML=`<div class="panel" role="dialog" aria-modal="true" aria-label="Letra y tamaño">
      <div class="fila-cab"><h2>Letra y tamaño</h2><button class="redondo" id="cerrarL" aria-label="Cerrar">✕</button></div>
      ${enJuego?`<p class="sub" style="margin-top:0">⏸ El reloj está en pausa mientras elegís.</p>`:""}
      <div class="sub">Letra</div>
      <div class="letras">${Object.entries(LETRAS).map(([k,l])=>`<button class="letra" data-l="${k}" aria-pressed="${k===datos.letra}" style="font-family:'${l.f}',Verdana,sans-serif">
        <span class="ln">${l.nom}</span><span class="lm">${F(M.muestraCorta||"Aa Bb 1992")}</span><span class="lf">${l.f}</span></button>`).join("")}</div>
      <div class="sub">Tamaño</div>
      <div class="tam"><button class="menos" id="tmenos" aria-label="Letra más chica" ${datos.escala<=ESCALAS[0]?"disabled":""}>A−</button>
        <span class="val">${pct} %</span>
        <button class="mas" id="tmas" aria-label="Letra más grande" ${datos.escala>=ESCALAS[ESCALAS.length-1]?"disabled":""}>A+</button></div>
      <div class="muestra">${F(M.muestra||"")}</div>
      <button class="sig" id="listoL">Listo</button></div>`;
    hoja.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{ datos.letra=b.dataset.l; guardar(); ponerLetra(); pintar(); });
    const mover=d=>{ const i=ESCALAS.indexOf(datos.escala)+d; if(i<0||i>=ESCALAS.length) return; datos.escala=ESCALAS[i]; guardar(); ponerLetra(); pintar(); };
    hoja.querySelector("#tmenos").onclick=()=>mover(-1);
    hoja.querySelector("#tmas").onclick=()=>mover(1);
    hoja.querySelector("#cerrarL").onclick=cerrar; hoja.querySelector("#listoL").onclick=cerrar;
  };
  const cerrar=()=>{ hoja.remove(); document.removeEventListener("keydown",esc,true); if(enJuego && P && !P.listo) arrancarReloj(); };
  const esc=e=>{ if(e.key==="Escape"){ e.stopPropagation(); cerrar(); } };
  hoja.addEventListener("click",e=>{ if(e.target===hoja) cerrar(); });
  document.addEventListener("keydown",esc,true);
  pintar(); document.body.appendChild(hoja);
}
document.addEventListener("click",e=>{ if(e.target.closest(".aa")) abrirLetras(); });

/* ---------- instalar como app ---------- */
let avisoInstalar=null;
function yaInstalada(){ return matchMedia("(display-mode: standalone)").matches || navigator.standalone===true; }
const esIos=()=>/iphone|ipad|ipod/i.test(navigator.userAgent);
addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); avisoInstalar=e; });
addEventListener("appinstalled",()=>{ avisoInstalar=null; if($("#instalar")) menu(); });
async function instalar(){
  if(avisoInstalar){ avisoInstalar.prompt(); try{ await avisoInstalar.userChoice; }catch(_){} avisoInstalar=null; menu(); }
  else{ const a=$("#ayudaInst"); a.hidden=false;
    a.innerHTML = esIos() ? "En el iPhone: tocá <b>Compartir</b> (el cuadrado con la flecha) y después <b>Agregar a pantalla de inicio</b>."
      : "Tocá el menú <b>⋮</b> de Chrome (arriba a la derecha) y elegí <b>Agregar a pantalla principal</b> → <b>Instalar</b>."; }
}
if("serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register("../sw.js",{scope:"../"}).catch(()=>{}));

/* arranque: "#falladas" abre directo el repaso de las más falladas (botón de Mi progreso) */
function arrancar(){
  const f = location.hash==="#falladas" ? masFalladas(10) : [];
  const tema = location.hash.startsWith("#tema-") ? location.hash.slice(6) : "";   // "Repasar este tema" de Mi progreso
  history.replaceState(null,"",location.pathname);
  if(TEMAS[tema]) empezar(tema);
  else if(f.length) empezar("mix", f); else menu();
}
arrancar();
reenviar();
/* copia en la nube: unir con lo que haya (por si se usó en otro teléfono o se borraron los datos) */
if(window.Nube) Nube.abrir(M.clave, ()=>datos, m=>{
  Object.assign(datos, m); Nube.meta(datos, M.nombre, TEMAS, BANCO);
  try{ localStorage.setItem(M.clave, JSON.stringify(datos)); }catch(_){}
  if(!P && !S && app.querySelector(".lista")) menu();          // si está en el menú, mostrar las frutillas nuevas
});
})();
