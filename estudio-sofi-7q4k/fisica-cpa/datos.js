/* Dina Física — Curso preparatorio de admisión, Física: Cinemática escalar (MU y MUV).
   Material: ejercicios que el profe resolvió en la pizarra y los problemas 5 a 110 del libro (ver libro.js) (Bonjorno, Física, Mecánica: Cinemática escalar).
   La primera opción de cada pregunta es la correcta. Datos para ../comun/motor.js. */
(function(){
"use strict";

/* =====================  NÚMEROS  ===================== */
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const azar = a => a[rnd(0,a.length-1)];
const mezclar = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rnd(0,i); [a[i],a[j]]=[a[j],a[i]]; } return a; };
/* número con coma decimal y signo menos de verdad: num(-1.8) → "−1,8" */
const num = x => { let r=Math.round(x*100)/100; if(Object.is(r,-0)) r=0; const [e,f]=String(Math.abs(r)).split("."); const m=e.replace(/\B(?=(\d{3})+(?!\d))/g," ");
  return (r<0?"−":"")+m+(f?","+f:""); };
/* polinomio en t, de menor a mayor grado: pol(-40,-2,2) → "−40 − 2t + 2t²" */
function pol(c0,c1,c2){
  const p=[];
  const term=(c,suf)=>{ if(!c) return; const ab=Math.abs(c), cuerpo=(suf && ab===1)?suf:num(ab)+suf;
    p.push(p.length ? (c<0?"− ":"+ ")+cuerpo : (c<0?"−":"")+cuerpo); };
  term(c0,""); term(c1,"t"); term(c2||0,"t²");
  return p.join(" ")||"0";
}
/* de mayor a menor grado: polD(1,-1,-20) → "t² − t − 20" */
function polD(c2,c1,c0){
  const p=[];
  const term=(c,suf)=>{ if(!c) return; const ab=Math.abs(c), cuerpo=(suf && ab===1)?suf:num(ab)+suf;
    p.push(p.length ? (c<0?"− ":"+ ")+cuerpo : (c<0?"−":"")+cuerpo); };
  term(c2,"t²"); term(c1,"t"); term(c0,"");
  return p.join(" ")||"0";
}
const par = x => x<0 ? `(${num(x)})` : num(x);
const fac = r => r>0 ? `(t − ${r})` : `(t + ${-r})`;

/* =====================  EJERCICIOS CON NÚMEROS NUEVOS  ===================== */

/* Unidades y velocidad media */
function conv(){
  const caso=rnd(0,2);
  if(caso===0){
    const kmh=azar([18,36,54,72,90,108,126,144]), ms=kmh/3.6;
    return {t:"Unidades y velocidad media", q:`Pasá ${kmh} km/h a m/s.`,
      p:[["Regla","Para pasar de km/h a m/s se divide por 3,6."],["Cuenta",`${kmh} ÷ 3,6 = ${ms}`]],
      r:`${kmh} km/h = ${ms} m/s`, chk:{caso, ms:ms, kmh}};
  }
  if(caso===1){
    const ms=rnd(4,40), kmh=Math.round(ms*36)/10;
    return {t:"Unidades y velocidad media", q:`Pasá ${ms} m/s a km/h.`,
      p:[["Regla","Para pasar de m/s a km/h se multiplica por 3,6."],["Cuenta",`${ms} × 3,6 = ${num(kmh)}`]],
      r:`${ms} m/s = ${num(kmh)} km/h`, chk:{caso, ms, kmh}};
  }
  const v=azar([40,48,60,72,80,90,100]), h=azar([1.5,2,2.5,3,4]), d=v*h;
  const hs = h===Math.floor(h) ? `${h} h` : `${num(h)} h`;
  return {t:"Unidades y velocidad media", q:`Un ómnibus recorre ${d} km en ${hs}. ¿Cuál es su velocidad media en km/h?`,
    p:[["Fórmula",`vₘ = [[Δs::Δt]]`],["Cuenta",`${d} ÷ ${num(h)} = ${v}`]],
    r:`${v} km/h`, chk:{caso, v, h, d}};
}

/* Movimiento uniforme: s = s₀ + vt  (como el ejercicio 22) */
function mu(){
  const vv=azar([2,3,4,5,6,8,10]), t0=rnd(3,12), s0m=vv*t0;
  const neg=Math.random()<.5;                         // true: s₀ > 0 y v < 0
  const s0 = neg ? s0m : -s0m, v = neg ? -vv : vv;
  const f=t=>s0+v*t;
  const tb=rnd(2,t0+3);
  const t1=rnd(1,3), t2=t1+rnd(4,9);
  const dist=vv*(t2-t1), desp=f(t2)-f(t1);
  const sentido = v<0 ? "negativo: se mueve en sentido contrario al positivo (movimiento retrógrado)" : "positivo: se mueve en el sentido positivo (movimiento progresivo)";
  return {t:"Movimiento uniforme", q:`Un cuerpo se mueve en línea recta con s = ${pol(s0,v,0)} (en unidades del SI). Determiná:\na) su posición inicial y su velocidad;\nb) su posición en el instante ${tb} s;\nc) el instante en que pasa por el origen de las posiciones;\nd) la distancia recorrida entre ${t1} s y ${t2} s.`,
    p:[["a) Comparás con s = s₀ + vt",`s₀ = ${num(s0)} m\nv = ${num(v)} m/s: signo ${sentido}.`],
       ["b) Reemplazá t",`s = ${num(s0)} ${v<0?"−":"+"} ${vv} × ${tb} = ${num(f(tb))} m`],
       ["c) Poné s = 0",`${pol(s0,v,0)} = 0\nt = ${t0} s`],
       ["d) Posiciones en los dos instantes",`s(${t1}) = ${num(f(t1))} m\ns(${t2}) = ${num(f(t2))} m\nEl sentido no cambia (MU), así que la distancia es el valor absoluto de la diferencia.`]],
    r:`a) s₀ = ${num(s0)} m y v = ${num(v)} m/s\nb) ${num(f(tb))} m\nc) ${t0} s\nd) ${dist} m${v<0?` (el desplazamiento es ${num(desp)} m: el signo menos indica que fue hacia atrás)`:""}`,
    chk:{s0,v,tb,sb:f(tb),t0,t1,t2,dist,desp}};
}

