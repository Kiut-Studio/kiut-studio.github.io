/* Cinemática escalar: problemas 5 a 110 del libro (Bonjorno), redactados de nuevo y con gráficos propios.
   Respuestas comparadas con el solucionario. */
(function(){
"use strict";
const n = v => String(v).replace("-","−").replace(".",",");
/* gráfico: x, y = rango; s = líneas {p:[[t,v]], n}; g = puntos con guías; xt, yt = marcas */
function G(o){
  const W=320,H=210,L=50,R=26,T=24,B=22, [x0,x1]=o.x, [y0,y1]=o.y;
  const X=v=>(L+(v-x0)/(x1-x0)*(W-L-R)).toFixed(1), Y=v=>(T+(y1-v)/(y1-y0)*(H-T-B)).toFixed(1);
  const ln=(a,b,c,d,ex="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${ex}/>`;
  const tx=(x,y,t,a="middle",c="#4a2b45")=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="12" font-weight="700">${t}</text>`;
  const ax='stroke="#4a2b45" stroke-width="1.5"', gu='stroke="#9a7f95" stroke-width="1" stroke-dasharray="4 3"';
  const col=["#d6336c","#1c7ed6"];
  let s=ln(X(0),T-8,X(0),H-B+8,ax)+ln(L-6,Y(0),W-R+8,Y(0),ax)
    +`<path d="M${X(0)} ${T-14}l-4 8h8z M${W-R+14} ${Y(0)}l-8 -4v8z" fill="#4a2b45"/>`
    +tx(+X(0)+8,T-12,o.uy,"start")+tx(W-4,+Y(0)-8,o.ux||"t (s)","end")+tx(+X(0)-6,+Y(0)+13,"0","end");
  (o.g||[]).forEach(([a,b])=>{ s+=ln(X(a),Y(0),X(a),Y(b),gu)+ln(X(0),Y(b),X(a),Y(b),gu); });
  (o.xt||[]).forEach(v=>{ s+=ln(X(v),+Y(0)-3,X(v),+Y(0)+3,ax)+tx(X(v),+Y(0)+15,n(v)); });
  (o.yt||[]).forEach(v=>{ s+=ln(+X(0)-3,Y(v),+X(0)+3,Y(v),ax)+tx(+X(0)-6,+Y(v)+4,n(v),"end"); });
  o.s.forEach((l,i)=>{ s+=`<polyline points="${l.p.map(([a,b])=>X(a)+","+Y(b)).join(" ")}" fill="none" stroke="${col[i%2]}" stroke-width="2.5"/>`;
    if(l.n){ const [a,b]=l.p[l.p.length-1]; s+=tx(+X(a)+8,+Y(b)+4,l.n,"start",col[i%2]); } });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de ${o.uy} en función de ${o.ux||"t (s)"}" style="display:block;width:100%;max-width:420px;margin:8px auto;background:#fff;border-radius:12px">${s}</svg>`;
}
const curva=(f,a,b)=>Array.from({length:41},(_,i)=>{const t=a+(b-a)*i/40; return [t,f(t)];});
const ej=(num,q,r,fig,rfig)=>({id:"p"+num,n:num,q:`Ejercicio ${num}. ${q}`,r,fig,rfig});

window.LIBRO = [
{titulo:"Velocidad media", items:[
ej(5,"Pasá:\na) 90 km/h a m/s;\nb) 15 m/s a km/h.","a) 90 ÷ 3,6 = 25 m/s\nb) 15 × 3,6 = 54 km/h"),
ej(6,"¿A cuántos km/h tiene que volar un avión para igualar la velocidad del sonido, si es de 330 m/s?","330 × 3,6 = 1 188 km/h"),
ej(7,"Un auto pasa por el punto A (posición 100 m) a los 2 s y por el punto B (posición 300 m) a los 7 s, en una ruta recta. Calculá su velocidad media.","vₘ = (300 − 100) ÷ (7 − 2) = 200 ÷ 5 = 40 m/s"),
ej(8,"Un corredor hace 100 m en 10 s. ¿Cuál es su velocidad media en km/h?","100 ÷ 10 = 10 m/s\n10 × 3,6 = 36 km/h"),
ej(9,"En un circuito de 4,5 km, un piloto da tres vueltas que duran 10 min, 12 min y 12 min 30 s. Calculá en m/s:\na) la velocidad media de cada vuelta;\nb) la velocidad media de todo el recorrido.","Vuelta = 4 500 m. Tiempos: 600 s, 720 s y 750 s.\na) 7,5 m/s; 6,25 m/s y 6 m/s\nb) 13 500 ÷ 2 070 ≈ 6,52 m/s"),
ej(10,"Una estrella está a 4,5 · 10⁹ km de la Tierra y la luz viaja a 300 000 km/s. ¿Cuánto tarda su luz en llegar?","t = 4,5 · 10⁹ ÷ 3 · 10⁵ = 1,5 · 10⁴ s (4 h 10 min)"),
ej(11,"En un auto sin velocímetro, una persona mide el tiempo entre postes separados 60 m. Desde el 1.º hasta el 20.º poste pasan 45,6 s. ¿Cuál fue la velocidad media en km/h?","Entre el 1.º y el 20.º hay 19 tramos: 19 × 60 = 1 140 m\nvₘ = 1 140 ÷ 45,6 = 25 m/s = 90 km/h"),
ej(12,"De la facultad a la zona este hay 24 km y la velocidad máxima permitida es 80 km/h. Con el tránsito libre, ¿cuántos minutos como mínimo lleva el viaje?","t = 24 ÷ 80 = 0,3 h = 18 min"),
ej(13,"Entre las ciudades A y B hay 600 km. Un auto sale de A a las 8 h 15 min 30 s y llega a B a las 14 h 32 min 20 s.\na) ¿Cuánto duró el viaje?\nb) ¿Cuál fue su velocidad media en km/h?","a) 6 h 16 min 50 s = 22 610 s\nb) 600 ÷ (22 610 ÷ 3 600) ≈ 95,5 km/h"),
ej(14,"Un ómnibus urbano hace un recorrido de 25 km en 85 min. Calculá su velocidad media en km/h.","85 min = [[85::60]] h\nvₘ = 25 ÷ [[85::60]] ≈ 17,65 km/h"),
ej(15,"A un camión cisterna le gotea una canilla: caen 2 gotas por segundo y las marcas en el asfalto quedan separadas 2,5 m. ¿A qué velocidad va el camión?","Entre dos gotas pasan 0,5 s.\nv = 2,5 ÷ 0,5 = 5 m/s"),
ej(16,"Una escalera mecánica sube 6 m de altura y avanza 8 m en horizontal. Una persona tarda 20 s en llegar arriba. ¿Cuál es su velocidad media?","Recorrido: √(6² + 8²) = 10 m\nvₘ = 10 ÷ 20 = 0,5 m/s"),
ej(17,"La fila de un banco mide 50 m, con 1 m entre persona y persona. Hay 3 cajas y cada una tarda 3 min por cliente.\na) ¿A qué velocidad media avanza la fila?\nb) ¿Cuánto tiempo espera un cliente?\nc) Si un cajero se va 30 min, ¿cuántos metros crece la fila?","a) En 3 min atienden a 3 personas: la fila avanza 3 m → 1 m/min\nb) 50 m ÷ 1 m/min = 50 min\nc) Ese cajero deja de atender 10 clientes: la fila crece 10 m (suponiendo que sigue llegando gente al mismo ritmo)"),
ej(18,"Un auto recorre 80 km a 40 km/h y después 10 km a 20 km/h. ¿Cuál es su velocidad media en todo el viaje?","Tiempos: 2 h y 0,5 h\nvₘ = 90 ÷ 2,5 = 36 km/h\nOjo: no es el promedio de 40 y 20."),
ej(19,"Un control mide el tiempo en un tramo de 400 m donde el máximo es 80 km/h. Un auto hace la primera mitad a 140 km/h. ¿Cuál es la mayor velocidad media que puede llevar en la segunda mitad para que no lo multen?","0,4 ÷ 80 = 0,2 ÷ 140 + 0,2 ÷ v\nv = 56 km/h"),
ej(20,"Un niño va a la escuela dando un paso de 0,5 m por segundo y tarda 5 min. ¿A qué distancia queda la escuela?","d = 0,5 m/s × 300 s = 150 m")]},
{titulo:"Movimiento uniforme: gráficos", items:[
ej(31,"Representá gráficamente la función s = 40 − 10t entre 0 s y 4 s (SI).","Es una recta que baja desde s = 40 m (t = 0) hasta s = 0 (t = 4 s).",null,G({x:[0,5],y:[0,45],uy:"s (m)",xt:[4],yt:[40],s:[{p:[[0,40],[4,0]]}]})),
ej(32,"El gráfico muestra la posición de un cuerpo en movimiento rectilíneo.\na) Hallá la función horaria.\nb) ¿En qué instante pasa por la posición 80 m?","a) v = 50 ÷ 25 = 2 m/s → s = −50 + 2t\nb) 80 = −50 + 2t → t = 65 s",G({x:[0,45],y:[-60,40],uy:"s (m)",xt:[25],yt:[-50],s:[{p:[[0,-50],[40,30]]}]})),
ej(33,"Según el gráfico, ¿cuál es la posición del cuerpo a los 12 s?","v = −10 ÷ 5 = −2 m/s → s = 10 − 2t\ns(12) = −14 m",G({x:[0,6],y:[0,12],uy:"s (m)",xt:[5],yt:[10],s:[{p:[[0,10],[5,0]]}]})),
ej(34,"El gráfico muestra la posición de una nave espacial.\na) ¿Cuál es su velocidad?\nb) ¿Dónde está 8 h después de t = 0?","a) v = (1 500 − 500) ÷ 1 = 1 000 km/h\nb) s = 500 + 1 000 × 8 = 8 500 km",G({x:[0,4],y:[0,4000],uy:"s (km)",ux:"t (h)",xt:[1,2,3],yt:[500,1500,2500,3500],g:[[1,1500],[2,2500],[3,3500]],s:[{p:[[0,500],[3.3,3800]]}]})),
ej(35,"Dos misiles de práctica, A y B, van en línea recta en el mismo sentido.\na) ¿En qué instante B alcanza a A?\nb) ¿A qué distancia del punto de lanzamiento ocurre?","A: v = 300 ÷ 2 = 150 m/s · B: v = 400 ÷ 2 = 200 m/s\na) 150t = −400 + 200t → t = 8 s\nb) s = 150 × 8 = 1 200 m",G({x:[0,5],y:[-450,800],uy:"s (m)",xt:[2],yt:[-400,300],g:[[2,300]],s:[{p:[[0,0],[4.5,675]],n:"A"},{p:[[0,-400],[5,600]],n:"B"}]})),
ej(36,"Cada gráfico muestra dos autos, A y B, sobre la misma recta. Hallá en cada caso el instante y la posición del encuentro.\nArriba: caso a). Abajo: caso b).","a) A: s = 2 + 3t y B: s = 7t → t = 0,5 s; s = 3,5 m\nb) A: s = −20 + 4t y B: s = 10 − 6t → t = 3 s; s = −8 m",
 G({x:[0,5],y:[0,25],uy:"s (m)",xt:[3,4],yt:[2,14,21],g:[[3,21],[4,14]],s:[{p:[[0,2],[4.4,15.2]],n:"A"},{p:[[0,0],[3.3,23.1]],n:"B"}]})+G({x:[0,9],y:[-36,16],uy:"s (m)",xt:[5,7],yt:[10,-20,-32],g:[[7,-32]],s:[{p:[[0,-20],[8,12]],n:"A"},{p:[[0,10],[7.5,-35]],n:"B"}]})),
ej(37,"Para cada caso, representá la velocidad en función del tiempo (SI):\na) s = 10 + 2t\nb) s = 6 − 4t\nc) s = −70 + 10t","En un MU la velocidad es constante: cada gráfico es una recta horizontal.\na) v = 2 m/s\nb) v = −4 m/s\nc) v = 10 m/s",null,
 G({x:[0,5],y:[-6,13],uy:"v (m/s)",yt:[2,-4,10],s:[{p:[[0,2],[5,2]],n:"a"},{p:[[0,-4],[5,-4]],n:"b"},{p:[[0,10],[5,10]],n:"c"}]})),
ej(38,"Con el gráfico de velocidad, calculá el espacio recorrido entre 0 s y 5 s.","Es el área del rectángulo: 10 × 5 = 50 m",G({x:[0,6],y:[0,13],uy:"v (m/s)",xt:[5],yt:[10],g:[[5,10]],s:[{p:[[0,10],[5,10]]}]})),
ej(39,"Con el gráfico de velocidad, calculá el espacio recorrido entre 0 s y 4 s.","Área: 7 × 4 = 28 m\n(El desplazamiento es −28 m: va en sentido contrario al positivo.)",G({x:[0,5],y:[-9,4],uy:"v (m/s)",xt:[1,2,3,4],yt:[-7],g:[[4,-7]],s:[{p:[[0,-7],[4,-7]]}]})),
ej(40,"Un auto hace un viaje de 4 h como muestra el gráfico. Calculá su velocidad media.","Δs = 80 × 2 + 0 × 0,5 + 40 × 1,5 = 220 km\nvₘ = 220 ÷ 4 = 55 km/h",G({x:[0,4.5],y:[0,100],uy:"v (km/h)",ux:"t (h)",xt:[2,2.5,4],yt:[40,80],g:[[2,80],[2.5,40],[4,40]],s:[{p:[[0,80],[2,80]]},{p:[[2.5,40],[4,40]]}]})),
ej(41,"Un móvil hace tres tramos seguidos: 0,10 h a 20 km/h; 0,40 h a 60 km/h y 0,20 h a 20 km/h.\na) Hacé el gráfico de v en función de t.\nb) ¿Qué distancia recorre en total?\nc) ¿Cuánto tarda en recorrer los primeros 11 km?","b) 2 + 24 + 4 = 30 km\nc) En 0,10 h hace 2 km. Los otros 9 km a 60 km/h llevan 0,15 h. Total: 0,25 h",null,
 G({x:[0,0.8],y:[0,75],uy:"v (km/h)",ux:"t (h)",xt:[0.1,0.5,0.7],yt:[20,60],g:[[0.1,60],[0.5,60],[0.7,20]],s:[{p:[[0,20],[0.1,20],[0.1,60],[0.5,60],[0.5,20],[0.7,20]]}]}))]},
{titulo:"Aceleración", items:[
ej(42,"La velocidad de un auto pasa de 4 m/s a 12 m/s en 2 s. Calculá su aceleración media.","aₘ = (12 − 4) ÷ 2 = 4 m/s²"),
ej(43,"Un trineo tiene velocidad v₀ a los 4 s y 15 m/s a los 9 s. Su aceleración media en ese intervalo fue 2 m/s². Hallá v₀.","2 = (15 − v₀) ÷ 5 → v₀ = 5 m/s"),
ej(44,"Un auto parte del reposo y llega a 25 m/s en 5 s. Hallá su aceleración media.","aₘ = 25 ÷ 5 = 5 m/s²"),
ej(45,"La velocidad de un móvil es v = 50 + 4t (SI).\na) ¿Cuáles son la velocidad inicial y la aceleración?\nb) ¿Qué velocidad tiene a los 5 s?\nc) ¿Cuándo llega a 100 m/s?","a) v₀ = 50 m/s y a = 4 m/s²\nb) 70 m/s\nc) 12,5 s"),
ej(48,"Un móvil arranca con velocidad de 4 m/s y aceleración constante de 5 m/s². Hallá su velocidad a los 16 s.","v = 4 + 5 × 16 = 84 m/s"),
ej(49,"Un tren frena y pasa de 80 km/h a 60 km/h en 1 min. Calculá la aceleración, supuesta constante, en km/h².","1 min = [[1::60]] h\na = (60 − 80) ÷ [[1::60]] = −1 200 km/h²"),
ej(50,"Un auto a 90 km/h frena con aceleración constante y se detiene en 5 s. ¿Cuál es la aceleración?","90 km/h = 25 m/s\n0 = 25 + a × 5 → a = −5 m/s²"),
ej(51,"Un cuerpo se mueve en línea recta con aceleración constante de 4 m/s². En el instante inicial el módulo de su velocidad es 20 m/s. Hallá la velocidad a los 30 s.","El solucionario toma v₀ = −20 m/s (al principio va en sentido contrario):\nv = −20 + 4 × 30 = 100 m/s\nSi fuera v₀ = +20 m/s, daría 140 m/s: el enunciado solo da el módulo.")]},
{titulo:"Movimiento variado: posición", items:[
ej(54,"Un móvil tiene s = 6 − 5t + t² (SI).\na) ¿Dónde está a los 5 s?\nb) ¿Qué camino recorre entre los 4 s y los 6 s?\nc) ¿Cuándo pasa por la posición 56 m?","a) 6 m\nb) s(4) = 2 m y s(6) = 12 m, sin cambiar de sentido: 10 m\nc) t² − 5t − 50 = 0 → t = 10 s"),
ej(55,"Un ciclista tiene s = 15 − t + 2t² (SI). Hallá el instante y la posición en que cambia de sentido.","v = −1 + 4t = 0 → t = 0,25 s\ns = 14,875 m"),
ej(56,"Un móvil sale de la posición 20 m con velocidad 10 m/s y aceleración constante 6 m/s². ¿Dónde está 12 s después?","s = 20 + 10 × 12 + 3 × 12² = 572 m"),
ej(57,"Un auto va a 45 km/h y, para pasar a otro, acelera hasta 90 km/h en 10 s.\na) ¿Cuál fue su aceleración?\nb) ¿Qué distancia recorrió en esos 10 s?","45 km/h = 12,5 m/s y 90 km/h = 25 m/s\na) a = 12,5 ÷ 10 = 1,25 m/s²\nb) Δs = 12,5 × 10 + 0,625 × 100 = 187,5 m"),
ej(58,"Un tren parte del reposo desde el origen con aceleración de 4 m/s².\na) ¿Qué velocidad tiene a los 10 s?\nb) ¿Cuánto recorre en 10 s?\nc) ¿Cuánto recorre hasta llegar a 60 m/s?\nd) ¿Cuál es su velocidad media entre 0 s y 10 s?","a) 40 m/s\nb) 2 × 10² = 200 m\nc) 60² = 2 × 4 × Δs → 450 m\nd) 200 ÷ 10 = 20 m/s"),
ej(59,"Un auto de carrera parte del reposo y llega a 40 m/s en 5 s con aceleración constante. ¿Qué distancia recorre en 14 s?","a = 8 m/s²\ns = 4 × 14² = 784 m"),
ej(60,"Un punto parte del reposo con aceleración de 2 m/s². ¿Cuánto recorre entre t = 1 s y t = 2 s?","s = t²\ns(2) − s(1) = 4 − 1 = 3 m"),
ej(61,"Un auto a 72 km/h frena de golpe y se detiene en 4 s, con desaceleración uniforme. ¿Cuánto recorre al frenar?","v₀ = 20 m/s y a = −5 m/s²\nΔs = 20 × 4 − 2,5 × 16 = 40 m"),
ej(62,"Un punto parte del reposo con aceleración constante y a los 10 s está a 40 m de donde salió. Hallá:\na) la aceleración;\nb) la velocidad a los 10 s.","a) 40 = a × 10² ÷ 2 → a = 0,8 m/s²\nb) v = 8 m/s"),
ej(63,"Un ciclista A arranca del reposo con aceleración 0,5 m/s². En ese momento lo pasa el ciclista B, a 5 m/s constantes, en el mismo sentido.\na) ¿Cuánto tarda A en alcanzar a B?\nb) ¿Qué velocidad tiene A en ese momento?","a) 0,25t² = 5t → t = 20 s\nb) v = 0,5 × 20 = 10 m/s"),
ej(64,"De la ciudad A sale un auto desde el reposo hacia B, con aceleración 12 km/h². A la vez sale de B hacia A otro auto a 25 km/h constantes. Entre A y B hay 469 km. Hallá:\na) cuándo se encuentran;\nb) dónde se encuentran.","a) 6t² = 469 − 25t → t = 7 h\nb) a 294 km de A"),
ej(65,"Dos autos de carrera van separados 100 m, con la misma velocidad. Durante los 10 s siguientes, el de adelante mantiene una aceleración de 1 m/s² y el de atrás lo alcanza justo a los 10 s. ¿Qué aceleración tuvo el de atrás?","(a − 1) × 10² ÷ 2 = 100 → a = 3 m/s²"),
ej(68,"Un ciclista parte del reposo en A (posición 0) con MUV. A los 20 s pasa por B a 8 m/s. El punto C está en la posición 180 m.\na) ¿Cuánto mide AB?\nb) ¿A qué velocidad pasa por C?","a = 8 ÷ 20 = 0,4 m/s²\na) AB = 0,2 × 20² = 80 m\nb) v² = 2 × 0,4 × 180 = 144 → 12 m/s"),
ej(69,"Un tren a 90 km/h ve un obstáculo 125 m adelante. ¿Cuál es la menor desaceleración (en módulo) para no chocar?","v₀ = 25 m/s\n0 = 25² − 2 × a × 125 → a = 2,5 m/s²"),
ej(70,"Un auto a 72 km/h frena y 6 s después va a 8 m/s.\na) ¿Cuánto tarda en detenerse desde que empieza a frenar?\nb) ¿Qué distancia recorre hasta detenerse?","a = (8 − 20) ÷ 6 = −2 m/s²\na) 10 s\nb) 100 m"),
ej(71,"Un tren sale de la estación y en 100 m, con aceleración constante, llega a 20 m/s. Hallá la aceleración y el tiempo que tardó.","20² = 2 × a × 100 → a = 2 m/s²\nt = 20 ÷ 2 = 10 s"),
ej(72,"Un móvil con velocidad inicial de 19,8 km/h adquiere una aceleración constante de 2,4 m/s². Hallá la velocidad y el espacio recorrido a los 15 s.","v₀ = 5,5 m/s\nv = 5,5 + 2,4 × 15 = 41,5 m/s\nΔs = 5,5 × 15 + 1,2 × 15² = 352,5 m")]},
{titulo:"Gráficos de velocidad", items:[
ej(73,"Representá gráficamente v = 4 + 2t (SI).","Recta que sube: v = 4 m/s en t = 0 y v = 6 m/s en t = 1 s.",null,G({x:[0,5],y:[0,13],uy:"v (m/s)",xt:[1],yt:[4,6],g:[[1,6]],s:[{p:[[0,4],[4,12]]}]})),
ej(74,"Representá gráficamente v = 40 − 10t (SI).","Recta que baja: v = 40 m/s en t = 0 y v = 0 en t = 4 s. Después la velocidad es negativa.",null,G({x:[0,6],y:[-12,45],uy:"v (m/s)",xt:[4],yt:[40],s:[{p:[[0,40],[5,-10]]}]})),
ej(75,"Hallá la función horaria de la velocidad en cada gráfico.\nEn orden, de arriba abajo: a), b), c) y d).","a) v = t\nb) v = 10 + 2t\nc) v = 20 − 10t\nd) v = −5 + 3t",
 G({x:[0,3],y:[0,3],uy:"v (m/s)",xt:[2],yt:[2],g:[[2,2]],s:[{p:[[0,0],[2.5,2.5]],n:"a"}]})+G({x:[0,8],y:[0,28],uy:"v (m/s)",xt:[6],yt:[10,22],g:[[6,22]],s:[{p:[[0,10],[7,24]],n:"b"}]})+G({x:[0,3],y:[0,24],uy:"v (m/s)",xt:[2],yt:[20],s:[{p:[[0,20],[2,0]],n:"c"}]})+G({x:[0,6],y:[-7,13],uy:"v (m/s)",xt:[5],yt:[-5,10],g:[[5,10]],s:[{p:[[0,-5],[5,10]],n:"d"}]})),
ej(76,"Según el gráfico:\na) ¿Qué velocidad tiene el punto a los 10 s?\nb) ¿Cuándo llega a 80 m/s?","a = 24 ÷ 6 = 4 m/s² → v = 4t\na) 40 m/s\nb) 20 s",G({x:[0,9],y:[0,32],uy:"v (m/s)",xt:[6],yt:[24],g:[[6,24]],s:[{p:[[0,0],[7.5,30]]}]})),
ej(77,"Un móvil en MUV tiene la velocidad del gráfico. Calculá:\na) la función horaria de la velocidad;\nb) el espacio recorrido de 0 s a 8 s;\nc) la velocidad media en ese intervalo.","a) v = 5 + 2t\nb) área del trapecio: (5 + 21) × 8 ÷ 2 = 104 m\nc) 104 ÷ 8 = 13 m/s",G({x:[0,11],y:[0,27],uy:"v (m/s)",xt:[8],yt:[5,21],g:[[8,21]],s:[{p:[[0,5],[10,25]]}]})),
ej(78,"Con el diagrama, hallá la distancia recorrida entre 0 s y 5 s.","Áreas: 2 × 2 = 4; (2 + 4) × 2 ÷ 2 = 6; 4 × 1 = 4\nTotal: 14 m",G({x:[0,6],y:[0,5],uy:"v (m/s)",xt:[2,4,5],yt:[2,4],g:[[2,2],[4,4],[5,4]],s:[{p:[[0,2],[2,2],[4,4],[5,4]]}]})),
ej(79,"La velocidad de un atleta al arrancar es:\nt (s): 0 | 1 | 2 | 3 | 4 | 5\nv (m/s): 0 | 1,8 | 3,6 | 5,4 | 7,2 | 9\na) Hacé el gráfico.\nb) Calculá su aceleración.","a) Es una recta desde el origen.\nb) a = 9 ÷ 5 = 1,8 m/s²",null,G({x:[0,6],y:[0,11],uy:"v (m/s)",xt:[1,2,3,4,5],yt:[1.8,3.6,5.4,7.2,9],s:[{p:[[0,0],[5,9]]}]})),
ej(80,"Según el gráfico:\na) ¿Cuál es la aceleración de 0 s a 3 s y de 3 s a 10 s?\nb) ¿Cuál es la velocidad media de 0 s a 10 s?","a) 1 m/s² y −1 m/s²\nb) Δs = 16,5 + 24,5 = 41 m → vₘ = 4,1 m/s",G({x:[0,12],y:[0,9],uy:"v (m/s)",xt:[3,10],yt:[4,7],g:[[3,7]],s:[{p:[[0,4],[3,7],[10,0]]}]})),
ej(81,"A y B salen juntos del mismo punto, con las velocidades del gráfico. ¿Qué distancia los separa a los 30 s?","A avanza 30 × 20 ÷ 2 = 300 m\nB retrocede 10 × 30 = 300 m\nSeparación: 600 m",G({x:[0,40],y:[-15,26],uy:"v (m/s)",xt:[30],yt:[-10,20],g:[[30,20]],s:[{p:[[0,0],[35,23.3]],n:"A"},{p:[[0,-10],[35,-10]],n:"B"}]})),
ej(82,"Un móvil tiene velocidad v₀ en t = 0 y frena con MUV hasta parar. El gráfico muestra una parte.\na) Hallá v₀.\nb) ¿Qué distancia recorre desde t = 2 s hasta detenerse?","a = (8 − 12) ÷ 2 = −2 m/s²\na) v₀ = 16 m/s\nb) Se detiene en t = 8 s: 12 × 6 ÷ 2 = 36 m",G({x:[0,6],y:[0,16],uy:"v (m/s)",xt:[1,2,3,4],yt:[4,8,12],g:[[2,12],[4,8]],s:[{p:[[1.5,13],[4.8,6.4]]}]}))]},
{titulo:"Gráficos de posición y aceleración", items:[
ej(83,"Un móvil tiene s = 12 − 8t + t² (SI). Hacé el gráfico y estudiá el movimiento.","v = −8 + 2t · a = 2 m/s²\nPasa por el origen en 2 s y 6 s. Cambia de sentido en t = 4 s (s = −4 m).\nDe 0 a 4 s: retrógrado y retardado.\nDesde 4 s: progresivo y acelerado.",null,G({x:[0,8],y:[-6,14],uy:"s (m)",xt:[2,4,6],yt:[-4,12],g:[[4,-4]],s:[{p:curva(t=>12-8*t+t*t,0,7.5)}]})),
ej(84,"Un cuerpo tiene s = 30 + 9t − 3t² (SI). Hacé el gráfico y estudiá el movimiento.","v = 9 − 6t · a = −6 m/s²\nCambia de sentido en t = 1,5 s (s = 36,75 m). Pasa por el origen en t = 5 s.\nDe 0 a 1,5 s: progresivo y retardado.\nDesde 1,5 s: retrógrado y acelerado.",null,G({x:[0,6],y:[-10,45],uy:"s (m)",xt:[1.5,5],yt:[30],g:[[1.5,36.75]],s:[{p:curva(t=>30+9*t-3*t*t,0,5.3)}]})),
ej(85,"El gráfico es de un MUV. Hallá:\na) la posición inicial;\nb) cuándo cambia de sentido;\nc) cuándo pasa por el origen;\nd) en qué intervalo es acelerado.","a) −20 m\nb) t = 4,5 s\nc) t = 4 s y t = 5 s\nd) para t > 4,5 s",G({x:[0,6.5],y:[-22,3],uy:"s (m)",xt:[4,5],yt:[-20,0.25],g:[[4.5,0.25]],s:[{p:curva(t=>-(t-4)*(t-5),0,6)}]})+"<p style=\"font-size:13px\">El pico está en t = 4,5 s y s = 0,25 m.</p>"),
ej(86,"Un móvil parte del reposo y su posición sigue el gráfico. Hallá la función horaria.","s₀ = 6 m y v₀ = 0\n8,5 = 6 + a ÷ 2 → a = 5 m/s²\ns = 6 + 2,5t²",G({x:[0,3],y:[0,20],uy:"s (m)",xt:[1,2],yt:[6,8.5,16],g:[[1,8.5],[2,16]],s:[{p:curva(t=>6+2.5*t*t,0,2.3)}]})),
ej(87,"El gráfico es de un movimiento con aceleración constante.\na) Hallá la función horaria.\nb) ¿Cuál es la velocidad a los 3 s?","a) s = 12 + 4t − t²\nb) v = 4 − 2t → −2 m/s",G({x:[0,7],y:[0,20],uy:"s (m)",xt:[2,6],yt:[12,16],g:[[2,16]],s:[{p:curva(t=>12+4*t-t*t,0,6)}]})),
ej(88,"Con el gráfico de aceleración, calculá cuánto cambia la velocidad en los primeros 5 s.","Área: Δv = 7 × 5 = 35 m/s",G({x:[0,7],y:[0,9],uy:"a (m/s²)",xt:[5],yt:[7],g:[[5,7]],s:[{p:[[0,7],[5,7]]}]})),
ej(89,"Un punto tiene velocidad inicial de 40 m/s y la aceleración del gráfico. Hallá su velocidad a los 8 s.","v = 40 − 5 × 8 = 0",G({x:[0,10],y:[-7,3],uy:"a (m/s²)",xt:[8],yt:[-5],g:[[8,-5]],s:[{p:[[0,-5],[8,-5]]}]})),
ej(90,"Un móvil parte con velocidad cero y tiene la aceleración del gráfico.\na) Hallá la aceleración media entre 0 s y 20 s.\nb) Hacé el gráfico de la velocidad.","a) Δv = 4 × 5 − 3 × 15 = −25 m/s → aₘ = −1,25 m/s²\nb) Sube de 0 a 20 m/s en 5 s y después baja hasta −25 m/s en t = 20 s.",
 G({x:[0,23],y:[-5,6],uy:"a (m/s²)",xt:[5,20],yt:[-3,4],g:[[5,4],[20,-3]],s:[{p:[[0,4],[5,4]]},{p:[[5,-3],[20,-3]]}]}),G({x:[0,23],y:[-30,25],uy:"v (m/s)",xt:[5,20],yt:[20,-25],g:[[5,20],[20,-25]],s:[{p:[[0,0],[5,20],[20,-25]]}]}))]},
{titulo:"Lanzamiento vertical y caída libre", items:[
ej(91,"Se lanza un cuerpo desde el suelo hacia arriba a 40 m/s (g = 10 m/s²). Calculá:\na) el tiempo de subida;\nb) la altura máxima;\nc) el tiempo total hasta volver al suelo;\nd) la velocidad al tocar el suelo;\ne) los gráficos de s y de v.","a) 4 s\nb) 80 m\nc) 8 s\nd) −40 m/s",null,G({x:[0,10],y:[0,95],uy:"s (m)",xt:[4,8],yt:[80],g:[[4,80]],s:[{p:curva(t=>40*t-5*t*t,0,8)}]})+G({x:[0,10],y:[-45,45],uy:"v (m/s)",xt:[4,8],yt:[40,-40],g:[[8,-40]],s:[{p:[[0,40],[8,-40]]}]})),
ej(92,"Una pelota de béisbol sale hacia arriba a 30,48 m/s (g = 9,8 m/s²). ¿Qué altura alcanza?","h = 30,48² ÷ (2 × 9,8) ≈ 47,4 m"),
ej(93,"Desde 25 m de altura se lanza una pelota hacia arriba a 20 m/s (g = 10 m/s²). Calculá:\na) el tiempo de subida;\nb) la altura máxima desde el suelo;\nc) cuándo llega al suelo;\nd) cuándo pasa por los 35 m al bajar.","a) 2 s\nb) 45 m\nc) 25 + 20t − 5t² = 0 → t = 5 s\nd) t = 2 + √2 ≈ 3,41 s"),
ej(94,"Un móvil lanzado desde el suelo hacia arriba vuelve al punto de partida a los 12 s (g = 10 m/s²). Calculá:\na) la velocidad de lanzamiento;\nb) la altura máxima.","Sube durante 6 s.\na) 60 m/s\nb) 180 m"),
ej(95,"Un cuerpo se lanza desde el suelo hacia arriba a 50 m/s (g = 10 m/s²). ¿En qué instante, ya bajando, pasa a 45 m del suelo?","45 = 50t − 5t² → t = 1 s (subiendo) o 9 s (bajando)\nRespuesta: 9 s"),
ej(96,"Un globo sube a 10 m/s y, al pasar por los 50 m, suelta un cuerpo (g = 10 m/s²).\na) ¿Cuánto tarda el cuerpo en llegar al suelo?\nb) ¿Con qué velocidad llega?","El cuerpo sale con v₀ = +10 m/s.\na) 0 = 50 + 10t − 5t² → t = 1 + √11 ≈ 4,3 s\nb) v = 10 − 10t ≈ −33,2 m/s"),
ej(97,"¿Con qué velocidad hay que lanzar un móvil hacia arriba para que a los 20 s esté a 500 m de altura? (g = 10 m/s²)","500 = v₀ × 20 − 5 × 20² → v₀ = 125 m/s\n(A los 20 s ya viene bajando.)"),
ej(98,"Un malabarista lanza una pelota cada 0,40 s y quiere tener siempre tres en el aire (g = 10 m/s²).\na) ¿Cuánto tiempo está cada pelota en el aire?\nb) ¿Con qué velocidad las lanza?\nc) ¿Qué altura alcanzan?","a) 3 × 0,4 = 1,2 s\nb) sube 0,6 s → v₀ = 6 m/s\nc) 1,8 m"),
ej(99,"Un ascensor sube a 5 m/s y, cuando está a 30 m del suelo, se corta el cable y queda libre (g = 10 m/s²). ¿Cuánto tarda en llegar al suelo?","0 = 30 + 5t − 5t² → t² − t − 6 = 0 → t = 3 s"),
ej(100,"¿Cuál es la menor velocidad con que hay que lanzar un cuerpo hacia arriba, en el vacío, para que suba 180 m? (g = 10 m/s²)","v₀² = 2 × 10 × 180 = 3 600 → 60 m/s"),
ej(101,"Desde la misma altura se lanzan dos bolitas hacia arriba a 15 m/s, con 0,5 s de diferencia. ¿Cuánto después del primer lanzamiento se cruzan? (g = 10 m/s²)","15t − 5t² = 15(t − 0,5) − 5(t − 0,5)²\nt = 1,75 s"),
ej(102,"Se suelta un cuerpo desde una montaña de 180 m (g = 10 m/s²).\na) ¿Cuánto tarda en llegar al suelo?\nb) ¿Con qué velocidad llega?","a) 180 = 5t² → 6 s\nb) 60 m/s"),
ej(103,"Desde 112 m se lanza un cuerpo hacia abajo a 8 m/s (g = 10 m/s²). Calculá:\na) su altura a los 3 s;\nb) su velocidad en ese momento;\nc) su velocidad al tocar el suelo;\nd) cuándo está a 76 m del suelo.","Recorrido: 8t + 5t²\na) 112 − 69 = 43 m\nb) 38 m/s\nc) v² = 8² + 2 × 10 × 112 → 48 m/s\nd) 36 = 8t + 5t² → t = 2 s"),
ej(104,"Un gato no se lastima si llega al suelo a 8 m/s como máximo. ¿Desde qué altura máxima puede caer? (g = 10 m/s²)","8² = 2 × 10 × h → h = 3,2 m"),
ej(105,"Un cuerpo que se suelta desde una altura H tarda 7 s en llegar al suelo (g = 9,8 m/s²). Hallá H.","H = 4,9 × 7² = 240,1 m"),
ej(106,"Una piedra cae del tejado. Después de bajar 19,6 m llega al borde de arriba de una ventana y tarda 0,1 s en recorrer el alto h de la ventana (g = 9,8 m/s²). Hallá h.","Llega a la ventana en 2 s. En 2,1 s bajó 4,9 × 2,1² ≈ 21,6 m\nh ≈ 2 m"),
ej(107,"Desde un mismo punto se lanzan a la vez dos cuerpos hacia abajo, a 24,85 m/s y 10 m/s (g = 9,7 m/s²). ¿Cuánto recorrió cada uno cuando la velocidad del primero es el doble que la del segundo?","24,85 + 9,7t = 2(10 + 9,7t) → t = 0,5 s\nRecorren ≈ 13,64 m y ≈ 6,21 m"),
ej(108,"Se deja caer una piedra en un pozo y el golpe en el fondo se oye a los 9 s. Con g = 10 m/s² y el sonido a 320 m/s, hallá la profundidad.","Caída t: h = 5t². Sonido: h = 320(9 − t)\nt² + 64t − 576 = 0 → t = 8 s\nh = 320 m"),
ej(109,"Se suelta un objeto desde el piso 15. Un segundo después pasa frente a la ventana del piso 14. ¿Frente a qué piso pasa a los 2 s? (g = 10 m/s²)","En 1 s baja 5 m: eso es un piso.\nEn 2 s baja 20 m: 4 pisos → piso 11"),
ej(110,"Desde 125 m se deja caer una piedra. 2 s después se lanza otra hacia abajo desde el mismo lugar y las dos llegan juntas al suelo (g = 10 m/s²). ¿Con qué velocidad se lanzó la segunda?","La primera tarda 5 s; la segunda, 3 s.\n125 = 3v + 45 → v ≈ 26,7 m/s")]}
];
})();
