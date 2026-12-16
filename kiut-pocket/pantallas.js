// Pantallas de Kiut Pocket en la web. Los pasos se escriben a mano desde la app Salud.
(function () {
  const K = window.Kiut, app = document.getElementById("app"), CLAVE = "kiutpocket";
  const VERSION = 11;
  let g = K.nueva(), pantalla = "portada", pelea = null, reloj = [], publicada = null;
  try { Object.assign(g, JSON.parse(localStorage.getItem(CLAVE) || "{}")); } catch (e) {}

  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(g)); } catch (e) { avisar("No se pudo guardar. No uses navegación privada."); } };
  const luego = (f, ms) => reloj.push(setTimeout(f, ms));
  const noche = () => K.esNoche(new Date().getHours());
  const dia = (d = new Date()) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const miles = n => n.toLocaleString("de-DE");
  const $ = s => app.querySelector(s);
  let tAviso;
  function avisar(t) {
    const a = document.getElementById("aviso"); a.textContent = t; a.classList.add("ver");
    clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("ver"), 2600);
  }

  // ---------- Sonido ----------
  let audio; const sonidos = {};
  function despertar() {
    if (!audio) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      audio = new C();
      for (const n of ["toque", "ataque", "golpe", "alerta", "ganar", "perder"])
        fetch("snd/" + n + ".wav").then(r => r.arrayBuffer()).then(b => audio.decodeAudioData(b, d => sonidos[n] = d)).catch(() => {});
    }
    if (audio.state === "suspended") audio.resume();
  }
  function sonar(n) {
    despertar();
    if (!g.sonido || !audio || !sonidos[n]) return;
    const s = audio.createBufferSource(); s.buffer = sonidos[n]; s.connect(audio.destination); s.start();
  }

  // ---------- Armado común ----------
  const img = (n, pose, cls = "", extra = "") => `<img class="${cls}" src="img/${n}_${pose}.png" alt="" draggable="false" ${extra}>`;
  const barra = (parte, cls = "") => `<div class="barra ${cls}"><i style="width:${Math.round(Math.max(0, Math.min(1, parte)) * 100)}%"></i></div>`;
  const boton = (accion, texto, cls = "") => `<button class="${cls}" data-a="${accion}">${texto}</button>`;
  const NAV = [["caminar", "Caminar"], ["retos", "Retos"], ["coleccion", "Colección"], ["ajustes", "Ajustes"]];
  function pintar(nombre, html, clase = "", conNav = null) {
    reloj.forEach(clearTimeout); reloj = [];
    pantalla = nombre;
    app.innerHTML = `<div class="pant ${clase}">${html}</div>` + (conNav ? `<nav>${NAV.map(([a, t]) =>
      `<button data-a="${a}" class="${a === conNav ? "aqui" : ""}">${t}</button>`).join("")}</nav>` : "");
  }
  const pose = () => noche() ? "duerme" : K.triste(g, Date.now()) ? "triste" : g.superada ? "victoria" : "reposo";
  const animo = () => noche() ? "duerme" : K.triste(g, Date.now()) ? "triste" : K.hambre(g, Date.now()) ? "con hambre" : "contento";

  // ---------- Novedades y versión nueva ----------
  const hayNueva = () => publicada && publicada.versionCode > VERSION;
  const avisoNueva = () => hayNueva() ? boton("actualizar", "¡Versión nueva! Toca para actualizar", "chico coral") : "";
  const consultar = () => fetch("version.json?t=" + Date.now(), { cache: "no-store" })
    .then(r => r.ok ? r.json() : null).then(v => {
      if (!v) return;
      publicada = v;
      if (hayNueva() && pantalla === "portada") portada();
      else if (hayNueva() && pantalla === "caminar") caminar();
      else if (pantalla === "novedades") novedades();
    }).catch(() => {});
  function novedades() {
    if (publicada && g.vista !== VERSION) { g.vista = VERSION; guardar(); }
    pintar("novedades", `<h1>Novedades</h1>${avisoNueva()}${!publicada ? '<div class="carta">Cargando… Si no aparecen, revisa tu conexión.</div>' :
      publicada.novedades.map(n => `<div class="carta"><h3>Versión ${n.v}</h3><b>${n.titulo}</b>${n.items.map(i => `<p style="margin-top:8px">${i[0]} ${i[1]}</p>`).join("")}</div>`).join("")}
      ${boton("caminar", "¡A jugar!")}`, "", "ajustes");
  }

  // ---------- Portada ----------
  function portada() {
    pintar("portada", `<div style="flex:1"></div><div class="logo">Kiut<br>Pocket</div><div class="escena">
      ${img("brasin", "reposo", "flota")}${img("brotin", "reposo", "flota")}${img("nubi", "reposo", "flota")}</div>
      ${boton("caminar", "Jugar")}${avisoNueva()}<p class="gorda">Kiut Studio</p>`, "cielo");
  }

  // ---------- Caminar ----------
  function entradaPasos() {
    const hoy = g.dias[dia()] || 0;
    return `<div class="carta"><b>Pasos de hoy según Salud</b>
      <input id="pasos" type="number" inputmode="numeric" placeholder="${hoy ? "Anotaste " + miles(hoy) : "Ej.: 3500"}">
      <div style="height:10px"></div>${boton("sumar", "Sumar pasos", "chico")}
      <div style="height:10px"></div>${boton("ayer", "Son los pasos de ayer", "chico blanco")}</div>`;
  }
  function sumar(cuando) {
    const n = parseInt($("#pasos").value, 10);
    if (!(n > 0) || n > 60000) return avisar("Escribe el total del día que muestra Salud.");
    const clave = dia(cuando), antes = g.dias[clave] || 0;
    if (n <= antes) return avisar("Ya habías anotado " + miles(antes) + " para ese día.");
    const sinHuevo = g.companero === K.N, enemigo = g.enemigo;
    g.dias[clave] = n;
    K.caminar(g, n - antes, Date.now());
    guardar();
    sonar(sinHuevo && g.companero !== K.N ? "ganar" : g.enemigo !== enemigo ? "alerta" : "toque");
    if (!g.nacio) avisar("+" + miles(n - antes) + " pasos");
    caminar();
  }
  function huevo() {
    const f = K.faseHuevo(g);
    pintar("huevo", `<h1>Tu huevo de Kiut</h1><p>Adentro hay alguien. Camina para que nazca.</p>
      <div class="escena">${img("huevo", f, "mece", `style="--g:${3 + 2 * f}deg;--v:${0.8 - 0.25 * f}s"`)}</div>
      <div class="carta"><h3>${K.PASOS_HUEVO - g.huevo} pasos para nacer</h3>${barra(g.huevo / K.PASOS_HUEVO)}</div>${entradaPasos()}`, "", "caminar");
  }
  function nacimiento() {
    sonar("ganar");
    const frases = ["Tranquilo y terco. Le gustan las caminatas largas.", "No se queda quieto. Siempre quiere una pelea más.", "Distraído y dulce. Camina mirando el cielo."];
    pintar("nacimiento", `<h1>¡Nació<br>${K.nombre(g)}!</h1><div class="escena" style="position:relative">
      ${img(K.sprite(g), "victoria", "nace")}${img("huevo", "roto", "cae", 'style="position:absolute;inset:0;width:100%"')}</div>
      <div class="carta">${frases[g.companero]}</div>${boton("nacido", "¡Vamos!")}`, "rayos");
  }
  function caminar() {
    if (g.companero === K.N) return huevo();
    if (g.nacio) return nacimiento();
    const meta = K.METAS[g.zona], jefe = K.JEFES[g.zona];
    let estado = "";
    if (g.enemigo !== K.N) estado = boton("pelear", `¡Apareció ${K.NOMBRES[g.enemigo]}! Pelear`, "coral");
    else if (g.superada) estado = boton("zona", g.zona < 2 ? "¡Zona superada! Seguir" : "¡Completaste todo! Volver a empezar");
    else if (g.descanso > 0) estado = `<div class="carta celeste gorda">${K.nombre(g)} descansa: faltan ${g.descanso}</div>`;
    pintar("caminar", `<div class="fila"><div class="carta" data-a="pasos">Pasos hoy ›<br><span class="gorda" style="font-size:26px">${miles(g.dias[dia()] || 0)}</span></div>
      <div class="carta" style="flex:.6">Victorias<br><span class="gorda" style="font-size:26px">${g.victorias}</span></div></div>
      <div><h2>${K.ZONAS[g.zona]}</h2><p>Zona ${g.zona + 1} de 3 · Energía Kiut ${g.energia}/10</p></div>
      <div class="escena" style="flex-basis:150px">${img(K.sprite(g), pose(), "flota")}${g.enemigo !== K.N ? img(K.SPRITES[g.enemigo], "reposo", "espejo flota") : ""}</div>
      <div class="carta">${barra(g.distancia / meta)}<p>${g.distancia} de ${meta} pasos · Jefe: ${K.NOMBRES[jefe]}</p></div>
      ${avisoNueva()}${estado}${boton("cuidar", `Cuidar a ${K.nombre(g)} · ${animo()}`, "chico " + (K.triste(g, Date.now()) || K.hambre(g, Date.now()) ? "salmon" : "menta"))}
      ${K.puedeDespedirse(g) && g.enemigo === K.N ? boton("despedir", "Despedir a " + K.nombre(g), "chico rosa") : ""}
      ${entradaPasos()}`, "cielo", "caminar");
  }

  // ---------- Cuidar y entrenar ----------
  function cuidar() {
    if (g.companero === K.N) return huevo();
    const n = noche(), t = K.triste(g, Date.now()), quedan = 3 - K.entrenosHoy(g, dia());
    pintar("cuidar", `<h1>Cuidar</h1><div class="carta ${n ? "lila" : ""}">${img(K.sprite(g), n ? "duerme" : t ? "triste" : "reposo", "flota", 'style="width:170px"')}
      <h2>${K.nombre(g)}</h2><p>${n ? "Zzz… vuelve después de las 7." : t ? "Te extrañó mucho. Dale una fruta." : K.hambre(g, Date.now()) ? "Tiene hambre." : "Está contento."}</p></div>
      ${boton("fruta", `Dar fruta (tienes ${g.frutas})`)}<p>Cada 200 pasos juntas una fruta.</p>
      ${boton("entreno", `Entrenar (quedan ${quedan} hoy)`, "rosa")}<p>Fuerza ${g.fuerza} de 5 · daño extra +${K.bonus(g)}</p>
      ${g.especial ? "" : `<div class="carta menta"><h3>Forma especial</h3>Victorias: ${Math.min(g.victorias, 10)} de 10<br>Comidas: ${Math.min(g.comidas, 5)} de 5<br>
      Fuerza: ${Math.min(g.fuerza, 3)} de 3<br>${g.descuidos ? "Hubo un descuido: esta vez no podrá." : "Sin descuidos: vas bien."}</div>`}`, "", "caminar");
  }
  function fruta() {
    const antes = g.especial, r = K.comer(g, Date.now(), noche());
    if (r !== "ok") { sonar("toque"); return avisar(r === "duerme" ? "Está durmiendo" : r === "lleno" ? "Está lleno. Prueba más tarde." : "No tienes frutas. ¡A caminar!"); }
    guardar(); sonar("ganar");
    if (!antes && g.especial) evolucion(); else cuidar();
  }
  let golpes = 0, entrenando = false;
  function entreno() {
    if (noche()) return avisar("Está durmiendo");
    if (K.entrenosHoy(g, dia()) >= 3) return avisar("Ya entrenó bastante por hoy");
    golpes = 0; entrenando = false;
    pintar("entreno", `<h1>Entrenar</h1><p>Toca 20 veces en 5 segundos. El tiempo empieza con el primer toque.</p>
      <div class="escena">${img(K.sprite(g), "ataque")}</div><h1 id="cuenta">0</h1><button class="redondo" id="golpear">¡Golpea!</button>`, "", "caminar");
    $("#golpear").addEventListener("pointerdown", () => {
      if (!entrenando) {
        if (golpes) return;
        entrenando = true;
        luego(() => {
          entrenando = false;
          const antes = g.especial, subio = K.entrenar(g, dia(), golpes, Date.now(), noche());
          guardar(); sonar(subio ? "ganar" : "perder");
          avisar(subio ? `¡${golpes} toques! Fuerza ${g.fuerza}` : golpes >= 20 ? "Ya tiene la fuerza al máximo" : `${golpes} toques. Faltaron ${20 - golpes}`);
          if (!antes && g.especial) evolucion(); else cuidar();
        }, 5000);
      }
      $("#cuenta").textContent = ++golpes; sonar("toque");
    });
  }

  // ---------- Pelea ----------
  function empezarPelea(reto) {
    const b = K.pelea(g, reto), yo = K.sprite(g);
    pelea = b;
    let toques = 0, cargando = false, animando = false, evoluciono = false;
    pintar("pelea", `<div class="arena">${img(b.spriteRival, "reposo", "espejo", 'id="rival"')}${img(yo, "reposo", "", 'id="yo"')}
      <div class="carta marcador" id="mr"></div><div class="carta marcador" id="my"></div><div id="golpe" class="gorda"></div></div>
      <div class="casillas">${"<i></i>".repeat(b.toques)}</div><p id="pista">Toca ATACAR y sigue tocando rápido.</p>
      <button class="redondo" id="atacar">¡Atacar!</button>
      <button class="chico blanco" id="especial" hidden></button>${boton("huir", "Huir", "chico blanco")}`, "cielo");
    const atacar = $("#atacar"), especial = $("#especial"), pista = $("#pista"), casillas = [...app.querySelectorAll(".casillas i")];
    const llenar = n => casillas.forEach((c, i) => c.className = i < n ? "si" : "");
    function marcar() {
      $("#mr").innerHTML = `<b>${b.rival}</b> ${b.pvR}/${b.maxR}${barra(b.pvR / b.maxR, "roja")}`;
      $("#my").innerHTML = `<b>${K.nombre(g)}</b> ${b.pv}/${b.max}${barra(b.pv / b.max)}`;
    }
    function verEspecial() {
      especial.hidden = b.amistoso || g.energia < 3;
      especial.textContent = `Ataque especial (3 de ${g.energia} de energía)`;
      especial.className = "chico " + (b.especial ? "amarillo" : "blanco");
    }
    marcar(); verEspecial();
    especial.onclick = () => {
      if (cargando || animando) { if (!cargando) return; }
      sonar("toque"); b.especial = !b.especial; verEspecial();
      pista.textContent = b.especial ? "Especial listo: +5 de daño." : "Especial guardado.";
    };
    function golpear(mio, dano) {
      const quien = $(mio ? "#yo" : "#rival"), otro = $(mio ? "#rival" : "#yo"), n = mio ? yo : b.spriteRival;
      sonar("ataque"); quien.src = `img/${n}_ataque.png`; quien.style.translate = mio ? "26px -26px" : "-26px 26px";
      luego(() => {
        quien.style.translate = ""; sonar("golpe"); $("#golpe").textContent = "-" + dano; otro.classList.add("herido"); marcar();
        luego(() => { otro.classList.remove("herido"); quien.src = `img/${n}_reposo.png`; $("#golpe").textContent = ""; }, 450);
      }, 180);
    }
    function resolver() {
      cargando = false; animando = true;
      if (b.especial) g.energia = Math.max(0, g.energia - 3);
      especial.hidden = true;
      const antesPv = [b.pv, b.pvR], r = K.turno(b, toques);
      if (toques > g.record) g.record = toques;
      const terminado = b.pv <= 0 || b.pvR <= 0, gano = b.pvR <= 0;
      // La partida se guarda ya, por si se cierra durante la animación.
      if (terminado && !b.amistoso) {
        const a = K.evolucionado(g), e = g.especial;
        if (gano) K.ganar(g, Date.now()); else K.perder(g);
        evoluciono = (!a && K.evolucionado(g)) || (!e && g.especial);
      }
      guardar();
      // Los marcadores muestran el turno golpe a golpe.
      const fin = [b.pv, b.pvR]; [b.pv, b.pvR] = antesPv;
      const paso = mio => { if (mio) b.pvR = fin[1]; else b.pv = fin[0]; golpear(mio, mio ? r.hecho : r.recibido); };
      atacar.textContent = "…";
      paso(r.primero);
      luego(() => { if (r.primero ? r.recibido > 0 : r.hecho > 0) paso(!r.primero); }, 850);
      luego(() => {
        animando = false; llenar(0); verEspecial();
        if (!terminado) { pista.textContent = r.relato; atacar.textContent = "¡Atacar!"; return; }
        sonar(gano ? "ganar" : "perder");
        $("#yo").src = `img/${yo}_${gano ? "victoria" : "dano"}.png`;
        $("#rival").src = `img/${b.spriteRival}_${gano ? "dano" : "victoria"}.png`;
        pista.textContent = gano ? "¡Ganaste!" : b.amistoso ? "Perdiste. Toca más rápido y revancha." : "Perdiste. Descansa 100 pasos y vuelve.";
        especial.hidden = true; atacar.textContent = "Seguir"; atacar.classList.add("amarillo");
        atacar.style.background = "var(--amarillo)";
        atacar.dataset.fin = "1"; $('[data-a="huir"]').hidden = true;
      }, 1750);
    }
    atacar.addEventListener("pointerdown", e => {
      e.preventDefault();
      if (animando) return;
      if (atacar.dataset.fin) {
        pelea = null;
        // Un instante de espera para que el mismo toque no active la pantalla siguiente.
        return void setTimeout(() => evoluciono ? evolucion() : caminar(), 250);
      }
      if (cargando) {
        llenar(++toques); sonar("toque");
        pista.textContent = toques < b.toques ? `¡${b.toques - toques} toques más para atacar primero!` : "¡Listo, atacas primero!";
      } else {
        cargando = true; toques = 0; llenar(0); atacar.textContent = "¡Toca\nrápido!"; sonar("toque");
        luego(resolver, 2000);
      }
    });
  }
  function evolucion() {
    sonar("ganar"); K.ver(g, K.criatura(g)); guardar();
    pintar("evolucion", `<h1>¡${(g.especial ? K.EVOLUCIONES : K.COMPANEROS)[g.companero]}<br>evolucionó!</h1>
      <div class="escena">${img(K.sprite(g), "victoria", "nace")}</div>
      <div class="carta"><h2>${K.nombre(g)}</h2>${g.especial ? "Forma especial · Daño +1" : "Energía 20 → 32 · Daño +2"}</div>${boton("caminar", "Continuar")}`, "rayos");
  }

  // ---------- Retos, colección, pasos, salud y ajustes ----------
  function retos() {
    if (g.companero === K.N) return huevo();
    pintar("retos", `<h1>Retos</h1><div class="carta menta">${img(K.sprite(g), "ataque", "", 'style="width:170px"')}<h2>${K.nombre(g)}</h2>Tu récord: ${g.record} toques</div>
      <p>Manda tu reto por mensaje. Tu amigo lo pega en su juego y pelea contra tu criatura.</p>
      ${boton("compartir", "Retar a un amigo", "rosa")}
      <input id="codigo" placeholder="Pega aquí el reto" autocapitalize="off">${boton("aceptar", "¡Pelear!", "blanco")}`, "", "retos");
  }
  function compartir() {
    const evo = K.evolucionado(g), mio = (evo ? K.EVOLUCIONES : K.COMPANEROS)[g.companero];
    const texto = `¡Te reto en Kiut Pocket! Mi ${mio} te espera. Copia este mensaje y úsalo en "Retos": ${K.codigo(g.companero, evo, g.record)}`;
    if (navigator.share) navigator.share({ text: texto }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(texto).then(() => avisar("Reto copiado"), () => avisar(texto));
    else avisar(texto);
  }
  function aceptar() {
    const r = K.leerCodigo($("#codigo").value);
    if (!r) return avisar("Ese código no es válido");
    sonar("alerta"); empezarPelea(r);
  }
  function coleccion() {
    const lista = [...K.SC.map((s, i) => [s, K.COMPANEROS[i]]), ...K.SE.map((s, i) => [s, K.EVOLUCIONES[i]]),
      ...K.SPRITES.map((s, i) => [s, K.NOMBRES[i]]), ...K.SX.map((s, i) => [s, K.ESPECIALES[i]])];
    const n = lista.filter((_, i) => g.vistos & 1 << i).length;
    pintar("coleccion", `<h1>Colección</h1><p>${n} de 16 criaturas descubiertas</p>
      ${K.puedeDespedirse(g) ? boton("despedir", "Despedir a " + K.nombre(g), "rosa") : ""}
      <div class="rejilla">${lista.map(([s, nom], i) => { const v = g.vistos & 1 << i;
        return `<div class="carta">${img(s, "reposo", v ? "" : "oculto")}<b>${v ? nom : "???"}</b></div>`; }).join("")}</div>`, "", "coleccion");
  }
  function pasos() {
    const d = new Date(), hoy = (d.getDay() + 6) % 7, semana = [];
    for (let i = 0; i < 7; i++) { const x = new Date(d); x.setDate(d.getDate() - hoy + i); semana.push(g.dias[dia(x)] || 0); }
    const con = semana.filter(v => v > 0), prom = con.length ? Math.round(con.reduce((a, b) => a + b) / con.length) : 0;
    pintar("pasos", `<h1>Mis pasos</h1><div class="carta">Hoy<h1>${miles(g.dias[dia()] || 0)}</h1>de ${miles(K.META_DIA)}${barra((g.dias[dia()] || 0) / K.META_DIA)}</div>
      <div class="carta">Esta semana (verde: meta cumplida)<div class="semana">${semana.map((v, i) =>
        `<div><i style="height:${Math.max(8, Math.round(Math.min(1, v / K.META_DIA) * 110))}px;${v >= K.META_DIA ? "background:var(--verde2)" : ""}"></i>${"LMMJVSD"[i]}</div>`).join("")}</div></div>
      <div class="carta menta">${!con.length ? "Anota tus pasos y sal a dar una vuelta." : prom >= K.META_DIA ? `Tu promedio: ${miles(prom)}. ¡Muy bien!` : `Tu promedio: ${miles(prom)}. Prueba sumar unos 500 por día.`}</div>
      ${boton("salud", "Cómo ayuda a tu salud", "rosa")}`, "", "caminar");
  }
  function salud() {
    const nota = (t, x, c = "") => `<div class="carta ${c}"><h3>${t}</h3>${x}</div>`;
    pintar("salud", `<h1>Cada paso suma</h1><p>En adultos, frente a caminar unos 2.000 pasos al día:</p>
      ${nota("4.000 pasos", "Ya se asocia a mejor salud: 36% menos riesgo de muerte.")}
      ${nota("7.000 pasos", "47% menos riesgo de muerte y 25% menos de enfermedad del corazón.", "menta")}
      ${nota("Más de 7.000", "En la mayoría de los casos el beneficio extra es cada vez menor.")}
      ${nota("La OMS recomienda", "Adultos: 150 a 300 minutos de actividad moderada por semana. De 5 a 17 años: unos 60 minutos al día.")}
      <p style="font-size:12px">Fuentes: The Lancet Public Health (2025) y OMS. Son asociaciones observadas, no garantías, y no reemplazan el consejo de un médico.</p>`, "", "caminar");
  }
  function ajustes() {
    const instalada = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
    pintar("ajustes", `<h1>Ajustes</h1>${boton("sonido", "Sonido: " + (g.sonido ? "sí" : "no"), g.sonido ? "menta" : "blanco")}
      <div class="carta">${instalada ? "Ya está en tu inicio." : "<b>Ponlo en tu inicio antes de empezar:</b> en Safari, toca Compartir y luego “Agregar a inicio”. La partida del navegador y la del ícono pueden ser distintas."}</div>
      <div class="carta"><b>¿Dónde veo mis pasos?</b><br>Abre la app Salud del iPhone, busca “Pasos” y copia el total de hoy.</div>
      ${boton("novedades", "Ver novedades", "blanco")}${boton("portada", "Ir a la portada")}<p>Kiut Pocket web 0.11 · Kiut Studio</p>`, "", "ajustes");
  }
  function despedida() {
    const n = K.nombre(g);
    if (!confirm(`¿Despedir a ${n}? Queda en tu Colección y recibes un huevo nuevo.`)) return;
    K.despedir(g); guardar(); sonar("ganar"); huevo();
  }

  const acciones = {
    portada, caminar, retos, coleccion, ajustes, cuidar, entreno, pasos, salud, compartir, aceptar, fruta,
    despedir: despedida,
    novedades, actualizar: () => location.reload(),
    sumar: () => sumar(new Date()),
    ayer: () => { const d = new Date(); d.setDate(d.getDate() - 1); sumar(d); },
    nacido: () => { g.nacio = false; K.avanzar(g); guardar(); caminar(); },
    zona: () => { K.siguienteZona(g); guardar(); sonar("ganar"); caminar(); },
    pelear: () => { sonar("toque"); empezarPelea(); },
    huir: () => { pelea = null; caminar(); },
    sonido: () => { g.sonido = !g.sonido; guardar(); sonar("toque"); ajustes(); }
  };
  app.addEventListener("click", e => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    despertar();
    const a = b.dataset.a;
    if (["portada", "caminar", "retos", "coleccion", "ajustes", "cuidar", "entreno", "pasos", "salud"].includes(a)) sonar("toque");
    acciones[a]();
  });
  const jugaba = g.companero !== K.N || g.huevo > 0;
  if (location.hash === "#novedades" || (jugaba && g.vista !== VERSION)) novedades(); else portada();
  consultar();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) consultar(); });
})();