/* Eco (como el ejercicio 30) */
function eco(){
  const v=azar([330,340,343]), t=azar([2,4,6,8,10,12]), d=v*t/2;
  const esc=azar([
    ["Un cazador dispara un tiro y escucha el eco", "a qué distancia del blanco se encuentra el cazador"],
    ["Una chica grita frente a un cerro y escucha el eco", "a qué distancia del cerro está la chica"],
    ["Un grupo toca el silbato frente a una pared y escucha el eco", "a qué distancia de la pared está el grupo"]]);
  return {t:"Eco y sonido", q:`${esc[0]} ${t} s después. La velocidad del sonido en el aire es ${v} m/s. Calculá ${esc[1]}.`,
    p:[["Pensá el recorrido","El sonido va hasta el obstáculo y vuelve: recorre la distancia dos veces."],
       ["Planteo",`2 × d = v × t = ${v} × ${t} = ${num(v*t)} m`],["Dividí por 2",`d = ${num(v*t)} ÷ 2`]],
    r:`${num(d)} m`, chk:{v,t,d}};
}

/* Tabla de velocidades (como el ejercicio 47) */
function tabla(){
  const dt=azar([2,2,3]), a=azar([1,2,3,4,5,-1,-2,-3]), v0=rnd(-4,12);
  const ts=[0,1,2,3,4,5].map(k=>k*dt), vs=ts.map(t=>v0+a*t);
  const td=5*dt+rnd(2,5);
  return {t:"Tabla de velocidades", q:`La velocidad de un móvil en función del tiempo está en esta tabla:\nt (s):     ${ts.join("  |  ")}\nv (m/s):  ${vs.map(num).join("  |  ")}\nDeterminá:\na) la aceleración;\nb) la velocidad inicial;\nc) la función horaria de la velocidad;\nd) la velocidad en t = ${td} s.`,
    p:[["a) Aceleración",`Tomá dos datos seguidos: a = [[Δv::Δt]] = [[${num(vs[1]-vs[0])}::${dt}]] = ${num(a)} m/s²\nTiene que dar lo mismo con cualquier par de datos: por eso es un MUV.`],
       ["b) Velocidad inicial",`Es la velocidad en t = 0: v₀ = ${num(v0)} m/s`],
       ["c) Función horaria",`v = v₀ + at\nv = ${pol(v0,a,0)}`],
       ["d) Reemplazá t",`v = ${num(v0)} ${a<0?"−":"+"} ${Math.abs(a)} × ${td} = ${num(v0+a*td)} m/s`]],
    r:`a) a = ${num(a)} m/s²\nb) v₀ = ${num(v0)} m/s\nc) v = ${pol(v0,a,0)}\nd) v(${td}) = ${num(v0+a*td)} m/s`,
    chk:{dt,a,v0,ts,vs,td,vd:v0+a*td}};
}

/* v = v₀ + at: sentido y clasificación (como el ejercicio 46) */
function vlin(){
  const am=azar([2,4,5,10]), k=rnd(2,7), arriba=Math.random()<.65;
  const a = arriba ? -am : am, v0 = arriba ? am*k : -am*k;
  const v=t=>v0+a*t;
  const tc=rnd(2,k+3), t1=rnd(1,k-1), t2=k+rnd(1,3);
  const clase=t=> v(t)*a>0 ? "acelerado" : "retardado";
  const cl=t=>{ const vt=v(t); return `En t = ${t} s: v = ${num(vt)} m/s y a = ${num(a)} m/s².\n`+(vt*a>0?`v y a tienen el mismo signo → acelerado.`:`v y a tienen signos contrarios → retardado.`); };
  return {t:"Sentido y clasificación", q:`Un punto material en línea recta tiene v = ${pol(v0,a,0)} (en unidades del SI). Determiná:\na) la velocidad inicial;\nb) la aceleración;\nc) la velocidad en el instante ${tc} s;\nd) el instante en que cambia de sentido;\ne) si el movimiento es acelerado o retardado en ${t1} s y en ${t2} s.`,
    p:[["a) y b) Comparás con v = v₀ + at",`v₀ = ${num(v0)} m/s\na = ${num(a)} m/s²`],
       ["c) Reemplazá t",`v = ${num(v0)} ${a<0?"−":"+"} ${Math.abs(a)} × ${tc} = ${num(v(tc))} m/s`],
       ["d) Poné v = 0",`${pol(v0,a,0)} = 0\nt = ${k} s`],
       ["e) Mirá los signos",cl(t1)+"\n"+cl(t2)]],
    r:`a) v₀ = ${num(v0)} m/s\nb) a = ${num(a)} m/s²\nc) ${num(v(tc))} m/s\nd) ${k} s\ne) en ${t1} s: ${clase(t1)}; en ${t2} s: ${clase(t2)}`,
    chk:{v0,a,tc,vc:v(tc),k,t1,t2,c1:clase(t1),c2:clase(t2)}};
}

/* De s(t) a v(t) (como el ejercicio 52) */
function derivar(){
  const ejs=[], usados=new Set();
  while(ejs.length<4){
    const c2=azar([1,2,3,4,5,-1,-2,-3,-5]), c1=azar([0,0,1,2,3,4,5,-1,-2,-3,-6,-8]), c0=azar([0,0,1,5,10,-4,-8,-10]);
    const key=[c0,c1,c2].join(); if(usados.has(key)) continue; usados.add(key);
    ejs.push({c0,c1,c2});
  }
  const L="abcd";
  return {t:"De la posición a la velocidad", q:`Considerá estas funciones horarias de la posición (s en metros y t en segundos):\n${ejs.map((e,i)=>`${L[i]}) s = ${pol(e.c0,e.c1,e.c2)}`).join("\n")}\nHallá la función horaria de la velocidad de cada una.`,
    p:[["Compará con s = s₀ + v₀t + ½at²","El número que acompaña a t es v₀. El número que acompaña a t² es la mitad de la aceleración: a = 2 × ese número."],
       ["Paso por paso",ejs.map((e,i)=>`${L[i]}) v₀ = ${num(e.c1)} m/s y a = 2 × ${par(e.c2)} = ${num(2*e.c2)} m/s²`).join("\n")],
       ["Armá v = v₀ + at","Con esos dos números escribís la función de cada una."]],
    r:ejs.map((e,i)=>`${L[i]}) v = ${pol(e.c1,2*e.c2,0)}`).join("\n"), chk:{ejs}};
}

