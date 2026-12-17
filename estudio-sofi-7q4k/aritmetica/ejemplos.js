/* Ejemplos con Dina para Aritmética (clase 1), paso a paso. Los dibujos son de Sofía.
   Cada paso es [escena, explicación]. En esta clase ℕ empieza en 1. */
(function(){
"use strict";
const img=(n,h,o)=>`<img src="../fisica-1/assets/${n}.webp" alt="" style="height:${h||40}px;width:auto;${o||""}">`;
const fila=h=>`<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-end">${h}</div>`;
const caja=(t,n,c)=>`<div style="border:3px solid ${c};border-radius:12px;padding:6px 8px;text-align:center;background:#fff;min-width:64px">${img("pancito",26)}<br><b>${t}</b><br><small>${n}</small></div>`;
const cuenta=t=>`<pre style="font:700 22px/1.35 ui-monospace,monospace;text-align:right;display:table;margin:0 auto">${t}</pre>`;

/* pancitos por cajas */
const C=caja("100","10²","#8a5cd6"), B=caja("10","10¹","#ff9a3d"), U=img("pancito",30);
const cajas=(c,b,u)=>fila(C.repeat(c)+B.repeat(b)+U.repeat(u));

/* torta cortada en 10 porciones */
const porciones=(n)=>`<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:3px;margin-bottom:10px">${[...Array(10).keys()].map(i=>`<i style="height:56px;border-radius:6px;border:2px solid #d6336c;background:${i<n?"#fff":"#ffb3cf"}"></i>`).join("")}</div>${fila(img(n?"dina":"torta",90))}`;

/* recta numérica de a a b, con Dina, puntos llenos o vacíos y un tramo pintado */
const recta=(a,b,o)=>{ o=o||{}; const x=v=>6+88*(v-a)/(b-a); let h=`<div style="position:relative;height:110px">
  <i style="position:absolute;left:2%;right:2%;top:68px;height:3px;background:#4a2a3f"></i>`;
  if(o.tramo) h+=`<i style="position:absolute;left:${x(o.tramo[0])}%;width:${x(o.tramo[1])-x(o.tramo[0])}%;top:65px;height:9px;background:#ff7eb6"></i>`;
  for(let v=a;v<=b;v++) h+=`<span style="position:absolute;left:${x(v)}%;top:78px;transform:translateX(-50%);font-weight:700;font-size:13px">${String(v).replace("-","−")}</span><i style="position:absolute;left:${x(v)}%;top:63px;width:2px;height:13px;background:#4a2a3f"></i>`;
  (o.puntos||[]).forEach(([v,lleno])=>h+=`<i style="position:absolute;left:${x(v)}%;top:69px;width:14px;height:14px;border-radius:50%;border:3px solid #d6336c;background:${lleno?"#d6336c":"#fff"};transform:translate(-50%,-50%)"></i>`);
  if(o.dina!=null) h+=`<div style="position:absolute;left:${x(o.dina)}%;top:14px;width:max-content;transform:translateX(-50%)">${img("dina_corre",44,o.espejo?"transform:scaleX(-1);":"")}</div>`;
  return h+"</div>"; };

/* casitas de los conjuntos */
const casas=(n,z,q,i)=>{ const li=a=>a.length?`<div style="font-size:20px;font-weight:700">${a.join(" &nbsp; ")}</div>`:"";
  const c=(t,col,dentro)=>`<div style="border:3px solid ${col};border-radius:14px;padding:6px 8px;margin-top:6px;background:#fff"><b style="color:${col}">${t}</b>${dentro}</div>`;
  return c("ℚ racionales","#2fae7a",li(q)+c("ℤ enteros","#ff9a3d",li(z)+c("ℕ naturales","#8a5cd6",li(n)||"&nbsp;")))+c("I irracionales","#d6336c",li(i)||"&nbsp;")+fila(img("dina_corre",44)); };

window.EJEMPLOS=[
{id:"cajas", k:"n1", titulo:"🥪 Pancitos en cajas", tema:"Valor posicional y potencias de 10",
 historia:"Dina juntó 234 pancitos con salame y los quiere guardar en cajas de 100 y bandejas de 10.",
 pasos:[
  [fila(img("pancito",60)+img("dina_corre",60)),"¿Cuántas cajas de 100, bandejas de 10 y pancitos sueltos le salen?"],
  [cajas(2,0,0),"2 cajas de 100: 2 × 10² = 200."],
  [cajas(2,3,0),"3 bandejas de 10: 3 × 10¹ = 30."],
  [cajas(2,3,4),"4 sueltos: 4 × 10⁰ = 4.\n234 = 200 + 30 + 4"]],
 ojo:"La misma cifra vale distinto según su lugar: en 222 hay 200, 20 y 2."},
{id:"torta", k:"n1", titulo:"🎂 La torta en 10", tema:"Décimos y centésimos",
 historia:"Sofi corta la torta en 10 porciones iguales. Dina se come 3 sin permiso.",
 pasos:[
  [porciones(0),"La torta entera es 1. ¿Cuánto vale cada porción?"],
  [porciones(0),"Cada porción es un décimo: 1 ÷ 10 = 0,1 = 10⁻¹."],
  [porciones(3),"Dina comió 3 décimos: 0,3."],
  [porciones(3),"Quedan 7 décimos: 1 − 0,3 = 0,7."],
  [porciones(3),"Si cortás un décimo en 10, sale un centésimo: 0,01 = 10⁻². Entonces 0,3 = 0,30."]],
 ojo:"0,3 es más grande que 0,25, porque 0,3 = 0,30."},
{id:"comas", k:"n2", titulo:"🐾 Las comas en fila", tema:"Sumar y restar decimales",
 historia:"Dina camina 3,5 m hasta un pancito y después 2,45 m más hasta la torta.",
 pasos:[
  [fila(img("dina_corre",50)+img("pancito",40)+img("torta",60)),"¿Cuánto camina en total? Cuidado con las comas."],
  [cuenta("3,50\n+ 2,45"),"Primero alineá las comas y completá con un cero: 3,5 = 3,50."],
  [cuenta("3,50\n+ 2,45\n──────\n5,95"),"Sumá columna por columna: camina 5,95 m."]],
 ojo:"Se alinean las comas, no el último número."},
{id:"casas", k:"r1", titulo:"🏠 ¿Dónde vive cada número?", tema:"Conjuntos numéricos",
 historia:"Dina reparte invitaciones: cada número vive en una casita.",
 pasos:[
  [casas([],[],[],[]),"¿Dónde van √16, −2, 0, 0,75 y π?"],
  [casas(["√16 = 4"],[],[],[]),"√16 es 4: calculá primero. Es natural."],
  [casas(["√16"],["−2","0"],[],[]),"−2 y 0 son enteros, pero no naturales (en esta clase ℕ empieza en 1)."],
  [casas(["√16"],["−2","0"],["0,75"],[]),"0,75 = 3/4: se puede escribir como fracción, es racional."],
  [casas(["√16"],["−2","0"],["0,75"],["π"]),"π tiene infinitos decimales sin período: es irracional."]],
 ojo:"Todo natural también es entero, racional y real: las casitas están una dentro de otra."},
{id:"recta", k:"r2", titulo:"📏 Dina camina por la recta", tema:"Orden, negativos y valor absoluto",
 historia:"Dina sale del −3 y va a buscar la torta que está en el 2.",
 pasos:[
  [recta(-5,5,{dina:-3,puntos:[[2,true]]}),"¿Cuántos pasos de 1 tiene que dar?"],
  [recta(-5,5,{dina:0,tramo:[-3,0]}),"Hasta el 0 son 3 pasos. Esa distancia es |−3| = 3."],
  [recta(-5,5,{dina:2,tramo:[-3,2]}),"Del 0 al 2 son 2 más: 5 pasos. 2 − (−3) = 5."],
  [recta(-5,5,{dina:-1,puntos:[[-3,true],[-1,true]],espejo:true}),"¿Cuál es mayor, −3 o −1? El que está más a la derecha: −1 > −3."]],
 ojo:"Entre dos negativos, es menor el que tiene el número más grande sin el signo."},
{id:"puerta", k:"r2", titulo:"🚪 La puerta del intervalo", tema:"Intervalos abiertos y cerrados",
 historia:"Dina puede pasear solo en el intervalo [2, 5). La torta está justo en el 5.",
 pasos:[
  [recta(0,7,{dina:0.6,tramo:[2,5],puntos:[[2,true],[5,false]]}),"¿Puede estar en el 2? ¿Y en el 5?"],
  [recta(0,7,{dina:2,tramo:[2,5],puntos:[[2,true],[5,false]]}),"El 2 entra: corchete [ y punto lleno."],
  [recta(0,7,{dina:3.5,tramo:[2,5],puntos:[[2,true],[5,false]]}),"3,5 también está adentro: 2 ≤ 3,5 < 5."],
  [recta(0,7,{dina:4.3,tramo:[2,5],puntos:[[2,true],[5,false]]}),"Puede llegar a 4,9 o 4,999, pero al 5 no: paréntesis ) y punto vacío. ¡Pobre Dina!"]],
 ojo:"Punto lleno entra, punto vacío no entra."}
];
})();
