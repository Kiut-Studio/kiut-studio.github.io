// Reglas de Kiut Pocket: las mismas de la app de Android (Game.java y Reto.java).
(function (root) {
  const N = -1, PASOS_HUEVO = 300, META_DIA = 7000;
  const COMPANEROS = ["Brotín", "Brasín", "Nubi"], EVOLUCIONES = ["Florón", "Fogón", "Tormentón"], ESPECIALES = ["Robledo", "Solete", "Iris"];
  const SC = ["brotin", "brasin", "nubi"], SE = ["floron", "fogon", "tormenton"], SX = ["robledo", "solete", "iris"];
  const NOMBRES = ["Pedrolo", "Zumbo", "Troncón", "Burbu", "Charcón", "Ventolín", "Cumbrón"];
  const SPRITES = ["pedrolo", "zumbo", "troncon", "burbu", "charcon", "ventolin", "cumbron"];
  const PV = [10, 12, 22, 16, 34, 20, 40], ATAQUE = [3, 4, 5, 4, 5, 5, 6];
  const ZONAS = ["Bosque viejo", "Laguna quieta", "Cerro alto"], METAS = [500, 700, 900];
  const ENEMIGOS = [[0, 1], [3, 1], [0, 5]], JEFES = [2, 4, 6];
  const azar = n => Math.floor(Math.random() * n);

  const nueva = () => ({ companero: N, zona: 0, distancia: 0, victorias: 0, enemigo: N, proximo: 80, superada: false,
    huevo: 0, nacio: false, descanso: 0, energia: 0, resto: 0, completo: false, tenidos: 0, frutas: 0, restoFruta: 0,
    fuerza: 0, comidas: 0, entrenos: 0, diaEntreno: 0, descuidos: 0, especial: false, comio: 0, reserva: 0,
    vistos: 0, record: 0, sonido: true, dias: {} });

  const evolucionado = g => g.victorias >= 5;
  const nombre = g => (g.especial ? ESPECIALES : evolucionado(g) ? EVOLUCIONES : COMPANEROS)[g.companero];
  const sprite = g => (g.especial ? SX : evolucionado(g) ? SE : SC)[g.companero];
  const criatura = g => g.companero + (g.especial ? 13 : evolucionado(g) ? 3 : 0);
  const horasSinComer = (g, ahora) => g.comio ? Math.max(0, Math.floor((ahora - g.comio) / 3600000)) : 0;
  const triste = (g, ahora) => g.companero !== N && horasSinComer(g, ahora) >= 72;
  const hambre = (g, ahora) => g.companero !== N && horasSinComer(g, ahora) >= 24;
  const esNoche = h => h >= 22 || h < 7;
  const bonus = g => Math.floor(g.fuerza / 2) + (g.especial ? 1 : 0);
  const faseHuevo = g => Math.min(2, Math.floor(g.huevo * 3 / PASOS_HUEVO));
  const ver = (g, i) => { g.vistos |= 1 << i; };

  function cargar(g, pasos) {
    g.resto += pasos; g.energia = Math.min(10, g.energia + Math.floor(g.resto / 100)); g.resto %= 100;
    g.restoFruta += pasos; g.frutas = Math.min(9, g.frutas + Math.floor(g.restoFruta / 200)); g.restoFruta %= 200;
  }

  // En la web los pasos llegan de golpe: se guardan en una reserva y se caminan hasta el próximo encuentro.
  function avanzar(g) {
    while (g.reserva > 0 && g.companero !== N && g.enemigo === N && !g.superada && !g.nacio) {
      const meta = METAS[g.zona];
      if (g.descanso > 0) {
        const s = Math.min(g.reserva, g.descanso);
        g.reserva -= s; g.descanso -= s; g.distancia = Math.min(meta, g.distancia + s);
        if (g.descanso === 0 && g.distancia >= meta) g.enemigo = JEFES[g.zona];
        continue;
      }
      if (g.distancia >= meta) { g.enemigo = JEFES[g.zona]; break; }
      const s = Math.max(1, Math.min(g.reserva, g.proximo, meta - g.distancia));
      g.reserva -= s; g.distancia += s;
      if (g.distancia >= meta) { g.enemigo = JEFES[g.zona]; break; }
      g.proximo -= s;
      if (g.proximo <= 0) { g.proximo = 60 + azar(61); g.enemigo = ENEMIGOS[g.zona][azar(2)]; }
    }
    if (g.enemigo !== N) ver(g, 6 + g.enemigo);
  }

  function caminar(g, pasos, ahora) {
    if (pasos <= 0) return;
    if (g.companero === N) {
      const usa = Math.min(pasos, PASOS_HUEVO - g.huevo);
      g.huevo += usa; pasos -= usa;
      if (g.huevo < PASOS_HUEVO) return;
      let libres = [0, 1, 2].filter(i => !(g.tenidos & 1 << i));
      if (!libres.length) libres = [0, 1, 2];
      g.companero = libres[azar(libres.length)];
      g.nacio = true; g.frutas = 1; g.comio = ahora; ver(g, g.companero);
    }
    cargar(g, pasos); g.reserva += pasos; avanzar(g);
  }

  function revisarEspecial(g, ahora) {
    if (g.companero !== N && !g.especial && g.victorias >= 10 && g.comidas >= 5 && g.fuerza >= 3
        && g.descuidos === 0 && !triste(g, ahora)) { g.especial = true; ver(g, criatura(g)); }
  }

  function comer(g, ahora, noche) {
    if (noche) return "duerme";
    if (g.frutas <= 0) return "sin";
    if (g.comidas > 0 && horasSinComer(g, ahora) < 4) return "lleno";
    if (triste(g, ahora)) g.descuidos++;
    g.frutas--; g.comidas++; g.comio = ahora; revisarEspecial(g, ahora);
    return "ok";
  }

  const entrenosHoy = (g, dia) => dia === g.diaEntreno ? g.entrenos : 0;
  function entrenar(g, dia, toques, ahora, noche) {
    if (noche || entrenosHoy(g, dia) >= 3) return false;
    g.entrenos = entrenosHoy(g, dia) + 1; g.diaEntreno = dia;
    if (toques < 20 || g.fuerza >= 5) return false;
    g.fuerza++; revisarEspecial(g, ahora);
    return true;
  }

  function ganar(g, ahora) {
    if (g.enemigo === JEFES[g.zona]) { g.superada = true; if (g.zona === 2) g.completo = true; }
    const antes = evolucionado(g);
    g.victorias++; g.enemigo = N;
    if (!antes && evolucionado(g)) ver(g, criatura(g));
    revisarEspecial(g, ahora); avanzar(g);
  }
  function perder(g) { g.descanso = 100; g.enemigo = N; avanzar(g); }
  function siguienteZona(g) {
    g.zona = (g.zona + 1) % 3; g.distancia = 0; g.enemigo = N; g.proximo = 80; g.superada = false; g.descanso = 0;
    avanzar(g);
  }
  const puedeDespedirse = g => g.companero !== N && g.completo && evolucionado(g);
  function despedir(g) {
    if (!puedeDespedirse(g)) return;
    const limpia = nueva();
    for (const k of ["vistos", "record", "sonido", "dias"]) limpia[k] = g[k];
    limpia.tenidos = g.tenidos | 1 << g.companero;
    Object.assign(g, limpia);
  }

  // ---------- Peleas y retos ----------
  const control = n => (n * 37 + 11) % 97;
  const codigo = (companero, evo, record) => {
    const n = companero * 200 + (evo ? 100 : 0) + Math.max(0, Math.min(99, record));
    return "KP-" + String(n).padStart(3, "0") + String(control(n)).padStart(2, "0");
  };
  function leerCodigo(texto) {
    const m = /KP-?\s?(\d{3})(\d{2})(?!\d)/i.exec(texto || "");
    if (!m) return null;
    const n = +m[1];
    if (n >= 600 || +m[2] !== control(n)) return null;
    return { companero: Math.floor(n / 200), evolucionado: n % 200 >= 100, record: n % 100 };
  }
  function pelea(g, reto) {
    const evo = evolucionado(g);
    const b = { pv: evo ? 32 : 20, extra: evo ? 2 : 0, bonus: bonus(g), especial: false };
    if (reto) {
      b.amistoso = true;
      b.rival = (reto.evolucionado ? EVOLUCIONES : COMPANEROS)[reto.companero];
      b.spriteRival = (reto.evolucionado ? SE : SC)[reto.companero];
      b.ataque = reto.evolucionado ? 6 : 4; b.pvR = reto.evolucionado ? 32 : 20;
      b.toques = Math.max(8, Math.min(18, reto.record));
    } else {
      const t = g.enemigo;
      b.amistoso = false; b.rival = NOMBRES[t]; b.spriteRival = SPRITES[t]; b.ataque = ATAQUE[t]; b.pvR = PV[t]; b.toques = 8;
    }
    b.max = b.pv; b.maxR = b.pvR;
    return b;
  }
  function turno(b, toques) {
    const rapido = toques >= b.toques;
    const mio = 3 + azar(3) + b.extra + (rapido ? 2 : 0) + (b.especial ? 5 : 0) + b.bonus;
    b.especial = false;
    const suyo = b.ataque - 1 + azar(3), aj = b.pv, ae = b.pvR;
    let relato;
    if (rapido) { b.pvR -= mio; if (b.pvR > 0) b.pv -= suyo; relato = "¡Fuiste primero! Hiciste " + mio + " de daño."; }
    else { b.pv -= suyo; if (b.pv > 0) { b.pvR -= mio; relato = "Atacó primero. Hiciste " + mio + " de daño."; } else relato = "Atacó primero y te venció."; }
    b.pv = Math.max(0, b.pv); b.pvR = Math.max(0, b.pvR);
    return { primero: rapido, hecho: ae - b.pvR, recibido: aj - b.pv, relato };
  }

  root.Kiut = { N, PASOS_HUEVO, META_DIA, COMPANEROS, EVOLUCIONES, ESPECIALES, SC, SE, SX, NOMBRES, SPRITES, ZONAS, METAS, JEFES,
    nueva, evolucionado, nombre, sprite, criatura, triste, hambre, esNoche, bonus, faseHuevo, ver, caminar, avanzar, comer,
    entrenosHoy, entrenar, ganar, perder, siguienteZona, puedeDespedirse, despedir, codigo, leerCodigo, pelea, turno };
  if (typeof module !== "undefined") module.exports = root.Kiut;
})(typeof window !== "undefined" ? window : globalThis);