/* MUV: posición inicial, v₀, a, v(t) e instante en el origen (como el ejercicio 53) */
function muv(){
  const A=rnd(1,4), r1=rnd(2,7), r2=-rnd(1,5);
  const c2=A, c1=-A*(r1+r2), c0=A*r1*r2;           // s = c2 t² + c1 t + c0 = A (t − r1)(t − r2)
  const a=2*A, v0=c1, s0=c0;
  const dividida = A===1 ? "" : `Dividí todo por ${A}: ${polD(1,c1/A,c0/A)} = 0\n`;
  return {t:"MUV: posición y origen", q:`Un cuerpo se desplaza en línea recta con s = ${pol(s0,v0,c2)} (en unidades del SI). Se pide:\na) la posición inicial, la velocidad inicial y la aceleración;\nb) la función horaria de la velocidad;\nc) el instante en que pasa por el origen de las posiciones.`,
    p:[["a) Compará con s = s₀ + v₀t + ½at²",`s₀ = ${num(s0)} m\nv₀ = ${num(v0)} m/s\nEl número de t² es ${num(c2)} = a ÷ 2, entonces a = ${num(a)} m/s².`],
       ["b) Armá v = v₀ + at",`v = ${pol(v0,a,0)}`],
       ["c) Poné s = 0",`${polD(c2,c1,c0)} = 0\n${dividida}${fac(r1)}${fac(r2)} = 0\nt = ${r1} s  o  t = ${num(r2)} s\nEl tiempo negativo no sirve: t = ${r1} s.`]],
    r:`a) s₀ = ${num(s0)} m, v₀ = ${num(v0)} m/s y a = ${num(a)} m/s²\nb) v = ${pol(v0,a,0)}\nc) ${r1} s`,
    chk:{s0,v0,a,c2,c1,c0,r1,r2}};
}

/* Torricelli sin tiempo (como el ejercicio 66) */
function torr(){
  const lista=[5,8,10,12,15,18,20,25,30,40];                 // a en décimas de m/s²
  for(let i=0;i<5000;i++){
    const v0=rnd(2,10), v=rnd(v0+2,v0+16), a10=azar(lista);
    const ds10=5*(v*v-v0*v0)/a10;                            // Δs = (v² − v₀²) / (2a)
    if(!Number.isInteger(ds10) || ds10<10 || ds10>250) continue;
    const a=a10/10, ds=ds10;
    const vehi=azar(["Una bicicleta","Una moto","Un monopatín"]);
    return {t:"Velocidad sin conocer el tiempo", q:`${vehi} tiene una velocidad inicial de ${v0} m/s y adquiere una aceleración constante de ${num(a)} m/s². ¿Cuál es su velocidad después de recorrer ${ds} m?`,
      p:[["Elegí la fórmula","No te dan el tiempo ni te lo piden: usá Torricelli.\nv² = v₀² + 2aΔs"],
         ["Reemplazá",`v² = ${v0}² + 2 × ${num(a)} × ${ds}\nv² = ${v0*v0} + ${num(2*a*ds)} = ${v*v}`],
         ["Raíz cuadrada",`v = √${v*v}`]],
      r:`${v} m/s`, chk:{v0,a,ds,v}};
  }
}

/* Frenada: a partir de la velocidad y la distancia (como el ejercicio 67) */
function frena(){
  for(let i=0;i<5000;i++){
    const kmh=azar([36,54,72,90,108]), ms=kmh/3.6, ds=azar([20,25,30,40,50,60,75,80,100,120,125,150]);
    const a100=50*ms*ms/ds;                                  // 100 × v₀² / (2Δs)
    if(!Number.isInteger(a100)) continue;
    const a=-a100/100;
    return {t:"Frenada", q:`Un automóvil marcha a ${kmh} km/h. Cuando frena, se detiene después de haber recorrido ${ds} m. Calculá la aceleración producida por los frenos.`,
      p:[["Pasá a m/s",`${kmh} ÷ 3,6 = ${ms} m/s`],
         ["Elegí la fórmula","No hay tiempo en el problema: Torricelli. Al final el auto está detenido, así que v = 0.\nv² = v₀² + 2aΔs"],
         ["Despejá a",`0 = ${ms}² + 2 × a × ${ds}\na = −[[${ms*ms}::${2*ds}]]`]],
      r:`a = ${num(a)} m/s²\nEl signo menos indica que el auto frena (la aceleración va contra la velocidad).`, chk:{kmh,ms,ds,a}};
  }
}

/* Alcance: dos móviles en el mismo sentido (como los ejercicios 24 y 26) */
function alcance(){
  const vb=rnd(8,20), dif=azar([2,4,5,8,10]), va=vb+dif, t=rnd(5,30), d0=dif*t;
  return {t:"Alcance", q:`Una moto y un camión van por la misma ruta y en el mismo sentido. La moto va a ${va} m/s y el camión a ${vb} m/s. En t = 0 la moto está ${d0} m detrás del camión. Determiná:\na) el instante en que la moto alcanza al camión;\nb) el camino que recorre la moto hasta alcanzar al camión.`,
    p:[["Poné el origen en la moto",`Moto: s = ${va}t\nCamión: s = ${d0} + ${vb}t`],
       ["a) En el encuentro las posiciones son iguales",`${va}t = ${d0} + ${vb}t\n${dif}t = ${d0}\nt = ${t} s`],
       ["b) Reemplazá en la moto",`s = ${va} × ${t} = ${num(va*t)} m`]],
    r:`a) ${t} s\nb) ${num(va*t)} m`, chk:{va,vb,d0,t,s:va*t}};
}

/* Sentidos opuestos (como el ejercicio 25) */
function opuestos(){
  const va=azar([4.5,5.5,6.5,7.5,8.5]), vb=azar([3.5,4.5,5.5,6.5]), t=rnd(5,30), resto=azar([50,100,150,200,300,450]);
  const L=(va+vb)*t+resto;
  return {t:"Sentidos opuestos", q:`Dos corredoras parten al mismo tiempo de los dos extremos de una pista recta de ${num(L)} m y corren una hacia la otra, a ${num(va)} m/s y ${num(vb)} m/s. ¿Después de cuánto tiempo la distancia entre ellas es de ${resto} m, antes de cruzarse?`,
    p:[["Funciones horarias",`Primera: s = ${num(va)}t\nSegunda (viene hacia atrás): s = ${num(L)} − ${num(vb)}t`],
       ["Distancia entre ellas",`(${num(L)} − ${num(vb)}t) − ${num(va)}t = ${resto}`],
       ["Despejá t",`${num(va+vb)}t = ${num(L-resto)}\nt = ${t} s`]],
    r:`${t} s`, chk:{va,vb,L,resto,t}};
}

