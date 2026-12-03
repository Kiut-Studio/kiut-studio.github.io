/* Dina Aritmética — Curso preparatorio de admisión, Aritmética y Álgebra. Datos para ../comun/motor.js.
   Clase 1: sistema de numeración decimal (unidad I) y números reales (unidad II).
   La primera opción de cada pregunta es la correcta. */
(function(){
"use strict";

/* =====================  NÚMEROS  ===================== */
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const azar = a => a[rnd(0,a.length-1)];
const mezclar = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rnd(0,i); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");   // 7 432
/* decimal exacto a partir de un entero: dec(743268,2) → "7 432,68" */
const dec = (n,d) => { const neg=n<0; let s=String(Math.abs(n)).padStart(d+1,"0"); let e=s.slice(0,s.length-d), f=d?s.slice(-d).replace(/0+$/,""):"";
  return (neg?"−":"")+miles(e)+(f?","+f:""); };
const U = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve","veinte","veintiuno","veintidós","veintitrés","veinticuatro","veinticinco","veintiséis","veintisiete","veintiocho","veintinueve"];
const D = ["","","","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"];
const C = ["","ciento","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];
function hasta999(n){
  if(n===100) return "cien";
  const c=Math.floor(n/100), r=n%100, p=[];
  if(c) p.push(C[c]);
  if(r) p.push(r<30 ? U[r] : D[Math.floor(r/10)]+(r%10?" y "+U[r%10]:""));
  return p.join(" ");
}
function letras(n){
  if(n===0) return "cero";
  const m=Math.floor(n/1000), r=n%1000, p=[];
  if(m===1) p.push("mil");
  else if(m) p.push(hasta999(m).replace(/veintiuno$/,"veintiún").replace(/uno$/,"un")+" mil");
  if(r) p.push(hasta999(r));
  return p.join(" ");
}
window.DINA_LETRAS = letras;

/* =====================  EJERCICIOS CON NÚMEROS NUEVOS  ===================== */
const POS = ["unidades","decenas","centenas","unidades de mil","decenas de mil","centenas de mil"];
const cifras = n => String(n).split("").map((c,i,a)=>({c:+c, e:a.length-1-i}));
const numero = () => azar([rnd(1000,9999), rnd(10000,99999), rnd(100000,999999), rnd(1,99)*1000+rnd(1,99)]);
function descomponer(){
  const n=numero(), partes=cifras(n).filter(x=>x.c);
  return {t:"Valor posicional", q:`Descomponé completamente el número ${miles(n)}.`,
    p:[["Posiciones", cifras(n).map(x=>`${x.c} → ${POS[x.e]}`).join("\n")],
       ["Cada cifra por su potencia de 10", partes.map(x=>`${x.c} × 10${"⁰¹²³⁴⁵"[x.e]} = ${miles(x.c*10**x.e)}`).join("\n")]],
    r:`${miles(n)} = ${partes.map(x=>miles(x.c*10**x.e)).join(" + ")}`};
}
function valor(){
  const dig=mezclar([1,2,3,4,5,6,7,8,9]).slice(0,rnd(3,6)), n=+dig.join(""), i=rnd(0,dig.length-1), e=dig.length-1-i;
  return {t:"Valor de una cifra", q:`¿Cuál es el valor del ${dig[i]} en el número ${miles(n)}?`,
    p:[["Posición", `El ${dig[i]} está en las ${POS[e]} (10${"⁰¹²³⁴⁵"[e]}).`],["Multiplicá", `${dig[i]} × ${miles(10**e)}`]],
    r:`Vale ${miles(dig[i]*10**e)}.`};
}
function aLetras(){
  const n=numero(), m=Math.floor(n/1000), r=n%1000;
  return {t:"Escribir en letras", q:`Escribí en letras: ${miles(n)}`,
    p:[["Separá en miles y resto", `Miles: ${m}\nResto: ${r}`]], r:letras(n)};
}
function aCifras(){
  const n=numero(), m=Math.floor(n/1000), r=n%1000;
  return {t:"Escribir en cifras", q:`Escribí en cifras: "${letras(n)}"`,
    p:[["Miles", `${m} mil`],["Resto (siempre tres lugares)", String(r).padStart(3,"0")]], r:miles(n)};
}
function operar(){
  const k=azar(["+","−","×","÷"]);
  if(k==="+"||k==="−"){
    let a=rnd(500,9000), b=rnd(1,99)*azar([1,10]); if(k==="−" && b>a) [a,b]=[b,a];
    const v=k==="+"?a+b:a-b;
    return {t:"Operaciones con decimales", q:`Resolvé: ${dec(a,2)} ${k} ${dec(b,2)}`,
      p:[["Alineá las comas", "Completá con ceros para que los dos tengan dos decimales."]], r:dec(v,2)};
  }
  if(k==="×"){
    const a=rnd(11,999), b=rnd(2,99);
    return {t:"Operaciones con decimales", q:`Resolvé: ${dec(a,1)} × ${dec(b,1)}`,
      p:[["Multiplicá sin comas", `${a} × ${b} = ${miles(a*b)}`],["Poné la coma", "Contá los decimales de los dos números y separá esa cantidad en el resultado."]], r:dec(a*b,2)};
  }
  const d=rnd(2,12), c=rnd(4,90);
  return {t:"Operaciones con decimales", q:`Resolvé: ${dec(d*c,1)} ÷ ${dec(d,1)}`,
    p:[["Quitá la coma del divisor", `Multiplicá los dos por 10: ${miles(d*c)} ÷ ${d}`]], r:String(c)};
}
function problema(){
  const caso=rnd(0,2);
  if(caso===0){ const a=rnd(105,900), b=rnd(105,900);
    return {t:"Problema con suma", q:`Sofi recorrió ${dec(a,2)} km por la mañana y ${dec(b,2)} km por la tarde. ¿Cuántos kilómetros recorrió en total?`,
      p:[["Planteo", `${dec(a,2)} + ${dec(b,2)}`]], r:`${dec(a+b,2)} km`}; }
  if(caso===1){ const t=rnd(150,300), g=rnd(15,140);
    return {t:"Problema con resta", q:`Una botella tenía ${dec(t,2)} L y se usaron ${dec(g,2)} L. ¿Cuánto queda?`,
      p:[["Planteo", `${dec(t,2)} − ${dec(g,2)}`]], r:`${dec(t-g,2)} L`}; }
  const p=azar([2,3,4,5,6]), n=rnd(8,60);
  return {t:"Problema con división", q:`Se reparten ${dec(p*n,1)} kg de arroz en paquetes de ${dec(p,1)} kg. ¿Cuántos paquetes salen?`,
    p:[["Planteo", `${dec(p*n,1)} ÷ ${dec(p,1)}`],["Sin comas", `${p*n} ÷ ${p}`]], r:`${n} paquetes`};
}
function clasificar(){
  const NAT="ℕ, ℤ, ℚ y ℝ", ENT="ℤ, ℚ y ℝ", RAC="ℚ y ℝ", IRR="I (irracional) y ℝ";
  const k=rnd(0,6), a=rnd(2,40);
  const noCuad=azar([2,3,5,6,7,10,11,13,14,15,17,18,19,20]), raiz=rnd(2,12);
  const [x,v,por]=[
    [String(a), NAT, "Es un número que sirve para contar."],
    ["−"+a, ENT, "Es entero negativo: no es natural."],
    [`${azar([1,3,5,9,11])}/${azar([2,4,8])}`, RAC, "Es una fracción que no da un número entero."],
    [dec(rnd(1,99)*10+rnd(1,9),2), RAC, "Es un decimal que termina: se puede escribir como fracción."],
    [`√${noCuad}`, IRR, `${noCuad} no es un cuadrado perfecto: los decimales no terminan ni se repiten.`],
    [`√${raiz*raiz}`, NAT, `√${raiz*raiz} = ${raiz}.`],
    [`${a*3}/3`, NAT, `${a*3} ÷ 3 = ${a}.`]][k];
  return {t:"Clasificación", q:`¿A qué conjuntos pertenece ${x}?`, p:[["Mirá el número", por]], r:v};
}
function ordenar(){
  const pool=[["−4",-4],["−3",-3],["−1,5",-1.5],["−0,5",-.5],["0",0],["0,199",.199],["0,25",.25],["0,3",.3],["1/2",.5],["1,3",1.3],["√2",Math.SQRT2],["1,5",1.5],["√3",Math.sqrt(3)],["2",2],["√5",Math.sqrt(5)],["2,75",2.75],["3",3],["π",Math.PI]];
  const s=mezclar(pool).slice(0,5), o=s.slice().sort((a,b)=>a[1]-b[1]);
  return {t:"Ordenar en la recta", q:`Ordená de menor a mayor: ${s.map(x=>x[0]).join(" ; ")}`,
    p:[["Pasá todo a decimal", s.map(x=>`${x[0]} ≈ ${String(+x[1].toFixed(3)).replace(".",",").replace("-","−")}`).join("\n")]],
    r:o.map(x=>x[0]).join(" < ")};
}
function intervalo(){
  const a=rnd(-6,3), b=a+rnd(2,6), ci=Math.random()<.5, cd=Math.random()<.5;
  const n=x=>String(x).replace("-","−"), txt=(ci?"[":"(")+n(a)+" , "+n(b)+(cd?"]":")");
  const punto=c=>c?"punto lleno (entra)":"punto vacío (no entra)";
  return {t:"Intervalos", q:`Representá en la recta el intervalo ${txt} y escribilo con desigualdades.`,
    p:[["Extremo izquierdo", `${n(a)}: ${punto(ci)}`],["Extremo derecho", `${n(b)}: ${punto(cd)}`],["Entre los dos", "Pintá todo el tramo."]],
    r:`${n(a)} ${ci?"≤":"<"} x ${cd?"≤":"<"} ${n(b)}`};
}

/* =====================  EJERCICIOS DEL MATERIAL  ===================== */
const g = (titulo, items) => ({titulo, items:items.map(([id,q,r])=>({id,q,r}))});
const material = [
  g("Unidad I · Valor posicional", [
    ["a1","Descomponé completamente:\na) 5 471\nb) 82 009\nc) 406 305","a) 5 000 + 400 + 70 + 1\nb) 80 000 + 2 000 + 9\nc) 400 000 + 6 000 + 300 + 5"],
    ["a2","¿Cuál es el valor del 9?\na) 9 305\nb) 49\nc) 4 092","a) 9 000\nb) 9\nc) 90"],
    ["a3","Completá la tabla de valor posicional:\na) 7 503\nb) 63 480\nc) 91 006","a) UM 7 · C 5 · D 0 · U 3\nb) DM 6 · UM 3 · C 4 · D 8 · U 0\nc) DM 9 · UM 1 · C 0 · D 0 · U 6"]]),
  g("Unidad I · Lectura y escritura", [
    ["a4","Escribí en letras:\na) 502\nb) 15 040\nc) 800 716","a) quinientos dos\nb) quince mil cuarenta\nc) ochocientos mil setecientos dieciséis"],
    ["a5","Escribí en cifras:\na) doscientos cuarenta mil setenta y tres\nb) cuatro coma cero nueve\nc) once mil quince","a) 240 073\nb) 4,09\nc) 11 015"],
    ["a6","Escribí en forma expandida:\na) 9 302\nb) 70 504\nc) 45 000","a) 9 × 10³ + 3 × 10² + 2 × 10⁰\nb) 7 × 10⁴ + 5 × 10² + 4 × 10⁰\nc) 4 × 10⁴ + 5 × 10³"]]),
  g("Unidad I · Decimales y problemas", [
    ["a7","Resolvé:\na) 14,08 + 0,7\nb) 3,15 − 2,08\nc) 45,7 × 0,6\nd) 32,8 ÷ 0,4","a) 14,78\nb) 1,07\nc) 27,42\nd) 82"],
    ["a8","a) Sophie recorrió 2,75 km por la mañana y 1,8 km por la tarde. ¿Total?\nb) Una botella tiene 1,5 L y se agregan 0,35 L. ¿Cuánto hay?\nc) Dividir 12,6 kg de arroz en paquetes de 0,3 kg. ¿Cuántos salen?","a) 4,55 km\nb) 1,85 L\nc) 42 paquetes"]]),
  g("Unidad I · Actividades complementarias", [
    ["c1","Descomponé:\na) 5 482\nb) 39 057\nc) 807 206","a) 5 000 + 400 + 80 + 2\nb) 30 000 + 9 000 + 50 + 7\nc) 800 000 + 7 000 + 200 + 6"],
    ["c2","Escribí en palabras:\na) 74 290\nb) 101 005\nc) 900 008\nEscribí en cifras:\nd) noventa y ocho mil trescientos quince\ne) trescientos quince mil cuarenta y dos","a) setenta y cuatro mil doscientos noventa\nb) ciento un mil cinco\nc) novecientos mil ocho\nd) 98 315\ne) 315 042"],
    ["c3","Corregí los errores de lectura:\na) 4 306 = \"cuatrocientos tres mil seis\"\nb) 57,28 = \"cincuenta y siete coma doscientos ochenta\"","a) cuatro mil trescientos seis\nb) cincuenta y siete coma veintiocho"],
    ["c4","Resolvé:\na) 12,5 + 7,35\nb) 25,4 − 13,75\nc) 3,6 × 4,5\nd) 18,9 ÷ 3","a) 19,85\nb) 11,65\nc) 16,2\nd) 6,3"],
    ["c5","a) Una caja tiene 12,5 kg de manzanas y otra 8,3 kg. ¿Total?\nb) Un ciclista recorrió 15,75 km y luego 9,2 km más. ¿Total?","a) 20,8 kg\nb) 24,95 km"]]),
  g("Unidad II · Clasificación y pertenencia", [
    ["b1","Clasificá en ℕ, ℤ, ℚ o I:\n0 · 4 · −9 · 3/7 · 2,15 · 0,333… · √5 · √16 · π · −2,5","0: ℤ, ℚ (según la clase, ℕ empieza en 1)\n4: ℕ, ℤ, ℚ\n−9: ℤ, ℚ\n3/7, 2,15, 0,333… y −2,5: ℚ\n√5 y π: I\n√16 = 4: ℕ, ℤ, ℚ"],
    ["b2","¿Verdadero o falso?\na) 7 ∈ ℕ\nb) −4 ∈ ℕ\nc) 2/3 ∈ ℤ\nd) √9 ∈ ℚ\ne) √3 ∈ ℤ\nf) π ∈ ℚ\ng) 0 ∈ ℕ (según la convención)\nh) −15 ∈ ℤ","a) V · b) F · c) F · d) V (√9 = 3) · e) F · f) F\ng) F si ℕ empieza en 1, como en la clase. Algunos libros incluyen el 0: preguntá al profe.\nh) V"]]),
  g("Unidad II · Recta, orden e intervalos", [
    ["b3","Ubicá en una recta: −6, −2, 0, 0,5, 1, √2, √9, 4","De izquierda a derecha: −6, −2, 0, 0,5, 1, √2 ≈ 1,41, √9 = 3, 4"],
    ["b4","Ordená de menor a mayor:\na) √2 ; 1,3 ; π ; 1,5\nb) −4 ; −1 ; −1,5 ; −3\nc) 0,25 ; 0,205 ; 0,3 ; 0,199","a) 1,3 < √2 < 1,5 < π\nb) −4 < −3 < −1,5 < −1\nc) 0,199 < 0,205 < 0,25 < 0,3"],
    ["b5","Dibujá el diagrama ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ e incluí: −3, 7, 1/4, √3, 0, 9/3","En ℕ: 7 y 9/3 (= 3)\nEn ℤ, fuera de ℕ: −3 y 0\nEn ℚ, fuera de ℤ: 1/4\nEn ℝ, fuera de ℚ: √3"],
    ["b6","Representá los intervalos:\na) (2, 5)\nb) [−1, 3)\nc) (√2, 4]","a) puntos vacíos en 2 y 5: 2 < x < 5\nb) lleno en −1, vacío en 3: −1 ≤ x < 3\nc) vacío en √2 ≈ 1,41, lleno en 4: √2 < x ≤ 4"]]),
  g("Unidad II · Problemas aplicados", [
    ["b7","La diagonal de un cuadrado mide √18 m. ¿Es racional o irracional? ¿Por qué?","Irracional: √18 = 3√2, y sus decimales no terminan ni se repiten."],
    ["b8","Temperaturas: 5 °C, 1,3 °C, −2 °C, −5,5 °C. Ordenalas e indicá el subconjunto.","−5,5 < −2 < 1,3 < 5\n5: ℕ · −2: ℤ · 1,3 y −5,5: ℚ"],
    ["b9","Un viaje tiene 12,5 km en auto, 3,7 km a pie y 0,6 km en bicicleta. ¿Total?","16,8 km"],
    ["b10","Una persona mide √3 m. ¿Qué tipo de número es?","Irracional (√3 ≈ 1,73)."],
    ["b11","Ubicá en la recta: 2,75 m ; √5 m ; 3 m ; 2,1 m","2,1 < √5 ≈ 2,24 < 2,75 < 3"],
    ["b12","Explicá por qué π no puede escribirse como fracción exacta.","Porque es irracional: tiene infinitos decimales sin período. 22/7 y 3,14 son solo aproximaciones."]]),
  g("Unidad II · Actividades complementarias", [
    ["d1","Clasificá: 7 · −5 · 4/9 · √3 · π · 0","7: ℕ, ℤ, ℚ\n−5: ℤ, ℚ\n4/9: ℚ\n√3 y π: I\n0: ℤ, ℚ (según la clase, ℕ empieza en 1)"],
    ["d2","Ordená de menor a mayor: −3, 0, 1/2, √2, 2, 3, π","−3 < 0 < 1/2 < √2 < 2 < 3 < π"],
    ["d3","Resolvé:\na) −8 + 15\nb) 3/5 − 1/10\nc) 2 × √4\nd) 12 ÷ 3","a) 7\nb) 6/10 − 1/10 = 5/10 = 1/2\nc) 2 × 2 = 4\nd) 4"],
    ["d4","a) Un lado de un terreno mide √18 m. ¿Cuánto es aproximadamente?\nb) Caminó 2,5 km, 3,7 km y 1,3 km. ¿Total?\nc) Ordená: −2,5 °C, 0 °C, 1,75 °C, −1 °C","a) ≈ 4,24 m\nb) 7,5 km\nc) −2,5 < −1 < 0 < 1,75"]])
];

/* =====================  MATERIA  ===================== */
const q = (id,b,s,preg,o,e) => ({id,b,s,q:preg,o,e});
const S1="Clase 1: Sistema decimal", S2="Clase 1: Lectura y operaciones", S3="Clase 1: Números reales", S4="Clase 1: Recta e intervalos";
window.MATERIA = {
  nombre:"Aritmética y Álgebra", corto:"Aritmética", titulo:"Dina Aritmética", clave:"dinaAritmetica.v1",
  pie:"Curso de admisión · Aritmética y Álgebra · Clase 1",
  resumenSub:"lo más importante de la Clase 1",
  muestraCorta:"7 × 10³ = 7000", muestra:"ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ\n7 × 10³ + 6 × 10⁻¹",
  temas:{
    n1:{nom:"Valor posicional", sub:"base 10 y potencias", c:"var(--b1)", s:"var(--b1s)"},
    n2:{nom:"Leer y operar", sub:"letras, cifras y decimales", c:"var(--b2)", s:"var(--b2s)"},
    r1:{nom:"Conjuntos numéricos", sub:"ℕ, ℤ, ℚ, I y ℝ", c:"var(--b3)", s:"var(--b3s)"},
    r2:{nom:"Recta e intervalos", sub:"ordenar y representar", c:"var(--b4)", s:"var(--b4s)"}
  },
  banco:[
q("v1","n1",S1,"¿Qué base tiene el sistema decimal?",["10","2","12","100"],"Usa diez dígitos: del 0 al 9."),
q("v2","n1",S1,"¿Qué significa que sea un sistema posicional?",["El valor de cada cifra depende de su lugar","Todas las cifras valen lo mismo","Solo sirve para contar","Las cifras se escriben en cualquier orden"],"En 55, un 5 vale 50 y el otro 5."),
q("v3","n1",S1,"¿Cuál de estos sistemas NO es posicional?",["El romano","El decimal","El binario","Ninguno"],"El romano no es posicional."),
q("v4","n1",S1,"¿Qué potencia corresponde a las centenas?",["10²","10³","10¹","10⁻²"],"Unidades 10⁰, decenas 10¹, centenas 10²."),
q("v5","n1",S1,"¿Qué potencia corresponde a los centésimos?",["10⁻²","10²","10⁻¹","10⁻³"],"Los lugares después de la coma tienen exponente negativo."),
q("v6","n1",S1,"¿Cuánto es 10⁰?",["1","0","10","No existe"],"Todo número distinto de cero elevado a 0 es 1."),
q("v7","n1",S1,"En 7 432,68, ¿qué cifra está en los décimos?",["6","8","2","4"],"El primer lugar después de la coma."),
q("v8","n1",S1,"¿Cuál es el valor del 4 en 7 432,68?",["400","4","40","4 000"],"4 × 10² = 400."),
q("v9","n1",S1,"¿Qué número es 3 × 10³ + 5 × 10¹ + 2 × 10⁰?",["3 052","352","3 520","30 052"],"No hay centenas: va un 0."),
q("v10","n1",S1,"¿Qué número es 4 × 10⁰ + 9 × 10⁻²?",["4,09","4,9","49","0,49"],"No hay décimos: va un 0."),
q("l1","n2",S2,"¿Cómo se lee 23 051?",["veintitrés mil cincuenta y uno","veintitrés mil quinientos uno","dos mil trescientos cincuenta y uno","veintitrés coma cincuenta y uno"],"Primero los miles (23) y después el resto (051)."),
q("l2","n2",S2,"¿Cómo se lee 0,07?",["cero coma cero siete","cero coma siete","siete","cero coma setenta"],"El cero después de la coma también se dice."),
q("l3","n2",S2,"\"Once mil quince\" en cifras es…",["11 015","11 150","1 115","110 015"],"Después de los miles van siempre tres lugares."),
q("l4","n2",S2,"¿Cuál es la lectura correcta de 4 306?",["cuatro mil trescientos seis","cuatrocientos tres mil seis","cuatro mil treinta y seis","cuarenta y tres mil seis"],"4 miles y 306."),
q("l5","n2",S2,"Al sumar o restar decimales, ¿qué tenés que alinear?",["Las comas","La última cifra","La primera cifra","Nada"],"Así sumás décimos con décimos."),
q("l6","n2",S2,"¿Cuánto es 14,08 + 0,7?",["14,78","14,15","15,08","14,087"],"0,7 = 0,70."),
q("l7","n2",S2,"¿Cuánto es 45,7 × 0,6?",["27,42","274,2","2,742","27,12"],"457 × 6 = 2 742, con dos decimales."),
q("l8","n2",S2,"¿Cuánto es 32,8 ÷ 0,4?",["82","8,2","0,82","820"],"Es lo mismo que 328 ÷ 4."),
q("l9","n2",S2,"Según el principio de unicidad, ¿cuántas formas estándar de escribirse tiene un número?",["Una sola","Dos","Diez","Infinitas"],"Es el principio de unicidad de representación."),
q("l10","n2",S2,"\"El número es la suma de los valores de sus cifras\" es el principio de…",["Aditividad","Posicionalidad","Unicidad","Base 10"],"7 432 = 7 000 + 400 + 30 + 2."),
q("c1","r1",S3,"¿Qué es un conjunto?",["Una colección definida de elementos","Una operación","Un número decimal","Una recta"],"Los conjuntos sirven para clasificar números."),
q("c2","r1",S3,"A = {2, 4, 6, 8} está escrito por…",["Extensión","Comprensión","Diagrama de Venn","Intervalo"],"Por extensión se nombran los elementos."),
q("c3","r1",S3,"B = {x | x es impar} está escrito por…",["Comprensión","Extensión","Intervalo","Recta"],"Por comprensión se dice qué cumplen."),
q("c4","r1",S3,"¿Cuál de estos es un número entero pero no natural?",["−3","3","1/2","√2"],"Los enteros incluyen los negativos."),
q("c5","r1",S3,"¿Cuál es irracional?",["√5","√16","0,333…","3/7"],"√5 tiene infinitos decimales sin período."),
q("c6","r1",S3,"0,333… es un número…",["Racional","Irracional","Natural","Entero"],"Es periódico: vale 1/3."),
q("c7","r1",S3,"¿Cuál es la cadena correcta?",["ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ","ℤ ⊂ ℕ ⊂ ℚ ⊂ ℝ","ℝ ⊂ ℚ ⊂ ℤ ⊂ ℕ","ℕ ⊂ ℚ ⊂ ℤ ⊂ ℝ"],"Cada conjunto está dentro del siguiente."),
q("c8","r1",S3,"Los reales se forman uniendo…",["Racionales e irracionales","Naturales y enteros","Solo fracciones","Enteros e irracionales solamente"],"ℝ = ℚ ∪ I."),
q("c9","r1",S3,"¿Qué es un número racional?",["El que se puede escribir como fracción a/b, con b distinto de 0","El que no se puede escribir como fracción","Solo los positivos","Solo los decimales infinitos"],"a y b son enteros."),
q("c10","r1",S3,"√9 es…",["Natural, porque vale 3","Irracional, porque tiene raíz","Solo real","Entero negativo"],"Primero calculá la raíz y después clasificá."),
q("o1","r2",S4,"En la recta numérica, ¿dónde están los números mayores?",["A la derecha","A la izquierda","Arriba del cero","En cualquier lado"],"Hacia la derecha los números crecen."),
q("o2","r2",S4,"¿Cuál es mayor: −1 o −4?",["−1","−4","Son iguales","No se puede saber"],"−1 está más a la derecha."),
q("o3","r2",S4,"√2 vale aproximadamente…",["1,41","1,73","2,23","3,14"],"√3 ≈ 1,73 y √5 ≈ 2,24."),
q("o4","r2",S4,"¿Cuál es el menor?",["0,199","0,205","0,25","0,3"],"Compará: 0,199 · 0,205 · 0,250 · 0,300."),
q("o5","r2",S4,"En el intervalo (2, 5), ¿entra el 2?",["No: el paréntesis deja afuera el extremo","Sí, siempre","Solo si es entero","Entra el 2 pero no el 5"],"Paréntesis: extremo abierto."),
q("o6","r2",S4,"En [0, 3), ¿qué extremos entran?",["El 0 sí y el 3 no","Los dos","Ninguno","El 3 sí y el 0 no"],"Corchete: entra. Paréntesis: no entra."),
q("o7","r2",S4,"−1 ≤ x < 3 se escribe como…",["[−1, 3)","(−1, 3]","(−1, 3)","[−1, 3]"],"≤ lleva corchete y < lleva paréntesis."),
q("o8","r2",S4,"La recta numérica completa está formada por…",["Todos los números reales","Solo los enteros","Solo los racionales","Solo los naturales"],"No tiene huecos ni saltos."),
q("o9","r2",S4,"¿Cuál es mayor: π o 3?",["π","3","Son iguales","No se puede ubicar π"],"π ≈ 3,14."),
q("o10","r2",S4,"¿Qué diagrama muestra cómo se incluyen los conjuntos?",["El de Venn","El de barras","El de torta","El cartesiano"],"Se dibuja un conjunto dentro de otro.")
  ],
  resumen:[
    {tema:"n1", notas:[
      {t:"Sistema decimal", d:"**Posicional** y de **base 10**. Dígitos: 0 a 9. El romano no es posicional."},
      {t:"Potencias", d:"Unidades 10⁰ · decenas 10¹ · centenas 10² · unidades de mil 10³\nDécimos 10⁻¹ · centésimos 10⁻² · milésimos 10⁻³"},
      {t:"Ejemplo: 7 432,68", d:"7 × 10³ + 4 × 10² + 3 × 10¹ + 2 × 10⁰ + 6 × 10⁻¹ + 8 × 10⁻²"},
      {t:"Principios", d:"Posicionalidad, base 10, aditividad (se suman los valores) y unicidad de representación."}]},
    {tema:"n2", notas:[
      {t:"Lectura", d:"23 051 → veintitrés mil cincuenta y uno\n402 → cuatrocientos dos\n13,5 → trece coma cinco\n0,07 → cero coma cero siete"},
      {t:"Decimales", d:"**+ y −:** alineá las comas.\n**×:** multiplicá sin comas y contá los decimales de los dos.\n**÷:** quitá la coma del divisor multiplicando ambos por 10, 100…"}]},
    {tema:"r1", notas:[
      {t:"Conjuntos", d:"Por extensión: {2, 4, 6, 8}\nPor comprensión: {x | x es impar}\nCon diagramas de Venn"},
      {t:"Números reales", d:"**ℕ** naturales: 1, 2, 3…\n**ℤ** enteros: …−2, −1, 0, 1, 2…\n**ℚ** racionales: fracciones, decimales exactos o periódicos\n**I** irracionales: √2, π, e\nℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ   y   ℝ = ℚ ∪ I"},
      {t:"Ojo", ojo:true, d:"Calculá antes de clasificar: √16 = 4 y 9/3 = 3 son naturales.\nEn esta clase ℕ empieza en 1. Otros libros incluyen el 0."}]},
    {tema:"r2", notas:[
      {t:"Aproximaciones útiles", d:"√2 ≈ 1,41 · √3 ≈ 1,73 · √5 ≈ 2,24 · π ≈ 3,14"},
      {t:"Intervalos", d:"(a, b): no entran los extremos → a < x < b\n[a, b]: entran los dos → a ≤ x ≤ b\n[a, b): entra a, no entra b\nEn el dibujo: punto lleno entra, punto vacío no."}]}
  ],
  material:{titulo:"Ejercicios de la clase", sub:"todos los del material, con respuestas", grupos:material},
  ejercicios:{titulo:"Practicar", sub:"con números nuevos, paso a paso",
    ayuda:"Primero resolvé en el cuaderno. Después mirá la solución y marcá cómo te fue.",
    aMedias:"el camino estaba bien pero hubo un error de cuenta o de escritura.",
    tipos:[
      {id:"desc", nom:"Descomponer", sub:"valor posicional", gen:descomponer},
      {id:"valor", nom:"Valor de una cifra", sub:"unidades, decenas, centenas…", gen:valor},
      {id:"letras", nom:"Escribir en letras", sub:"de cifras a palabras", gen:aLetras},
      {id:"cifras", nom:"Escribir en cifras", sub:"de palabras a cifras", gen:aCifras},
      {id:"oper", nom:"Operar con decimales", sub:"+ − × ÷", gen:operar},
      {id:"prob", nom:"Problemas", sub:"situaciones con decimales", gen:problema},
      {id:"clas", nom:"Clasificar números", sub:"ℕ, ℤ, ℚ, I", gen:clasificar},
      {id:"orden", nom:"Ordenar", sub:"en la recta numérica", gen:ordenar},
      {id:"inter", nom:"Intervalos", sub:"abiertos y cerrados", gen:intervalo}
    ]},
  simulacro:{porTema:2, problemas:[["desc","letras","cifras"],["oper","prob"],["clas","orden","inter"]]}
};
})();
