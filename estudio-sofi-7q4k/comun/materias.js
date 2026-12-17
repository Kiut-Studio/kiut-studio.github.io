/* Dina Estudia — lista de materias (la usan el hub y la pantalla de progreso).
   Para agregar una materia: sumar un objeto acá y crear su carpeta.
   clave = dónde guarda su progreso en el teléfono (y en la nube). */
window.DINA_MATERIAS = [
  {grupo:"cpa", carpeta:"aritmetica/", nom:"Aritmética y Álgebra", sub:"Clase 1 · sistema decimal y números reales", ic:"🔢", c:"#6a5ae0", s:"#4b3db5", clave:"dinaAritmetica.v1", temas:4, ej:9, ejNom:"tipos de ejercicio",
   /* para "Avance del material": al sumar una clase, actualizar estos totales (o agregar otra fila con sus ids) */
   avance:{nom:"Clase 1", preguntas:40, material:29, tipos:9}},
  {grupo:"cpa", carpeta:"fisica-cpa/", nom:"Física", sub:"Cinemática · MU, MUV y ejercicios del libro", ic:"🚗", c:"#f0643c", s:"#c4441f", clave:"dinaFisicaCPA.v1", temas:4, ej:13, ejNom:"tipos de ejercicio",
   avance:{nom:"Cinemática", preguntas:47, material:106, tipos:13}},
  {carpeta:"fisica-1/", nom:"Física 1", sub:"Ondas, fenómenos ondulatorios, Coulomb y campo eléctrico", ic:"⚡", c:"#ff7eb6", s:"#d9579a", clave:"dinaFisica.v1", temas:6, ej:31, ejNom:"ejercicios"},
  {carpeta:"guarani/", nom:"Guaraní", sub:"Káso, poema, hecho y opinión, carta, CV y entrevista", ic:"💬", c:"#e0a21b", s:"#a87806", clave:"dinaGuarani.v1", temas:6, ej:5, ejNom:"prácticas"},
  {carpeta:"quimica-1/", nom:"Química I", sub:"pH, soluciones, concentración y molaridad", ic:"🧪", c:"#3a9bd9", s:"#24739f", clave:"dinaQuimica.v1", temas:4, ej:6, ejNom:"tipos de ejercicio"},
  {carpeta:"biologia/", nom:"Biología", sub:"Herencia, Mendel, ligada al sexo y pedigrí", ic:"🧬", c:"#2fb37e", s:"#1f8a5f", clave:"dinaBio.v1", temas:4, ej:3, ejNom:"cruzamientos"},
  {carpeta:"historia/", nom:"Historia y Geografía", sub:"Democratización, calidad de vida, integración", ic:"🗺️", c:"#ff9a3c", s:"#d9741c", clave:"dinaHistoria.v1", temas:6},
  {carpeta:"orientacion/", nom:"Orientación", sub:"Participación, Centro de Estudiantes, empleo", ic:"🧭", c:"#8a5ce0", s:"#6a3fbf", clave:"dinaOrientacion.v1", temas:4}
];