/* Trenes: túnel, puente o señalero (como los ejercicios 27 y 28) */
function tren(){
  const v=azar([10,15,20,25,30]), t=rnd(6,30), total=v*t;
  const lt=azar([50,100,120,150,200].filter(x=>x<total)), lp=total-lt, kmh=num(v*3.6);
  return {t:"Trenes y puentes", q:`Un tren de ${lt} m de largo va a ${kmh} km/h. ¿Cuánto tiempo tarda en cruzar por completo un puente de ${lp} m?`,
    p:[["Pasá a m/s",`${kmh} ÷ 3,6 = ${v} m/s`],
       ["Pensá el recorrido",`Desde que entra la locomotora hasta que sale el último vagón, el tren recorre el puente más su propio largo:\n${lp} + ${lt} = ${num(total)} m`],
       ["Despejá el tiempo",`t = [[Δs::v]] = [[${num(total)}::${v}]] = ${t} s`]],
    r:`${t} s`, chk:{v,t,lt,lp}};
}

/* Un auto pasa a un tren (como el ejercicio 29) */
function pasar(){
  const vt=azar([10,15,20,25]), dif=azar([5,10,15,20]), t=azar([8,10,12,20]), total=dif*t;
  const la=azar([2,4,5]), lt=total-la, va=vt+dif;
  return {t:"Cruce de tren y auto", q:`Un tren de ${lt} m va a ${vt} m/s. Un auto de ${la} m va por un camino paralelo, en el mismo sentido. Desde que empieza a pasar al tren hasta que termina pasan ${t} s. Calculá la velocidad del auto.`,
    p:[["Cuánto tiene que ganarle","El auto tiene que avanzar, respecto del tren, el largo del tren más su propio largo:\n"+`${lt} + ${la} = ${total} m`],
       ["Velocidad con la que se acerca",`[[${total}::${t}]] = ${dif} m/s`],
       ["Sumá la velocidad del tren",`v = ${vt} + ${dif} = ${va} m/s`]],
    r:`${va} m/s`, chk:{vt,va,lt,la,t}};
}

/* =====================  EJERCICIOS DEL PROFE  ===================== */
const g = (titulo, items) => ({titulo, items:items.map(([id,q,r])=>({id,q,r}))});
const material = [
  g("Movimiento uniforme", [
    ["p21","Ejercicio 21. Un automóvil se mueve según la función horaria s = 50 + 8t (en unidades del SI).\na) ¿Cuál es la posición inicial y la velocidad del automóvil?\nb) ¿Cuál es su posición en el instante 20 s?\nc) ¿En qué instante pasa por la posición 650 m?\nd) ¿Qué distancia recorre durante el 10.º segundo?",
      "a) s₀ = 50 m y v = 8 m/s\nb) s = 50 + 8 × 20 = 210 m\nc) 650 = 50 + 8t → t = 75 s\nd) El 10.º segundo va de t = 9 s a t = 10 s: s(9) = 122 m y s(10) = 130 m. Recorre 8 m."],
    ["p22","Ejercicio 22. Un cuerpo se mueve según una trayectoria rectilínea, obedeciendo a la función horaria s = 60 − 10t (en unidades del SI). Determiná:\na) su posición inicial y su velocidad;\nb) su posición en el instante 3 s;\nc) el instante en que pasa por el origen de las posiciones;\nd) la distancia recorrida en el intervalo de 1 s a 10 s.",
      "a) s₀ = 60 m y v = −10 m/s. El signo menos indica que se mueve en sentido contrario al positivo.\nb) s = 60 − 10 × 3 = 30 m\nc) 60 − 10t = 0 → t = 6 s\nd) s(1) = 50 m y s(10) = −40 m. Como es un MU, no cambia de sentido: la distancia recorrida es 10 m/s × 9 s = 90 m. (El desplazamiento es −90 m: el signo menos indica que fue hacia atrás.)"],
    ["p23","Ejercicio 23. Un cuerpo se mueve sobre una recta con s = −4 + 2t (en unidades del SI). El punto A de la trayectoria está en la posición 2 m.\na) ¿Cuál es la posición del cuerpo en el instante 5 s?\nb) Determiná el instante en que el cuerpo pasa por el punto A.",
      "a) s = −4 + 2 × 5 = 6 m\nb) 2 = −4 + 2t → t = 3 s"],
    ["p24","Ejercicio 24. En una carretera, un camión y un jeep van en el mismo sentido, a 54 km/h y 72 km/h respectivamente. En t = 0 el jeep está 100 m detrás del camión. Determiná:\na) el instante en que el jeep alcanza al camión;\nb) el camino recorrido por el jeep hasta alcanzarlo.",
      "Pasá a m/s: camión 15 m/s y jeep 20 m/s. Origen en el jeep.\nJeep: s = 20t · Camión: s = 100 + 15t\na) 20t = 100 + 15t → t = 20 s\nb) s = 20 × 20 = 400 m"],
    ["p25","Ejercicio 25. Dos corredores parten al mismo instante, en sentidos opuestos, de los extremos de una pista recta de 600 m. Sus velocidades son 8,5 m/s y 6,5 m/s. Calculá después de cuánto tiempo la distancia entre ellos es de 450 m.",
      "A: s = 8,5t · B: s = 600 − 6,5t\nAntes de cruzarse: (600 − 6,5t) − 8,5t = 450\n15t = 150 → t = 10 s"],
    ["p26","Ejercicio 26. Un batallón de infantería sale del cuartel a las 5 h y marcha a 5 km/h. Una hora y media después, un soldado sale del cuartel en un jeep, por la misma carretera, a 80 km/h, para llevar una información al comandante. ¿Cuántos minutos tarda en alcanzar al batallón?",
      "Cuando sale el jeep, el batallón ya avanzó 5 × 1,5 = 7,5 km.\nJeep: s = 80t · Batallón: s = 7,5 + 5t\n80t = 7,5 + 5t → 75t = 7,5 → t = 0,1 h = 6 min"],
    ["p27","Ejercicio 27. ¿Cuánto tiempo emplea un tren de 200 m, a 180 km/h, en atravesar un túnel de 150 m? Expresá la respuesta en segundos.",
      "180 km/h = 50 m/s\nPara salir del todo recorre el túnel más su largo: 150 + 200 = 350 m\nt = 350 ÷ 50 = 7 s"],
    ["p28","Ejercicio 28. Un tren, con su locomotora y 19 vagones, se mueve a 20 m/s. La locomotora y cada vagón miden 10 m. ¿Cuánto tiempo emplea en cruzar:\na) a un señalero;\nb) un puente de 100 m de longitud?",
      "Largo del tren: 20 × 10 = 200 m\na) Frente al señalero recorre su propio largo: t = 200 ÷ 20 = 10 s\nb) En el puente recorre 200 + 100 = 300 m: t = 300 ÷ 20 = 15 s"],
    ["p29","Ejercicio 29. Un tren de 200 m va en línea recta a 20 m/s. Un automóvil de 2 m va por una trayectoria paralela, en el mismo sentido, con velocidad constante, y lo pasa. Desde que empieza a pasarlo hasta que termina transcurren 10,1 s. Calculá la velocidad del automóvil.",
      "El auto tiene que ganarle al tren su largo más el propio: 200 + 2 = 202 m\nVelocidad respecto del tren: 202 ÷ 10,1 = 20 m/s\nv = 20 + 20 = 40 m/s"],
    ["p30","Ejercicio 30. Un cazador dispara un tiro y escucha el eco 6 s después del disparo. Sabiendo que la velocidad de propagación del sonido en el aire es de 340 m/s, calculá a qué distancia del blanco se encuentra el cazador.",
      "El sonido va hasta el blanco y vuelve al cazador: recorre la distancia dos veces.\n2 × d = v × t = 340 × 6 = 2 040 m\nd = 2 040 ÷ 2 = 1 020 m\nOjo: 2 040 m es todo el recorrido de ida y vuelta. La distancia al blanco es la mitad."]]),
  g("Velocidad y aceleración (MUV)", [
    ["p46","Ejercicio 46. Un punto material en movimiento rectilíneo posee una velocidad que obedece a la función v = 40 − 10t. Determiná (en unidades del SI):\na) la velocidad inicial;\nb) la aceleración;\nc) la velocidad en el instante 5 s;\nd) el instante en que el punto material cambia de sentido;\ne) la clasificación del movimiento (acelerado o retardado) en los instantes 2 s y 6 s.",
      "Comparás con v = v₀ + at.\na) v₀ = 40 m/s\nb) a = −10 m/s²\nc) v = 40 − 10 × 5 = −10 m/s (ya va en sentido contrario al positivo)\nd) Cambia de sentido cuando v = 0: 40 − 10t = 0 → t = 4 s\ne) En t = 2 s: v = 20 m/s (positiva) y a = −10 (negativa). Signos contrarios → retardado.\nEn t = 6 s: v = −20 m/s y a = −10 m/s². Signos iguales → acelerado."],
    ["p47","Ejercicio 47. La velocidad de un móvil en función del tiempo se indica en la siguiente tabla:\nt (s):     0  |  2  |  4  |  6  |  8  |  10\nv (m/s):  5  |  9  |  13  |  17  |  21  |  25\nDeterminá la función horaria de la velocidad de ese móvil.",
      "Cada 2 s la velocidad aumenta 4 m/s: a = Δv ÷ Δt = 4 ÷ 2 = 2 m/s² (siempre igual, es un MUV).\nLa velocidad inicial es la de t = 0: v₀ = 5 m/s.\nv = v₀ + at → v = 5 + 2t\nControl: con t = 10 s da 5 + 20 = 25 m/s, igual que la tabla."],
    ["p52","Ejercicio 52. Considerá las siguientes funciones horarias de la posición, donde s se mide en metros y t en segundos:\na) s = 10 + 4t + 3t²\nb) s = −8 + t − 5t²\nc) s = 1 − t²\nd) s = 4t²\nHallá la función horaria de la velocidad de cada una de ellas.",
      "Comparás con s = s₀ + v₀t + ½at²: el número de t es v₀ y el número de t² es a ÷ 2, así que a = el doble de ese número.\na) v₀ = 4 y a = 6 → v = 4 + 6t\nb) v₀ = 1 y a = −10 → v = 1 − 10t\nc) v₀ = 0 y a = −2 → v = −2t\nd) v₀ = 0 y a = 8 → v = 8t"],
    ["p53","Ejercicio 53. Un cuerpo se desplaza sobre una trayectoria rectilínea obedeciendo a la función horaria s = −40 − 2t + 2t² en unidades del SI. Se pide:\na) la posición inicial, la velocidad inicial y la aceleración del cuerpo;\nb) la función horaria de la velocidad;\nc) el instante en que el cuerpo pasa por el origen de las posiciones.",
      "a) s₀ = −40 m y v₀ = −2 m/s. El número de t² es 2 = a ÷ 2, entonces a = 4 m/s².\nb) v = −2 + 4t\nc) s = 0 → 2t² − 2t − 40 = 0. Dividí todo por 2: t² − t − 20 = 0 → (t − 5)(t + 4) = 0\nt = 5 s o t = −4 s. El tiempo negativo no sirve: t = 5 s."],
    ["p66","Ejercicio 66. Una bicicleta tiene una velocidad inicial de 4 m/s y adquiere una aceleración constante de 1,8 m/s². ¿Cuál es su velocidad después de recorrer 50 m?",
      "No hay tiempo en el problema: usá Torricelli.\nv² = v₀² + 2aΔs\nv² = 4² + 2 × 1,8 × 50 = 16 + 180 = 196\nv = √196 = 14 m/s"],
    ["p67","Ejercicio 67. Un automóvil marcha a una velocidad de 72 km/h. Cuando frena, se detiene después de haber recorrido 50 m. Calculá la aceleración producida por los frenos.",
      "Primero pasá a m/s: 72 ÷ 3,6 = 20 m/s.\nAl final está detenido: v = 0. Torricelli: v² = v₀² + 2aΔs\n0 = 20² + 2 × a × 50 → 0 = 400 + 100a → a = −4 m/s²\nEl signo menos indica que frena (aceleración contraria a la velocidad)."]])
];

/* Une estos ejercicios con los de libro.js, por tema y en orden de número */
function unir(){
  const conNum = x => Object.assign({n:+x.id.slice(1)}, x);
  const todos = [...material, ...(window.LIBRO||[])];
  const temas = [["Velocidad media",5,20],["Movimiento uniforme",21,30],["Gráficos del movimiento uniforme",31,41],
    ["Velocidad y aceleración",42,53],["Movimiento variado",54,72],["Gráficos de velocidad",73,82],
    ["Gráficos de posición y aceleración",83,90],["Lanzamiento vertical y caída libre",91,110]];
  const its = todos.flatMap(g=>g.items).map(conNum).sort((a,b)=>a.n-b.n);
  return temas.map(([titulo,a,b])=>({titulo, items:its.filter(x=>x.n>=a && x.n<=b)}));
}

/* =====================  MATERIA  ===================== */
const q = (id,b,s,preg,o,e) => ({id,b,s,q:preg,o,e});
const S1="Posición y velocidad", S2="Movimiento uniforme (MU)", S3="Movimiento uniformemente variado (MUV)", S4="Acelerado, retardado y cambio de sentido";
window.MATERIA = {
  nombre:"Física (Cinemática)", corto:"Física", titulo:"Dina Física", clave:"dinaFisicaCPA.v1",
  pie:"Curso de admisión · Física · Cinemática",
  resumenSub:"fórmulas y lo más importante de MU y MUV",
  muestraCorta:"v = v₀ + at", muestra:"s = s₀ + v₀t + ½at²\nv² = v₀² + 2aΔs",
  temas:{
    k1:{nom:"Posición y velocidad", sub:"distancia, desplazamiento y km/h", c:"var(--b1)", s:"var(--b1s)"},
    k2:{nom:"Movimiento uniforme", sub:"s = s₀ + vt", c:"var(--b2)", s:"var(--b2s)"},
    k3:{nom:"Movimiento variado", sub:"v = v₀ + at y Torricelli", c:"var(--b3)", s:"var(--b3s)"},
    k4:{nom:"Sentido y clasificación", sub:"acelerado, retardado y v = 0", c:"var(--b4)", s:"var(--b4s)"}
  },
  banco:[
q("p1","k1",S1,"¿Qué es la trayectoria?",["La línea que forman las posiciones que ocupa un cuerpo durante el movimiento","La distancia entre el punto de salida y el de llegada","La rapidez con que se mueve un cuerpo","El tiempo que dura el movimiento"],"La trayectoria depende del sistema de referencia: la caída de una bomba es vertical para el piloto y parabólica para quien está en el suelo."),
q("p2","k1",S1,"Un cuerpo se mueve en línea recta y siempre en el mismo sentido. El desplazamiento y el camino recorrido son…",["Iguales","Distintos, siempre","El desplazamiento es el doble","El camino recorrido es cero"],"Si invierte el sentido, dejan de ser iguales."),
q("p3","k1",S1,"Una persona camina 400 m hacia el este y después 300 m hacia el norte. ¿Cuánto vale su desplazamiento?",["500 m","700 m","100 m","350 m"],"Es la diagonal: 400² + 300² = 250 000 → 500 m. El camino recorrido sí es 700 m."),
q("p4","k1",S1,"¿Cuál es la unidad de la velocidad en el Sistema Internacional?",["m/s","km/h","m/s²","m"],"La unidad de la aceleración es m/s²."),
q("p5","k1",S1,"Para pasar de km/h a m/s hay que…",["Dividir por 3,6","Multiplicar por 3,6","Dividir por 36","Multiplicar por 60"],"Y para pasar de m/s a km/h se multiplica por 3,6."),
q("p6","k1",S1,"¿Cuántos m/s son 108 km/h?",["30 m/s","108 m/s","388,8 m/s","3 m/s"],"108 ÷ 3,6 = 30."),
q("p7","k1",S1,"Un automóvil recorre 180 km en 2,5 h. ¿Cuál es su velocidad media?",["72 km/h","450 km/h","90 km/h","7,2 km/h"],"vₘ = Δs ÷ Δt = 180 ÷ 2,5 = 72 km/h."),
q("p8","k1",S1,"¿Qué fórmula da la velocidad media?",["La variación de la posición dividida por el tiempo empleado","El tiempo dividido por la distancia","La posición final por el tiempo","La suma de todas las velocidades"],"vₘ = Δs ÷ Δt."),
q("p9","k1",S1,"Si la velocidad escalar es negativa (v < 0), el cuerpo…",["Se mueve en sentido contrario al positivo de la trayectoria","Está detenido","Se mueve más lento","Se mueve hacia el origen"],"El signo solo indica el sentido: movimiento retrógrado."),
q("p10","k1",S1,"Si decimos que la velocidad media de un viaje fue 70 km/h, ¿significa que siempre iba a 70 km/h?",["No: es un promedio de todo el recorrido","Sí, siempre","Solo si no frenó","Solo en las rectas"],"Durante el viaje la velocidad instantánea pudo ser mayor o menor."),
q("u1","k2",S2,"En el movimiento uniforme, ¿qué se mantiene constante?",["La velocidad","La aceleración","La posición","El tiempo"],"Recorre distancias iguales en tiempos iguales."),
q("u2","k2",S2,"En un movimiento uniforme, la aceleración vale…",["Cero","Lo mismo que la velocidad","Una constante distinta de cero","Un valor negativo"],"Si la velocidad no cambia, no hay aceleración."),
q("u3","k2",S2,"¿Cuál es la función horaria de la posición del MU?",["s = s₀ + vt","s = s₀ + v₀t + ½at²","v = v₀ + at","v² = v₀² + 2aΔs"],"Es de primer grado en t."),
q("u4","k2",S2,"En s = 20 + 4t (SI), ¿cuánto vale la posición inicial?",["20 m","4 m","24 m","0 m"],"s₀ es el número sin t: la posición cuando t = 0."),
q("u5","k2",S2,"En s = 20 + 4t (SI), ¿cuánto vale la velocidad?",["4 m/s","20 m/s","24 m/s","2 m/s"],"v es el número que multiplica a t."),
q("u6","k2",S2,"En s = 60 − 10t, ¿qué indica el signo menos de la velocidad?",["Que se mueve en sentido contrario al positivo","Que está frenando","Que está detenido","Que parte del origen"],"v = −10 m/s: el cuerpo va hacia atrás."),
q("u7","k2",S2,"Para saber cuándo pasa un cuerpo por el origen de las posiciones, ¿qué hacés?",["Igualás s = 0","Igualás t = 0","Igualás v = 0","Igualás a = 0"],"En el origen la posición vale 0."),
q("u8","k2",S2,"En s = 60 − 10t, ¿en qué instante pasa por el origen?",["6 s","60 s","−6 s","10 s"],"60 − 10t = 0 → t = 6 s."),
q("u9","k2",S2,"En s = 60 − 10t, ¿cuál es la posición en t = 3 s?",["30 m","90 m","50 m","0 m"],"60 − 10 × 3 = 30."),
q("u10","k2",S2,"Si el eco se escucha 6 s después del grito, ¿cuánto tiempo tardó el sonido en llegar hasta la pared?",["3 s","6 s","12 s","2 s"],"El sonido va y vuelve: la ida lleva la mitad del tiempo."),
q("u11","k2",S2,"¿Cómo es el gráfico de s en función de t en un MU?",["Una recta inclinada","Una parábola","Una recta horizontal","Una curva cerrada"],"Es una función de primer grado."),
q("u12","k2",S2,"¿Cómo es el gráfico de v en función de t en un MU?",["Una recta horizontal","Una recta inclinada","Una parábola","Un punto"],"La velocidad es constante."),
q("m1","k3",S3,"En el MUV, ¿qué se mantiene constante?",["La aceleración","La velocidad","La posición","La distancia recorrida por segundo"],"La velocidad varía lo mismo en tiempos iguales."),
q("m2","k3",S3,"¿Cuál es la unidad de la aceleración en el SI?",["m/s²","m/s","km/h","m"],"Mide cuántos m/s cambia la velocidad cada segundo."),
q("m3","k3",S3,"La velocidad de un cuerpo pasa de 5 m/s a 20 m/s en 3 s. ¿Cuál es su aceleración media?",["5 m/s²","15 m/s²","3 m/s²","7,5 m/s²"],"a = Δv ÷ Δt = (20 − 5) ÷ 3 = 5."),
q("m4","k3",S3,"¿Cuál es la función horaria de la velocidad del MUV?",["v = v₀ + at","s = s₀ + vt","s = s₀ + v₀t + ½at²","v² = v₀² + 2aΔs"],"Es de primer grado en t."),
q("m5","k3",S3,"¿Cuál es la función horaria de la posición del MUV?",["s = s₀ + v₀t + ½at²","s = s₀ + vt","v = v₀ + at","v = Δs ÷ Δt"],"Es de segundo grado en t."),
q("m6","k3",S3,"¿Cómo se llama la ecuación v² = v₀² + 2aΔs?",["Ecuación de Torricelli","Función horaria","Ley de Coulomb","Teorema de Pitágoras"],"Relaciona v, v₀, a y Δs, sin el tiempo."),
q("m7","k3",S3,"¿Cuándo conviene usar Torricelli?",["Cuando el problema no da ni pide el tiempo","Cuando no hay aceleración","Cuando la velocidad es constante","Siempre, es la única fórmula"],"Si hay tiempo, usás las funciones horarias."),
q("m8","k3",S3,"En s = −40 − 2t + 2t², ¿cuánto vale la aceleración?",["4 m/s²","2 m/s²","−2 m/s²","−40 m/s²"],"El número de t² es a ÷ 2. Entonces a = 2 × 2 = 4."),
q("m9","k3",S3,"En s = −40 − 2t + 2t², ¿cuánto vale la velocidad inicial?",["−2 m/s","2 m/s","−40 m/s","4 m/s"],"v₀ es el número que acompaña a t."),
q("m10","k3",S3,"Si s = 10 + 4t + 3t², ¿cuál es la función horaria de la velocidad?",["v = 4 + 6t","v = 4 + 3t","v = 10 + 4t","v = 4 + 6t²"],"v₀ = 4 y a = 2 × 3 = 6."),
q("m11","k3",S3,"Una tabla muestra v = 5, 9, 13 m/s en t = 0, 2, 4 s. ¿Cuál es la aceleración?",["2 m/s²","4 m/s²","5 m/s²","9 m/s²"],"Cada 2 s sube 4 m/s: a = 4 ÷ 2 = 2."),
q("m12","k3",S3,"Un auto a 20 m/s frena hasta detenerse en 50 m. ¿Cuál es su aceleración?",["−4 m/s²","4 m/s²","−8 m/s²","−2 m/s²"],"0 = 20² + 2a × 50 → a = −400 ÷ 100 = −4."),
q("m13","k3",S3,"Si s = 4t², ¿cuál es la función horaria de la velocidad?",["v = 8t","v = 4t","v = 4","v = 2t"],"v₀ = 0 y a = 2 × 4 = 8."),
q("c1","k4",S4,"¿Cuándo un movimiento es acelerado?",["Cuando v y a tienen el mismo signo","Cuando a es positiva","Cuando v es positiva","Cuando a vale cero"],"Lo que importa es comparar los dos signos."),
q("c2","k4",S4,"¿Cuándo un movimiento es retardado?",["Cuando v y a tienen signos contrarios","Cuando a es negativa","Cuando v es negativa","Cuando la velocidad es constante"],"El módulo de la velocidad disminuye."),
q("c3","k4",S4,"¿Cómo se halla el instante en que un cuerpo cambia de sentido?",["Se iguala v = 0","Se iguala s = 0","Se iguala a = 0","Se iguala t = 0"],"Para invertir el sentido, la velocidad pasa por cero."),
q("c4","k4",S4,"Si v = 40 − 10t, ¿en qué instante cambia de sentido?",["4 s","40 s","10 s","−4 s"],"40 − 10t = 0 → t = 4 s."),
q("c5","k4",S4,"Con v = 40 − 10t, ¿cómo es el movimiento en t = 2 s?",["Retardado","Acelerado","Uniforme","Está detenido"],"v = 20 (positiva) y a = −10 (negativa): signos contrarios."),
q("c6","k4",S4,"Con v = 40 − 10t, ¿cómo es el movimiento en t = 6 s?",["Acelerado","Retardado","Uniforme","Está detenido"],"v = −20 y a = −10: los dos negativos, signos iguales."),
q("c7","k4",S4,"Un cuerpo tiene v < 0 y a < 0. ¿Cómo es su movimiento?",["Acelerado, aunque la aceleración sea negativa","Retardado, porque a es negativa","Uniforme","Está detenido"],"Se compara el signo de v con el de a: son iguales."),
q("c8","k4",S4,"Un cuerpo tiene v > 0 y a > 0. ¿Cómo es su movimiento?",["Acelerado, en el sentido positivo","Retardado, en el sentido positivo","Acelerado, en sentido contrario al positivo","Uniforme"],"Signos iguales: acelerado. v > 0: va en el sentido positivo."),
q("c9","k4",S4,"En un movimiento retardado, el módulo de la velocidad…",["Disminuye","Aumenta","No cambia","Vale cero siempre"],"El cuerpo va frenando."),
q("c10","k4",S4,"Si s = 6 − 5t + t², ¿en qué instante cambia de sentido?",["2,5 s","5 s","6 s","1 s"],"v = −5 + 2t. Con v = 0: t = 2,5 s."),
q("c11","k4",S4,"Cuando un cuerpo cambia de sentido, la velocidad…",["Pasa por cero y cambia de signo","Pasa por cero y sigue con el mismo signo","Se vuelve infinita","No cambia"],"Por eso se iguala v = 0."),
q("c12","k4",S4,"¿Qué NO alcanza para saber si un movimiento es acelerado o retardado?",["Mirar solo el signo de la aceleración","Mirar el signo de v y el de a","Calcular v en ese instante","Conocer la función v(t)"],"Hay que mirar los dos signos a la vez.")
  ],
  resumen:[
    {tema:"k1", notas:[
      {t:"Posición y trayectoria", d:"La **trayectoria** es la línea que forman las posiciones del cuerpo. La **posición** s mide dónde está respecto del origen.\n**Desplazamiento:** distancia en línea recta entre la posición inicial y la final.\n**Camino recorrido:** lo que realmente anduvo. Si va siempre en el mismo sentido y en línea recta, son iguales."},
      {t:"Velocidad media", d:"vₘ = [[Δs::Δt]] = [[s₂ − s₁::t₂ − t₁]]\nUnidad en el SI: m/s. También se usa km/h."},
      {t:"Pasar de unidad", d:"km/h → m/s: **÷ 3,6**\nm/s → km/h: **× 3,6**\nEjemplos: 72 km/h = 20 m/s · 30 m/s = 108 km/h"},
      {t:"Signo de la velocidad", d:"v > 0: va en el sentido positivo (progresivo).\nv < 0: va en sentido contrario (retrógrado)."}]},
    {tema:"k2", notas:[
      {t:"Movimiento uniforme (MU)", d:"La velocidad es constante y distinta de cero. Recorre distancias iguales en tiempos iguales. a = 0."},
      {t:"Función horaria", d:"**s = s₀ + vt**\ns₀: posición inicial (t = 0) · v: velocidad."},
      {t:"Pasos típicos", d:"**Posición en un instante:** reemplazá t.\n**Pasa por el origen:** s = 0 y despejá t.\n**Distancia recorrida:** en un MU es v × Δt (sin signo)."},
      {t:"Eco", d:"El sonido va y vuelve: 2d = v × t, entonces **d = [[v · t::2]]**."},
      {t:"Gráficos", d:"s en función de t: recta inclinada. v en función de t: recta horizontal."},
      {t:"Ojo", ojo:true, d:"En s = 60 − 10t la distancia recorrida de 1 s a 10 s es 90 m (positiva); el desplazamiento es −90 m.\nEn el eco no olvides dividir por 2."}]},
    {tema:"k3", notas:[
      {t:"Aceleración", d:"a = [[Δv::Δt]] = [[v₂ − v₁::t₂ − t₁]]\nUnidad en el SI: m/s². En el MUV es constante y distinta de cero."},
      {t:"Las tres fórmulas del MUV", d:"**v = v₀ + at**\n**s = s₀ + v₀t + ½at²**\n**v² = v₀² + 2aΔs**   (Torricelli: no lleva tiempo)"},
      {t:"Leer los números de s(t)", d:"En s = s₀ + v₀t + ½at²:\nel número solo es **s₀**\nel número de t es **v₀**\nel número de t² es **a ÷ 2**, entonces a = el doble.\nEjemplo: s = −40 − 2t + 2t² → s₀ = −40 m · v₀ = −2 m/s · a = 4 m/s²"},
      {t:"De s(t) a v(t)", d:"v = v₀ + at\nEjemplo: s = 10 + 4t + 3t² → v = 4 + 6t"},
      {t:"Tabla de velocidades", d:"Calculá a = Δv ÷ Δt con dos datos cualesquiera (debe dar siempre lo mismo). v₀ es el dato de t = 0."},
      {t:"¿Qué fórmula elijo?", d:"Si hay tiempo: las funciones horarias.\nSi no hay tiempo (ni lo piden): Torricelli.\nSi frena hasta detenerse: v = 0."},
      {t:"Ojo", ojo:true, d:"El número de t² NO es la aceleración: es la mitad.\nAntes de reemplazar, pasá todo a m/s y m/s²."}]},
    {tema:"k4", notas:[
      {t:"Cambio de sentido", d:"El cuerpo cambia de sentido cuando **v = 0**. Con v = 40 − 10t: 40 − 10t = 0 → t = 4 s."},
      {t:"Acelerado o retardado", d:"Se comparan los signos de v y a en ese instante:\n**Mismo signo** → acelerado (la rapidez aumenta).\n**Signos contrarios** → retardado (la rapidez disminuye)."},
      {t:"Ejemplo: v = 40 − 10t", d:"t = 2 s: v = 20 y a = −10 → retardado.\nt = 4 s: v = 0 → cambia de sentido.\nt = 6 s: v = −20 y a = −10 → acelerado."},
      {t:"Ojo", ojo:true, d:"Una aceleración negativa no siempre frena: si v también es negativa, el movimiento es acelerado."}]}
  ],
  material:{titulo:"Ejercicios del libro", sub:"cinemática: del 5 al 110, con respuestas", grupos:unir(), marcarClase:true},
  ejercicios:{titulo:"Practicar", sub:"con números nuevos, paso a paso",
    ayuda:"Primero resolvé en el cuaderno. Después mirá la solución y marcá cómo te fue.",
    aMedias:"el camino estaba bien pero hubo un error de cuenta o de signo.",
    tipos:[
      {id:"conv", nom:"Unidades y velocidad media", sub:"km/h, m/s y Δs ÷ Δt", gen:conv},
      {id:"mu", nom:"Movimiento uniforme", sub:"s = s₀ + vt (como el 22)", gen:mu},
      {id:"eco", nom:"Eco", sub:"el sonido va y vuelve (como el 30)", gen:eco},
      {id:"alcance", nom:"Alcance", sub:"mismo sentido (como el 24 y el 26)", gen:alcance},
      {id:"opuestos", nom:"Sentidos opuestos", sub:"uno va y otro viene (como el 25)", gen:opuestos},
      {id:"tren", nom:"Trenes y puentes", sub:"sumar el largo del tren (como el 27 y el 28)", gen:tren},
      {id:"pasar", nom:"Cruce de tren y auto", sub:"hallar la velocidad (como el 29)", gen:pasar},
      {id:"tabla", nom:"Tabla de velocidades", sub:"hallar a, v₀ y v(t) (como el 47)", gen:tabla},
      {id:"vlin", nom:"Sentido y clasificación", sub:"v = v₀ + at (como el 46)", gen:vlin},
      {id:"deriv", nom:"De s(t) a v(t)", sub:"leer v₀ y a (como el 52)", gen:derivar},
      {id:"muv", nom:"MUV: posición y origen", sub:"s₀, v₀, a y s = 0 (como el 53)", gen:muv},
      {id:"torr", nom:"Torricelli", sub:"velocidad sin tiempo (como el 66)", gen:torr},
      {id:"frena", nom:"Frenada", sub:"aceleración al detenerse (como el 67)", gen:frena}
    ]},
  simulacro:{porTema:2, problemas:[["mu","eco","conv","alcance","opuestos","tren","pasar"],["vlin","tabla","deriv"],["muv","torr","frena"]]}
};
})();
