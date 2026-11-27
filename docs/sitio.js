// Página de Opti+. Todo lo que se cambia seguido está arriba, en DATOS, LOCALES, CATALOGO y RESENAS.

// ---------- Datos de la óptica ----------
// Precios, horarios, historia, misión y valores: del documento que mandó Opti+ (David Chávez) el 29/10/2026.
const DATOS = {
  whatsapp: "593995179414",            // el número de sus tres fichas de Google
  telefonoVisible: "099 517 9414",
  // Opti+ Central (la plataforma): con su dirección, cada cita del formulario entra a la agenda y las horas ocupadas
  // no se ofrecen. Vacío = solo WhatsApp, como antes. Real: "https://central.optimasloja.com".
  central: "",
  centralConWhatsApp: true,            // true mientras el WhatsApp automático no esté conectado: guarda la cita y además abre WhatsApp
  enlaceCatalogo: "",                  // vacío = "Ver catálogo" baja a la sección Catálogo. Cuando exista: "https://wa.me/c/593995179414"
  video: "",                           // video de portada, por ejemplo "img/portada.mp4": vertical, 10 a 15 s, sin sonido, menos de 4 MB
  poster: "img/examen.jpg",            // foto de portada (y primer cuadro del video): en el celular va de fondo, en la computadora en el marco
  transitions: "https://www.transitions.com/es-latam/",
  probadorTransitions: "https://www.transitions.com/es-latam/prueba-virtual/",
  kodak: "https://lenteskodak.la/",
  marcas: ["Transitions", "Kodak", "Ray-Ban", "Oakley", "Carolina Herrera", "Guess", "Tous", "Tommy Hilfiger", "Adidas", "Puma"],
  verResenas: "https://www.google.com/maps/search/?api=1&query=Optica%20Opti%2B%20Loja&query_place_id=ChIJFxYt3Fs3y5ERBLjQtBoAenI",
  dejarResena: "https://search.google.com/local/writereview?placeid=ChIJFxYt3Fs3y5ERBLjQtBoAenI", // ficha principal (18 de Noviembre)
  redes: [["Instagram @optimasloja", "https://www.instagram.com/optimasloja/"], ["Facebook Opti+ Loja", "https://www.facebook.com/p/Opti-Loja-61559610015314/"]],
  cita: {                              // textos cortos: se ven en cuadritos
    duracion: "30 minutos",
    atiende: "Optómetra",
    traer: "Tus lentes actuales",
    costo: "$10 · gratis si compras tus lentes",
  },
  nosotros: {
    historia: "Opti+ nació en junio de 2024 en Loja, con el propósito de transformar la experiencia del cuidado de la salud visual: un servicio profesional, cercano y respaldado por tecnología moderna. Contamos con un equipo profesional capacitado, equipos especializados para la evaluación visual y una selección exclusiva de lentes y armazones de marcas reconocidas. Nuestra historia sigue escribiéndose con cada persona que confía en nosotros.",
    trayectoria: [
      ["Junio de 2024", "Nace Opti+ en Loja, en la 18 de Noviembre y Lourdes."],
      ["Noviembre de 2025", "Abrimos la segunda sucursal, en la Bolívar y Mercadillo."],
      ["Octubre de 2026", "Llegamos a tres tiendas con la nueva sucursal de la Mercadillo y Bolívar."],
    ],
    mision: "Mejorar la calidad visual de todos nuestros pacientes con diagnósticos integrales, un equipo profesional altamente capacitado, tecnología de vanguardia y una selección exclusiva de lentes y armazones de marcas reconocidas, con garantía y respaldo internacional.",
    compromiso: "Cuidar tu visión es mucho más que ayudarte a ver bien: es escucharte, entender lo que necesitas, darte un diagnóstico profesional, recomendarte la mejor solución y acompañarte incluso después de tu compra.",
    valores: ["Excelencia en la salud visual", "Atención personalizada", "Profesionalismo", "Innovación y tecnología", "Calidad garantizada", "Orientación a resultados", "Orden y responsabilidad"],
  },
};

// Datos que faltan confirmar con Opti+. Se marcan solo en la computadora de trabajo. Borrar de aquí cuando se confirmen.
const POR_CONFIRMAR = new Set([]);

// Horario: lunes a viernes igual en los tres locales; el sábado cambia por local (LOCALES.sabado).
// Los domingos se atiende solo con cita previa: se pide por WhatsApp y el local confirma.
const LUN_A_VIE = ["09:00", "19:00"];

// x, y = lugar del pin en el plano (de 0 a 100). resenas = reseñas en Google (30/10). wa = WhatsApp propio del local (vacío = el general).
const LOCALES = [
  { id: "reforma", t: "18 de Noviembre y Lourdes", corto: "18 de Noviembre", d: "Junto a la papelería La Reforma, a 2 cuadras de la Plaza San Sebastián", sabado: ["09:00", "14:00"],
    foto: "img/local-reforma.jpg", ficha: "ChIJFxYt3Fs3y5ERBLjQtBoAenI", nombreFicha: "Optica Opti+ Loja", x: 13.4, y: 75.7, resenas: 189 },
  { id: "bolivar", t: "Bolívar y Mercadillo", corto: "Bolívar", d: "Edificio SAID, a pasos de la Plaza San Sebastián", sabado: ["09:00", "18:00"],
    foto: "img/local-bolivar.jpg", ficha: "ChIJyflMArc3y5ERfyxliaqMT_o", nombreFicha: "Optica Opti+ 2 Loja", x: 62, y: 35.2, resenas: 173 },
  { id: "mercadillo", t: "Mercadillo 156-25 y Bolívar", corto: "Mercadillo", d: "En la Mercadillo, a media cuadra de la Bolívar", sabado: ["09:00", "18:00"],
    foto: "img/local-mercadillo.jpg", ficha: "ChIJS4ckuYw3y5ERiIybLBsZSPQ", nombreFicha: "Optica Opti+ 3 Loja", x: 52.1, y: 47.6, resenas: 4, nuevo: true },
];

// Servicios del formulario (como los pidió Opti+). "otra" no agenda: abre WhatsApp.
const SERVICIOS = [
  { id: "examen", t: "Examen visual completo", d: "Evaluación integral de tu visión con equipos especializados.", precio: "$10", nota: "Gratis si compras tus lentes", atiende: "Optómetra", icono: "i-ojo" },
  { id: "control", t: "Control visual", d: "Revisamos tu visión y cómo te adaptas a tus lentes.", precio: "Gratis", atiende: "Optómetra", icono: "i-check" },
  { id: "asesoria", t: "Asesoría de armazones", d: "Te ayudamos a encontrar el armazón ideal para tu rostro y tu estilo.", precio: "Gratis", atiende: "Asesora", icono: "m-cuadrado" },
  { id: "otra", t: "Otra consulta", d: "¿Otro servicio o una pregunta? Te atendemos por WhatsApp.", icono: "i-chat" },
];
const SINTOMAS = ["No veo bien de lejos", "No veo bien de cerca", "Tengo visión borrosa", "Tengo dolores de cabeza", "Tengo picazón en los ojos", "Siento ardor o resequedad",
  "Tengo los ojos rojos", "Siento cansancio visual", "Me cuesta usar pantallas", "Quiero cambiar mis lentes", "Necesito un control de rutina", "Otra molestia", "No tengo molestias"];
const ANTECEDENTES = ["Diabetes", "Presión alta", "Cirugía o golpe en los ojos", "Glaucoma en la familia", "Alergias", "Ninguno"];
const BUSCA = ["Lentes para uso diario", "Para trabajar o estudiar", "Para lectura", "Lentes de sol", "Renovar mi estilo", "Necesito asesoría"];

// Catálogo (pedido de Opti+, 30/10): primero el examen; luego armazones, gafas de sol y las marcas, que rotan solas.
// grupo "lunas" = la fila de abajo. conocer = enlace de «Conocer» (página oficial; "#citas" baja a agendar).
// agendar = el botón de abajo agenda ese servicio en vez de preguntar. consulta = lo que se escribe en el WhatsApp.
// Fotos de marcas, gafas de sol y lunas: Unsplash, licencia libre y referenciales (img/catalogo/CREDITOS.txt).
// 04/11: David pidió cambiar las de gafas de sol, Kodak, contacto, filtro azul y Transitions (le gustaron examen, armazones y marcas).
const INSTAGRAM = "https://www.instagram.com/optimasloja/";
const CATALOGO = [
  { tipo: "Servicio", nombre: "Examen visual completo", texto: "30 minutos con el optómetra y equipos especializados. $10, gratis si compras tus lentes.", foto: "img/examen.jpg", conocer: "#citas", agendar: "examen" },
  { tipo: "Armazones", nombre: "Armazones ópticos", texto: "Metal y acetato de marcas originales. Te ayudamos a elegir el que va con tu rostro.", foto: "img/armazones.jpg", conocer: INSTAGRAM, consulta: "armazones ópticos" },
  { tipo: "Gafas de sol", nombre: "Gafas de sol con protección UV", texto: "Lunas oscuras y de colores, también con tu medida, para el sol fuerte de Loja.", foto: "img/catalogo/sol.jpg", conocer: INSTAGRAM, consulta: "gafas de sol" },
  { tipo: "Marcas originales", nombre: "Las marcas que te gustan", texto: "Armazones y gafas de sol originales, con garantía.", marcas: [
    { nombre: "Ray-Ban", foto: "img/catalogo/rayban.jpg", web: "https://www.ray-ban.com/" },
    { nombre: "Oakley", foto: "img/catalogo/oakley.jpg", web: "https://www.oakley.com/" },
    { nombre: "Carolina Herrera", foto: "img/catalogo/carolina-herrera.jpg", web: "https://www.carolinaherrera.com/ww/es" },
    { nombre: "Guess", foto: "img/catalogo/guess.jpg", web: "https://www.guess.com/" },
    { nombre: "Tous", foto: "img/catalogo/tous.jpg", web: "https://www.tous.com/ic-es/" },
    { nombre: "Tommy Hilfiger", foto: "img/catalogo/tommy.jpg", web: "https://www.tommy.com/" },
    { nombre: "Adidas", foto: "img/catalogo/adidas.jpg", web: "https://www.adidas.com.ec/" },
    { nombre: "Puma", foto: "img/catalogo/puma.jpg", web: "https://www.puma.com/" },
  ] },
  { grupo: "lunas", tipo: "Lunas", nombre: "Lentes Kodak", texto: "Lunas con tu medida exacta, de una marca con respaldo internacional.", foto: "img/catalogo/kodak-2.jpg", conocer: DATOS.kodak, consulta: "lentes Kodak" },
  { grupo: "lunas", tipo: "Lentes de contacto", nombre: "Lentes de contacto", texto: "Con examen, adaptación y control del optómetra.", foto: "img/catalogo/contacto-2.jpg", conocer: "#citas", consulta: "lentes de contacto" },
  { grupo: "lunas", tipo: "Lunas", nombre: "Filtro de luz azul", texto: "Filtran parte de la luz azul de las pantallas. Pregunta si te convienen según tus horas frente a la computadora.", foto: "img/catalogo/filtro-azul-2.jpg", conocer: DATOS.kodak, consulta: "lunas con filtro de luz azul" },
  { grupo: "lunas", tipo: "Lunas", nombre: "Lentes Transitions", texto: "Claros adentro y oscuros al sol, con protección contra el 100 % de los rayos UV.", foto: "img/catalogo/transitions-2.jpg", conocer: DATOS.transitions, extra: ["Probar los colores", DATOS.probadorTransitions], consulta: "lentes Transitions" },
];

// Reseñas destacadas copiadas de Google (ficha de la 18 de Noviembre, 28/10/2026). Nombre y la inicial del apellido.
// temas = los filtros de arriba. ejemplo: true = solo se ve en la computadora de trabajo.
const RESENAS = [
  { nombre: "Doménica G.", texto: "10/10 la experiencia. Entré sin idea de qué quería y salí con los lentes perfectos. El personal es un amor, te explican todo y los precios están bien.", temas: ["Asesoría", "Precio"] },
  { nombre: "Sara M.", texto: "El mejor lugar en el que me he hecho mis lentes: diagnóstico completo, calidez en la atención y servicio. Me ayudaron a elegir unos lentes que se ajustan perfecto a mi rostro y la entrega fue a tiempo, incluso antes.", temas: ["Examen", "Asesoría"] },
  { nombre: "Jenny R.", texto: "Muy buena experiencia con el examen visual y la atención de la Dra. Todas las dudas despejadas y una buena asesoría tanto para el tipo de lente como el armazón.", temas: ["Examen", "Asesoría"] },
  { nombre: "Freddy R.", texto: "Recorrí varias ópticas y no conseguía algo como lo que buscaba. Aquí encontré variedad, atención, y el examen visual fue completo. Me hicieron sentir en confianza.", temas: ["Examen", "Atención"] },
  { nombre: "Josselyn L.", texto: "Por primera vez aclararon todas mis dudas con respecto a mi visión (…) Una excelente atención y variedad en las monturas. Estaré encantada de volver.", temas: ["Atención", "Examen"] },
  { nombre: "Noelia R.", texto: "Excelente atención, profesionales de calidad. 100 % recomendado, con precios súper accesibles y diseños hermosos.", temas: ["Precio", "Atención"] },
  { nombre: "Kevin A.", texto: "La atención del personal fue excepcional: muy amable, profesional y me asesoraron perfectamente. La entrega fue rápida y mis lentes quedaron perfectas.", temas: ["Atención"] },
  { nombre: "Andrea V.", texto: "Una excelente atención y un montón de modelos de lentes de acuerdo a tu rostro.", temas: ["Asesoría"] },
  { nombre: "Jaime S.", texto: "Fueron muy amables y, sobre todo, pruebas y exámenes completos, más que en otros sitios que he ido.", temas: ["Examen"] },
  { nombre: "Ronald O.", texto: "Un excelente servicio y además mantiene precios accesibles para todas las personas.", temas: ["Precio"] },
];

// Guía de rostros: cómo reconocerlo, qué favorece, qué evitar y un consejo.
const CARAS = [
  { id: "ovalado", t: "Ovalado", forma: '<ellipse cx="37" cy="46" rx="24" ry="35"/>',
    titulo: "Te va casi todo",
    reconoce: "Tu rostro es algo más largo que ancho, con la frente un poco más ancha que la mandíbula y el mentón redondeado.",
    m: [["m-cuadrado", "Cuadrados", "dan carácter"], ["m-aviador", "Aviador", "clásico y versátil"], ["m-gato", "Ojo de gato", "con estilo"]],
    evitar: "Armazones mucho más anchos que tu cara o muy pequeños: rompen el equilibrio natural de tu rostro.",
    consejo: "Es el rostro más fácil de vestir. Aprovecha para probar colores y formas que en otros rostros no funcionan." },
  { id: "redondo", t: "Redondo", forma: '<circle cx="37" cy="46" r="31"/>',
    titulo: "Ángulos que estilizan",
    reconoce: "Tu rostro mide casi lo mismo de largo que de ancho, con mejillas llenas y una mandíbula suave, sin ángulos marcados.",
    m: [["m-rectangular", "Rectangulares", "alargan la cara"], ["m-cuadrado", "Cuadrados", "dan definición"], ["m-browline", "Ceja marcada", "elevan la mirada"]],
    evitar: "Armazones redondos o muy pequeños: repiten la forma de tu cara y la hacen ver más ancha.",
    consejo: "Busca armazones más anchos que altos y con el puente alto: hacen que el rostro se vea más largo." },
  { id: "cuadrado", t: "Cuadrado", forma: '<rect x="8" y="12" width="58" height="66" rx="11"/>',
    titulo: "Curvas que suavizan",
    reconoce: "La frente, los pómulos y la mandíbula tienen casi el mismo ancho, y la mandíbula se ve marcada.",
    m: [["m-redondo", "Redondos", "suavizan"], ["m-ovalado", "Ovalados", "equilibran"], ["m-aviador", "Aviador", "curva abajo"]],
    evitar: "Armazones cuadrados y muy angulosos: endurecen todavía más las líneas de tu rostro.",
    consejo: "Los armazones delgados o de metal se ven más livianos. Que no sean más angostos que tus pómulos." },
  { id: "corazon", t: "Corazón", forma: '<path d="M8 22c0-8 10-12 29-12s29 4 29 12c0 22-14 50-29 56C22 72 8 44 8 22z"/>',
    titulo: "Equilibrio abajo",
    reconoce: "La frente es la parte más ancha y el rostro se va angostando hasta un mentón fino.",
    m: [["m-ovalado", "Ovalados", "suaves y livianos"], ["m-aire", "Al aire", "casi no se notan"], ["m-aviador", "Aviador", "más ancho abajo"]],
    evitar: "Armazones con adornos o mucho grosor arriba: hacen ver la frente todavía más ancha.",
    consejo: "Los colores claros y los armazones al aire o semi al aire equilibran la parte de arriba del rostro." },
  { id: "alargado", t: "Alargado", forma: '<rect x="14" y="4" width="46" height="84" rx="22"/>',
    titulo: "Armazones con altura",
    reconoce: "Tu rostro es claramente más largo que ancho, con frente, pómulos y mandíbula de ancho parecido.",
    m: [["m-grande", "Grandes y altos", "acortan el rostro"], ["m-redondo", "Redondos", "suman ancho"], ["m-browline", "Ceja marcada", "cortan el largo"]],
    evitar: "Armazones pequeños o muy angostos: hacen que el rostro se vea todavía más largo.",
    consejo: "Elige armazones con buena altura y patillas gruesas o de color: ayudan a que el rostro se vea más ancho." },
  { id: "diamante", t: "Diamante", forma: '<path d="M37 6 64 40 37 86 10 40z" stroke-linejoin="round"/>',
    titulo: "Realza tus pómulos",
    reconoce: "Los pómulos son la parte más ancha. La frente y el mentón son más angostos.",
    m: [["m-gato", "Ojo de gato", "levantan la mirada"], ["m-ovalado", "Ovalados", "suavizan"], ["m-browline", "Ceja marcada", "dan ancho arriba"]],
    evitar: "Armazones angostos que dejan los pómulos como lo más ancho del rostro.",
    consejo: "Busca armazones con la parte de arriba marcada: equilibran la frente con los pómulos." },
];

// ---------- Utilidades ----------
const $ = (s) => document.querySelector(s);
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const TRABAJO = document.documentElement.classList.contains("trabajo");
const normalizar = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const aMinutos = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
const seguro = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const enlaceResena = (l) => `https://search.google.com/local/writereview?placeid=${l.ficha}`;
const enlaceMapa = (l) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.nombreFicha)}&query_place_id=${l.ficha}`;
const enlaceWhatsApp = (texto) => `https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(texto)}`;
const abrirWhatsApp = (texto) => window.open(enlaceWhatsApp(texto), "_blank", "noopener");
const pendiente = (nodo, clave) => { if (POR_CONFIRMAR.has(clave)) nodo.classList.add("pc"); return nodo; };

function fechaLarga(fecha) {
  return `${DIAS[fecha.getDay()]} ${fecha.getDate()} de ${fecha.toLocaleDateString("es-EC", { month: "long" })}`;
}

// Tramos de atención de un local en un día de la semana (0 = domingo: solo con cita previa)
const tramos = (l, dia) => dia === 0 ? [] : dia === 6 ? [l.sabado] : [LUN_A_VIE];

function estadoHorario(l, ahora = new Date()) {
  const hoy = ahora.getDay();
  const min = ahora.getHours() * 60 + ahora.getMinutes();
  for (const [ini, fin] of tramos(l, hoy)) {
    if (min >= aMinutos(ini) && min < aMinutos(fin)) {
      const quedan = aMinutos(fin) - min;
      return { abierto: true, fin, texto: quedan <= 45 ? `Abierto · cierra pronto (${fin})` : `Abierto ahora · hasta las ${fin}` };
    }
  }
  for (let i = 0; i < 8; i++) {
    const dia = (hoy + i) % 7;
    for (const [ini] of tramos(l, dia)) {
      if (i === 0 && aMinutos(ini) <= min) continue;
      const cuando = i === 0 ? "hoy" : i === 1 ? "mañana" : `el ${DIAS[dia]}`;
      return { abierto: false, texto: `Cerrado · abre ${cuando} a las ${ini}` };
    }
  }
  return { abierto: false, texto: "Cerrado" };
}
const estados = LOCALES.map((l) => estadoHorario(l));
const abiertos = estados.filter((e) => e.abierto);
const sabados = [...new Set(LOCALES.map((l) => l.sabado[1]))];
const FILAS_HORARIO = [
  [1, "Lunes a viernes", `${LUN_A_VIE[0]} – ${LUN_A_VIE[1]}`, "Lun a vie"],
  [6, "Sábado", `09:00 – ${sabados.sort().at(-1)}`, "Sábado"],
  [0, "Domingo", "Con cita previa", "Domingo"],
];
const notaSabado = LOCALES.filter((l) => l.sabado[1] !== sabados.at(-1)).map((l) => `la ${l.corto} cierra a las ${l.sabado[1]}`).join(" y ");

// ---------- Portada ----------
$("#portada-agendar").href = enlaceWhatsApp("Hola, Opti+ 👋 Quisiera agendar una cita.");
// Letra más grande (se recuerda en ese celular; si el navegador no deja guardar, igual funciona)
function letraGrande(si) {
  document.documentElement.classList.toggle("letra-grande", si);
  $("#letra").setAttribute("aria-pressed", String(si));
  try { localStorage.setItem("opti-letra", si ? "1" : ""); } catch {}
}
try { if (localStorage.getItem("opti-letra")) letraGrande(true); } catch {}
$("#letra").addEventListener("click", () => letraGrande($("#letra").getAttribute("aria-pressed") !== "true"));
// «Abierto ahora»: cuántos locales están abiertos (el sábado cierran a distinta hora) o cuándo abren
function textoAhora() {
  if (new Date().getDay() === 0) return "<b>Hoy domingo</b> · te atendemos con cita previa";
  if (abiertos.length === LOCALES.length) return `<b>Abierto ahora</b> · hasta las ${abiertos[0].fin}, en los ${LOCALES.length} locales`;
  if (abiertos.length) return `<b>Abierto ahora</b> · ${abiertos.length === 1 ? "1 local" : abiertos.length + " locales"}, hasta las ${abiertos[0].fin}`;
  const [corto, ...resto] = estados[0].texto.split(" · ");
  return `<b>${corto}</b>${resto.length ? " · " + resto.join(" · ") : ""}`;
}
$("#ahora span").innerHTML = textoAhora();
$("#ahora").classList.toggle("cerrado", !abiertos.length);
pendiente($("#ahora"), "horario");
if (DATOS.enlaceCatalogo) {
  $("#portada-catalogo").href = DATOS.enlaceCatalogo;
  $("#portada-catalogo").target = "_blank";
  $("#portada-catalogo").rel = "noopener";
  $("#catalogo-completo").href = DATOS.enlaceCatalogo;
  $("#catalogo-completo").hidden = false;
}
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
// Video de portada: en el celular queda de fondo detrás del título, en la computadora en el marco de la derecha
if (DATOS.video || DATOS.poster) {
  const medio = $("#portada-medio");
  const media = DATOS.video && !sinMovimiento
    ? Object.assign(document.createElement("video"), { src: DATOS.video, poster: DATOS.poster, autoplay: true, muted: true, loop: true, playsInline: true, preload: "auto" })
    : Object.assign(document.createElement("img"), { src: DATOS.poster, alt: "" });
  media.setAttribute("aria-hidden", "true");
  if (media.tagName === "VIDEO") media.setAttribute("muted", "");
  medio.prepend(media);
  $("#portada").classList.add("con-video");
  $("#aviso-video").hidden = true;
}

// ---------- Citas ----------
for (const k of ["duracion", "atiende", "traer", "costo"]) pendiente($("#dato-" + k), k).textContent = DATOS.cita[k];
$("#lentes-listos").href = enlaceWhatsApp("Hola, Opti+ 👓 Quisiera saber si mis lentes ya están listos. Están a nombre de: ");
const form = $("#form-cita");
const elegido = (nombre) => form.querySelector(`[name="${nombre}"]:checked`)?.value || "";
const localElegido = () => LOCALES.find((l) => l.id === elegido("local"));
const servicioElegido = () => SERVICIOS.find((s) => s.id === elegido("servicio"));
const iconoSvg = (id) => `<svg viewBox="${id.startsWith("m-") ? "0 0 54 30" : "0 0 24 24"}" aria-hidden="true"><use href="#${id}"/></svg>`;

// Paso 1: los locales, con foto, dirección y horario. ?local=bolivar (desde la ficha de Google de ese local) lo deja elegido.
$("#opciones-local").innerHTML = LOCALES.map((l, k) => `
  <label class="opcion-local"><input type="radio" name="local" value="${l.id}">
    <img src="${l.foto}" alt="" loading="lazy">
    <span class="opcion-texto"><b>${k + 1}<i>+</i> ${seguro(l.t)}${l.nuevo ? ' <span class="nuevo">Nuevo</span>' : ""}</b><small>${seguro(l.d)}</small>
      <small class="horas-local">Lun a vie ${LUN_A_VIE.join("–")} · Sáb ${l.sabado.join("–")} · Dom con cita</small></span>
    <a class="mapa" href="${enlaceMapa(l)}" target="_blank" rel="noopener">Cómo llegar ↗</a>
  </label>`).join("");
const desdeFicha = new URLSearchParams(location.search).get("local");
if (LOCALES.some((l) => l.id === desdeFicha)) form.querySelector(`[name="local"][value="${desdeFicha}"]`).checked = true;

// Paso 2: servicios con precio, duración y quién atiende
$("#servicios").innerHTML = SERVICIOS.map((s) => `
  <label class="opcion-servicio"><input type="radio" name="servicio" value="${s.id}">${iconoSvg(s.icono)}
    <span class="opcion-texto"><b>${seguro(s.t)}</b><small>${seguro(s.d)}</small>
      ${s.precio ? `<span class="etiquetas"><span class="precio">${s.precio}</span><span>${DATOS.cita.duracion}</span><span>${s.atiende}</span></span>${s.nota ? `<small class="nota-precio">${s.nota}</small>` : ""}` : `<span class="etiquetas"><span>Por WhatsApp</span></span>`}</span>
  </label>`).join("");

// Paso 3: molestias (para examen y control) y tipo de armazón (para asesoría)
$("#sintomas").innerHTML = SINTOMAS.map((t) => `<label><input type="checkbox" name="sintoma" value="${t}">${t}</label>`).join("");
$("#antecedentes").innerHTML = ANTECEDENTES.map((t) => `<label><input type="checkbox" name="antecedente" value="${t}">${t}</label>`).join("");
$("#busca").innerHTML = BUSCA.map((t) => `<label><input type="checkbox" name="busca" value="${t}">${t}</label>`).join("");
$("#sintomas").addEventListener("change", (e) => {
  const ninguna = "No tengo molestias";
  // «No tengo molestias» no se mezcla con las demás
  if (e.target.value === ninguna && e.target.checked) form.querySelectorAll('[name="sintoma"]').forEach((c) => { if (c.value !== ninguna) c.checked = false; });
  else if (e.target.checked) form.querySelector(`[name="sintoma"][value="${ninguna}"]`).checked = false;
  $("#otra-molestia").hidden = !form.querySelector('[name="sintoma"][value="Otra molestia"]').checked;
});
form.querySelectorAll('[name="quien"]').forEach((r) => r.addEventListener("change", () => {
  form.querySelector("[data-si-otro]").hidden = elegido("quien") !== "otro";
}));
function mostrarCampos() {
  const s = servicioElegido();
  document.querySelectorAll("[data-solo]").forEach((n) => { n.hidden = !s || !n.dataset.solo.split(" ").includes(s.id); });
  $("#siguiente-servicio").textContent = s?.id === "otra" ? "Escribir por WhatsApp" : "Siguiente →";
}
$("#servicios").addEventListener("change", mostrarCampos);
mostrarCampos();
$("#ver-privacidad").addEventListener("click", () => $("#privacidad").showModal?.());
document.querySelectorAll("dialog [data-cerrar]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));

// Paso 4: los próximos 30 días. Los domingos se piden por WhatsApp (el local confirma si hay personal).
const dias = [];
const ahora = new Date();
for (let k = 0; dias.length < 30 && k < 40; k++) {
  const d = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + k);
  const nombre = (k === 0 ? `Hoy, ${fechaLarga(d)}` : k === 1 ? `Mañana, ${fechaLarga(d)}` : fechaLarga(d)) + (d.getDay() === 0 ? " · con cita previa" : "");
  dias.push({ fecha: d, valor: fechaLarga(d), nombre, hoy: k === 0, domingo: d.getDay() === 0 });
}
$("#dia").innerHTML = dias.map((d, i) => `<option value="${i}">${d.nombre.replace(/^./, (c) => c.toUpperCase())}</option>`).join("");
const diaElegido = () => dias[$("#dia").value] || dias[0];
// Turnos de 30 minutos que terminan antes del cierre; hoy, desde media hora después de ahora
function horas() {
  const d = diaElegido();
  const l = localElegido() || LOCALES[0];
  $("#aviso-domingo").hidden = !d.domingo;
  $("#campo-hora").hidden = d.domingo;
  $("#siguiente-fecha").textContent = d.domingo ? "Solicitar cita para el domingo" : "Siguiente →";
  if (d.domingo) return;
  const minimo = d.hoy ? ahora.getHours() * 60 + ahora.getMinutes() + 30 : 0;
  const lista = [];
  for (const [ini, fin] of tramos(l, d.fecha.getDay()))
    for (let m = aMinutos(ini); m + 30 <= aMinutos(fin); m += 30) if (m >= minimo) lista.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  const antes = elegido("hora");
  $("#horas").innerHTML = lista.length
    ? lista.map((h) => `<label><input type="radio" name="hora" value="${h}"${h === antes ? " checked" : ""}>${h}</label>`).join("")
    : `<p class="sin-horas">Hoy ya no quedan turnos en este local. Elige otro día.</p>`;
  if (lista.length) marcarOcupadas(l, d);
}
// Con Opti+ Central: se apagan las horas que ya están tomadas en la agenda de ese local
const fechaIso = (f) => `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, "0")}-${String(f.getDate()).padStart(2, "0")}`;
const libresCache = {};
async function marcarOcupadas(l, d) {
  if (!DATOS.central) return;
  const s = servicioElegido();
  const clave = `${l.id}|${fechaIso(d.fecha)}|${s?.id || "examen"}`;
  try {
    libresCache[clave] = libresCache[clave] || fetch(`${DATOS.central}/api/disponibilidad?local=${l.id}&fecha=${fechaIso(d.fecha)}&servicio=${s?.id || "examen"}`).then((r) => r.json());
    const r = await libresCache[clave];
    if (!r.ok || clave !== `${(localElegido() || LOCALES[0]).id}|${fechaIso(diaElegido().fecha)}|${servicioElegido()?.id || "examen"}`) return;
    const libres = new Set(r.libres || []);
    form.querySelectorAll('[name="hora"]').forEach((i) => {
      const ocupada = !libres.has(i.value);
      i.disabled = ocupada;
      if (ocupada) i.checked = false;
      Object.assign(i.parentElement.style, { opacity: ocupada ? ".35" : "", textDecoration: ocupada ? "line-through" : "", pointerEvents: ocupada ? "none" : "" });
      i.parentElement.title = ocupada ? "Ya está tomada" : "";
    });
    if (!libres.size) $("#horas").insertAdjacentHTML("beforeend", `<p class="sin-horas">Este día ya está lleno en este local. Elige otro día u otro local.</p>`);
  } catch (err) { delete libresCache[clave]; /* sin conexión con la plataforma: se muestran todas las horas */ }
}
$("#dia").addEventListener("change", horas);
form.addEventListener("change", (e) => { if (e.target.name === "local") horas(); });
// Si hoy ya no quedan turnos, que empiece en mañana
if (dias[0].hoy && ahora.getHours() * 60 + ahora.getMinutes() + 30 > aMinutos((tramos(LOCALES[0], ahora.getDay())[0] || ["", "00:00"])[1])) $("#dia").value = "1";
horas();

// Lo que el paciente escribió, ordenado para el resumen y para el WhatsApp
function datosCita() {
  const f = new FormData(form);
  const l = localElegido();
  const s = servicioElegido();
  const d = diaElegido();
  const visible = (campo) => !form.querySelector(`[name="${campo}"]`).closest("[data-solo]")?.hidden;
  const molestias = visible("sintoma") ? f.getAll("sintoma").map((t) => t === "Otra molestia" && f.get("otra").trim() ? `Otra: ${f.get("otra").trim()}` : t) : [];
  return {
    l, s, d,
    hora: d.domingo ? "" : f.get("hora"),
    nombres: f.get("nombres").trim(),
    apellidos: f.get("apellidos").trim(),
    paciente: `${f.get("nombres").trim()} ${f.get("apellidos").trim()}`.trim(),
    cedula: f.get("cedula").replace(/\D/g, ""),
    ocupacion: f.get("ocupacion").trim(),
    ciudad: f.get("ciudad").trim(),
    correo: f.get("correo").trim(),
    direccion: f.get("direccion").trim(),
    antecedentes: visible("antecedente") ? [...f.getAll("antecedente"), f.get("antecedente-otro").trim()].filter(Boolean) : [],
    reserva: f.get("quien") === "otro" ? f.get("reserva").trim() : "",
    whatsapp: f.get("whatsapp").trim(),
    edad: `${f.get("edad")} ${f.get("unidad")}`,
    molestias,
    usa: visible("usa") ? f.get("usa") || "" : "",
    busca: visible("busca") ? f.getAll("busca") : [],
    valor: s?.precio ? (s.nota ? `${s.precio} (${s.nota.toLowerCase()})` : s.precio) : "",
  };
}

// Revisa cada paso antes de avanzar: dice qué falta, sin borrar nada de lo escrito
const whatsappValido = (t) => /^(\+?593|0)?9\d{8}$/.test(t.replace(/[\s-]/g, ""));
function faltaEnPaso(n) {
  if (n === 1 && !localElegido()) return "Elige un local para seguir.";
  if (n === 2 && !servicioElegido()) return "Elige un servicio para seguir.";
  if (n === 3) {
    const c = datosCita();
    if (!c.nombres) return ["nombres", "Escribe los nombres del paciente."];
    if (!c.apellidos) return ["apellidos", "Escribe los apellidos del paciente."];
    if (elegido("quien") === "otro" && !c.reserva) return ["reserva", "Escribe tu nombre (quien reserva)."];
    if (!whatsappValido(c.whatsapp)) return ["whatsapp", "Escribe un WhatsApp de Ecuador, por ejemplo 098 123 4567."];
    const edad = Number(new FormData(form).get("edad"));
    if (!edad || edad < 1 || edad > (new FormData(form).get("unidad") === "meses" ? 11 : 110)) return ["edad", "Escribe la edad del paciente."];
    if (c.cedula && c.cedula.length !== 10) { $(".ficha-extra").open = true; return ["cedula", "La cédula tiene 10 dígitos (o déjala en blanco)."]; }
    if (c.correo && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.correo)) { $(".ficha-extra").open = true; return ["correo", "Revisa el correo (o déjalo en blanco)."]; }
    if (!$("#acepto").checked) return ["acepto", "Para agendar, acepta el aviso de privacidad."];
  }
  if (n === 4 && !diaElegido().domingo && !elegido("hora")) return "Elige una hora para seguir.";
  return "";
}

let pasoActual = 1;
function pintarResumen() {
  const c = datosCita();
  const filas = [
    ["Paciente", `${c.paciente}, ${c.edad}`], c.reserva && ["Reserva", c.reserva], ["WhatsApp", c.whatsapp],
    ["Local", `${c.l.t}. ${c.l.d}`], ["Servicio", c.s.t], c.valor && ["Valor", c.valor],
    ["Fecha", c.d.domingo ? `${c.d.valor} (con cita previa: se confirma por WhatsApp)` : `${c.d.valor}, ${c.hora}`], !c.d.domingo && ["Duración", DATOS.cita.duracion],
    c.molestias.length && ["Molestias", c.molestias.join(", ")], c.busca.length && ["Busca", c.busca.join(", ")],
    c.cedula && ["Cédula", c.cedula], c.ocupacion && ["Ocupación", c.ocupacion], c.ciudad && ["Ciudad", c.ciudad],
    c.correo && ["Correo", c.correo], c.direccion && ["Dirección", c.direccion], c.antecedentes.length && ["Antecedentes", c.antecedentes.join(", ")],
  ].filter(Boolean);
  $("#resumen-cita").innerHTML = filas.map(([k, v]) => `<div><dt>${k}</dt><dd>${seguro(v)}</dd></div>`).join("");
  const soloCentral = DATOS.central && !DATOS.centralConWhatsApp;
  $("#texto-enviar").textContent = soloCentral ? (c.d.domingo ? "Solicitar mi cita" : "Reservar mi cita") : c.d.domingo ? "Solicitar por WhatsApp" : "Confirmar por WhatsApp";
  if (soloCentral) form.querySelector('[data-paso="5"] .nota-form').textContent = "Tu cita entra directo a la agenda de Opti+ y te llega la confirmación por WhatsApp.";
}
function irAPaso(n) {
  if (n === pasoActual) return;
  const atras = n < pasoActual;
  if (!atras) {
    const falta = faltaEnPaso(pasoActual);
    const aviso = form.querySelector(`[data-error="${pasoActual}"]`);
    if (falta) {
      const [campo, texto] = Array.isArray(falta) ? falta : [null, falta];
      aviso.textContent = texto;
      aviso.hidden = false;
      if (campo) form.querySelector(`[name="${campo}"]`).focus();
      return;
    }
    aviso.hidden = true;
  }
  // «Otra consulta» no agenda: abre WhatsApp con el local elegido
  if (n === 3 && servicioElegido()?.id === "otra") {
    abrirWhatsApp(`Hola, Opti+ 👋 Te escribo por el local de la ${localElegido().t}. Tengo una consulta: `);
    return;
  }
  // El domingo se salta la hora y va directo a revisar
  pasoActual = n;
  form.querySelectorAll(".paso-form").forEach((p) => {
    const es = Number(p.dataset.paso) === n;
    p.hidden = !es;
    p.classList.toggle("desde-atras", es && atras);
  });
  $("#progreso").querySelectorAll("li").forEach((li, k) => { li.classList.toggle("hecho", k + 1 < n); li.classList.toggle("activo", k + 1 === n); });
  if (n === 4) horas();
  if (n === 5) pintarResumen();
  // En el celular, que el paso nuevo quede a la vista
  const arriba = form.getBoundingClientRect().top;
  if (arriba < 60 || arriba > innerHeight * 0.6) form.scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth", block: "start" });
  form.querySelector(`[data-paso="${n}"] legend`).focus({ preventScroll: true });
}
$("#progreso").querySelector("li").classList.add("activo");
form.addEventListener("click", (e) => { const b = e.target.closest("[data-ir-paso]"); if (b) irAPaso(Number(b.dataset.irPaso)); });
form.addEventListener("input", () => form.querySelectorAll(".error-paso").forEach((p) => { p.hidden = true; }));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const c = datosCita();
  const lineas = c.d.domingo ? [
    "¡Hola, OPTI+! 👋",
    "Me gustaría solicitar una cita para el día domingo.",
    "",
    `📍 Sucursal: ${c.l.t}`,
    `👁️ Servicio: ${c.s.t}`,
    `📅 Fecha: ${c.d.valor}`,
  ] : [
    "¡Hola, OPTI+! 👋 Quisiera agendar una cita:",
    "",
    `📍 Sucursal: ${c.l.t}`,
    `👁️ Servicio: *${c.s.t}*${c.valor ? ` · ${c.valor}` : ""}`,
    `📅 Fecha: ${c.d.valor.replace(/^./, (x) => x.toUpperCase())}`,
    `🕘 Hora: ${c.hora}`,
  ];
  lineas.push(
    `👤 Paciente: ${c.paciente}, ${c.edad}`,
    c.reserva ? `🙋 Reserva: ${c.reserva}` : null,
    `📱 WhatsApp: ${c.whatsapp}`,
    c.molestias.length ? `😣 Molestias: ${c.molestias.join(", ").toLowerCase()}` : null,
    c.usa ? `👓 ${c.usa}` : null,
    c.busca.length ? `🕶️ Busca: ${c.busca.join(", ").toLowerCase()}` : null,
    ...(c.cedula || c.ocupacion || c.ciudad || c.correo || c.direccion || c.antecedentes.length ? [
      "",
      "📋 Para mi ficha:",
      c.cedula ? `C.I.: ${c.cedula}` : null,
      c.ocupacion ? `Ocupación: ${c.ocupacion}` : null,
      c.ciudad ? `Ciudad/cantón: ${c.ciudad}` : null,
      c.correo ? `Correo: ${c.correo}` : null,
      c.direccion ? `Dirección: ${c.direccion}` : null,
      c.antecedentes.length ? `Antecedentes: ${c.antecedentes.join(", ").toLowerCase()}` : null,
    ] : []),
    "",
    c.d.domingo ? "¿Podrían ayudarme a confirmar la disponibilidad? ¡Muchas gracias!" : "✅ Acepto el aviso de privacidad y que me escriban por WhatsApp.",
  );
  const texto = lineas.filter((x) => x !== null).join("\n");
  if (!DATOS.central) { abrirWhatsApp(texto); return; }
  enviarACentral(c, texto);
});

// ---------- Opti+ Central: la cita entra sola a la agenda de la plataforma ----------
// ?desde=instagram|facebook|tiktok marca el origen; ?local=… viene del botón «Reservar» de Google Maps
const parametros = new URLSearchParams(location.search);
const DESDE = ["instagram", "facebook", "tiktok", "google"].includes(parametros.get("desde")) ? parametros.get("desde") : parametros.get("local") ? "google" : "web";
form.insertAdjacentHTML("beforeend", '<input type="text" name="sitio_web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">');
async function enviarACentral(c, texto) {
  const f = new FormData(form);
  const cuerpo = JSON.stringify({
    local: c.l.id, servicio: c.s.id, fecha: fechaIso(c.d.fecha), hora: c.hora, domingo: c.d.domingo,
    nombres: c.nombres, apellidos: c.apellidos, cedula: c.cedula, ocupacion: c.ocupacion, ciudad: c.ciudad, correo: c.correo, direccion: c.direccion,
    antecedentes: c.antecedentes, reserva: c.reserva, whatsapp: c.whatsapp, edad: c.edad, anios: f.get("unidad") === "meses" ? 0 : Number(f.get("edad")) || 0,
    molestias: c.molestias, usa: c.usa, busca: c.busca, desde: DESDE, acepto: $("#acepto").checked, sitio_web: f.get("sitio_web") || "",
  });
  // text/plain: la plataforma está en otro dominio y así el navegador no tiene que pedir permiso antes
  const pedido = (keepalive) => fetch(`${DATOS.central}/api/solicitudes`, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: cuerpo, keepalive });
  if (DATOS.centralConWhatsApp) {
    // se guarda sin esperar (keepalive termina aunque se abra WhatsApp) y se abre WhatsApp como siempre
    try { pedido(true).catch(() => {}); } catch (err) { /* sin plataforma: igual queda el WhatsApp */ }
    abrirWhatsApp(texto);
    return;
  }
  const boton = form.querySelector('[type="submit"]');
  boton.disabled = true;
  const caja = form.querySelector('[data-paso="5"] .nota-form');
  caja.textContent = "Reservando…";
  try {
    const r = await (await pedido(false)).json();
    if (!r.ok) throw new Error(r.error || "No se pudo reservar.");
    caja.innerHTML = r.estado === "agendada"
      ? `<b>¡Listo, ${seguro(c.nombres.split(" ")[0])}!</b> Tu cita quedó para el ${seguro(c.d.valor)} a las ${seguro(c.hora)} en ${seguro(c.l.t)}. Te llega la confirmación por WhatsApp.`
      : `<b>Recibimos tu pedido.</b> ${c.d.domingo ? "Te confirmamos por WhatsApp si hay atención ese domingo." : "Esa hora ya se ocupó: te escribimos por WhatsApp para darte otra."}`;
    boton.hidden = true;
  } catch (err) {
    caja.innerHTML = `${seguro(err.message || "No hubo conexión.")} Puedes enviarla por WhatsApp: <button type="button" class="enlace" id="enviar-wa-respaldo">abrir WhatsApp con tu cita</button>.`;
    $("#enviar-wa-respaldo").addEventListener("click", () => abrirWhatsApp(texto));
    boton.disabled = false;
  }
}

// ---------- Prueba de 30 segundos: ¿le toca un examen? ----------
const test = $("#test");
const marcadas = () => [...test.querySelectorAll('[aria-pressed="true"]')].map((b) => b.dataset.msg);
function pintarTest() {
  const n = marcadas().length;
  $("#test-titulo").textContent = n ? "Te conviene un examen visual" : "Marca lo que te pasa";
  $("#test-texto").textContent = n
    ? `${n === 1 ? "Es una buena razón" : "Son buenas razones"} para revisar tu medida. Es sin compromiso: te haces el examen y decides con calma.`
    : "Si no te pasa nada de esto, igual conviene un control una vez al año.";
  $("#test-boton").textContent = n ? "Agendar con estas respuestas" : "Agendar un control";
}
$("#abrir-test").addEventListener("click", () => {
  if (test.showModal) test.showModal();
  else $("#citas").scrollIntoView();
});
$("#cerrar-test").addEventListener("click", () => test.close());
// Tocar fuera de la ventana también la cierra (el fondo cuenta como la ventana misma, por eso se miran las coordenadas)
test.addEventListener("click", (e) => {
  if (e.target !== test) return;
  const r = test.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) test.close();
});
$("#test-preguntas").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
  pintarTest();
});
$("#test-agendar").addEventListener("click", () => {
  const m = marcadas();
  abrirWhatsApp(m.length
    ? ["Hola, Opti+ 👓 Hice la prueba de la página y me sale que me conviene un examen visual.", "", `👁 ${m.join(", ").replace(/^./, (c) => c.toUpperCase())}.`, "", "¿Qué día tienen hora?"].join("\n")
    : "Hola, Opti+ 👓 Quisiera agendar un examen visual de control. ¿Qué día tienen hora?");
});
pintarTest();

// ---------- Su rostro, su armazón ----------
$("#caras").innerHTML = CARAS.map((c, k) => `
  <label class="cara"><input type="radio" name="cara" value="${c.id}" ${k === 0 ? "checked" : ""}>
    <svg viewBox="0 0 74 92" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3">${c.forma}<path d="M26 40h.01M48 40h.01" stroke-width="5" stroke-linecap="round"/><path d="M29 60c5 4 11 4 16 0" stroke-linecap="round"/></g></svg>
    <b>${c.t}</b></label>`).join("");
let cara = CARAS[0];
function pintarRostro() {
  $("#r-titulo").textContent = `Rostro ${cara.t.toLowerCase()}: ${cara.titulo.toLowerCase()}`;
  $("#r-reconoce").textContent = cara.reconoce;
  $("#r-armazones").innerHTML = cara.m.map(([s, n, d]) => `<div class="armazon"><svg viewBox="0 0 54 30" aria-hidden="true"><use href="#${s}"/></svg>${n}<small>${d}</small></div>`).join("");
  $("#r-evitar").textContent = cara.evitar;
  $("#r-consejo").textContent = cara.consejo;
}
$("#caras").addEventListener("change", (e) => {
  cara = CARAS.find((c) => c.id === e.target.value);
  pintarRostro();
  const r = $(".resultado");
  r.classList.remove("cambia");
  void r.offsetWidth; // reinicia la animación
  r.classList.add("cambia");
});
pintarRostro();
// "¿Cómo saber la forma de su rostro?" se ve abierto en la computadora y cerrado en el celular (para que la página no sea tan larga)
if (matchMedia("(min-width: 701px)").matches) $("#como-saber").open = true;
$("#probarme").addEventListener("click", () => abrirWhatsApp([
  "Hola, Opti+ 👓 Usé la guía de armazones de la página:",
  "",
  `🙂 Mi rostro es ${cara.t.toLowerCase()}`,
  `🕶 Me gustaría probarme: ${cara.m.map(([, n]) => n.toLowerCase()).join(", ")}`,
  "",
  "¿En qué local los tienen y a qué hora puedo ir?",
].join("\n")));

// ---------- Catálogo ----------
const externo = (url) => /^https?:/.test(url);
const conocer = (url, texto = "Conocer", id = "") => `<a class="conocer"${id ? ` id="${id}"` : ""} href="${url}"${externo(url) ? ' target="_blank" rel="noopener"' : ""}>${seguro(texto)}${externo(url) ? " ↗" : ""}</a>`;
const botonPreguntar = (consulta, texto = "Preguntar por WhatsApp", id = "") =>
  `<button type="button" class="boton boton-negro"${id ? ` id="${id}"` : ""} data-consulta="${seguro(consulta)}">${iconoSvg("i-wa")}${seguro(texto)}</button>`;
function tarjetaProducto(p) {
  if (p.marcas) {
    const m = p.marcas[0];
    return `<article class="producto rota-marcas" id="rota-marcas" aria-label="Marcas que trabajamos">
    <div class="foto">${p.marcas.map((x, k) => `<img src="${x.foto}" alt="Lentes ${seguro(x.nombre)} (foto referencial)" loading="lazy" data-k="${k}"${k ? "" : ' class="activa"'}>`).join("")}
      ${conocer(m.web, `Conocer ${m.nombre}`, "marca-conocer")}
      <span class="marca-nombre" id="marca-nombre">${seguro(m.nombre)}</span>
      <span class="marca-puntos">${p.marcas.map((x, k) => `<button type="button" data-marca="${k}" aria-label="Ver ${seguro(x.nombre)}"${k ? "" : ' aria-current="true"'}></button>`).join("")}</span>
    </div>
    <div class="texto"><span class="tipo">${seguro(p.tipo)}</span><h3>${seguro(p.nombre)}</h3><p>${seguro(p.texto)}</p>
      <div class="pedir">${botonPreguntar(`armazones y gafas ${m.nombre}`, `Preguntar por ${m.nombre}`, "marca-preguntar")}</div></div>
  </article>`;
  }
  return `<article class="producto">
    <div class="foto"><img src="${p.foto}" alt="${seguro(p.nombre)}" loading="lazy">${conocer(p.conocer)}</div>
    <div class="texto"><span class="tipo">${seguro(p.tipo)}</span><h3>${seguro(p.nombre)}</h3><p>${seguro(p.texto)}</p>
      ${p.extra ? `<a class="extra" href="${p.extra[1]}" target="_blank" rel="noopener">${seguro(p.extra[0])} ↗</a>` : ""}
      <div class="pedir">${p.agendar
        ? `<button type="button" class="boton boton-azul" data-agendar="${p.agendar}">${iconoSvg("i-calendario")}Agendar examen</button>`
        : botonPreguntar(p.consulta || p.nombre.toLowerCase())}</div></div>
  </article>`;
}
$("#lista-catalogo").innerHTML = CATALOGO.filter((p) => p.grupo !== "lunas").map(tarjetaProducto).join("");
$("#lista-lunas").innerHTML = CATALOGO.filter((p) => p.grupo === "lunas").map(tarjetaProducto).join("");
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-consulta]");
  if (b) abrirWhatsApp(`Hola, Opti+ 👋 Vi en la página: ${b.dataset.consulta}. ¿Qué modelos y precios tienen?`);
  // «Agendar examen»: deja elegido el servicio y baja al formulario
  const a = e.target.closest("[data-agendar]");
  if (a) {
    const r = form.querySelector(`[name="servicio"][value="${a.dataset.agendar}"]`);
    if (r) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
    $("#citas").scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth" });
  }
});
// Marcas: cambian cada 2,6 s mientras se ven; se detienen al pasar el mouse o con movimiento reducido (quedan los puntos)
const rota = $("#rota-marcas");
if (rota) {
  const M = CATALOGO.find((p) => p.marcas).marcas;
  let k = 0, quieto = false, aLaVista = false;
  const mostrar = (n) => {
    k = (n + M.length) % M.length;
    rota.querySelectorAll(".foto img").forEach((im) => im.classList.toggle("activa", Number(im.dataset.k) === k));
    rota.querySelectorAll("[data-marca]").forEach((b) => (Number(b.dataset.marca) === k ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
    $("#marca-nombre").textContent = M[k].nombre;
    $("#marca-conocer").href = M[k].web;
    $("#marca-conocer").textContent = `Conocer ${M[k].nombre} ↗`;
    $("#marca-preguntar").dataset.consulta = `armazones y gafas ${M[k].nombre}`;
    $("#marca-preguntar").lastChild.textContent = `Preguntar por ${M[k].nombre}`;
  };
  rota.addEventListener("click", (e) => { const b = e.target.closest("[data-marca]"); if (b) mostrar(Number(b.dataset.marca)); });
  rota.addEventListener("mouseenter", () => { quieto = true; });
  rota.addEventListener("mouseleave", () => { quieto = false; });
  rota.addEventListener("focusin", () => { quieto = true; });
  rota.addEventListener("focusout", () => { quieto = false; });
  new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; }).observe(rota);
  if (!sinMovimiento) setInterval(() => { if (aLaVista && !quieto && !document.hidden) mostrar(k + 1); }, 2600);
}

// ---------- Locales ----------
const celular = matchMedia("(max-width: 700px)");
const puntero = matchMedia("(hover: hover) and (pointer: fine)").matches;
const textoResenas = (l) => l.resenas > 1 ? `${l.resenas} reseñas` : "Nuevo en Google";
$("#pines").innerHTML = LOCALES.map((l, k) => `
  <button type="button" class="pin" data-local="${l.id}" style="left:${l.x}%;top:${l.y}%;--k:${k}" aria-label="Local ${k + 1}: ${seguro(l.t)}"><i></i><span>${k + 1}</span></button>`).join("");
$("#plano-foto").insertAdjacentHTML("afterbegin", LOCALES.map((l) => `<img src="${l.foto}" alt="Local de Opti+ en la ${seguro(l.t)}" data-local="${l.id}" loading="lazy">`).join(""));
pendiente($("#plano-foto"), "fotos-locales");
$("#lista-locales").innerHTML = LOCALES.map((l, k) => `
  <article class="local" data-local="${l.id}" tabindex="0" aria-label="Local ${k + 1}: ${seguro(l.t)}">
    <div class="local-foto${POR_CONFIRMAR.has("fotos-locales") ? " pc" : ""}"><img src="${l.foto}" alt="" loading="lazy"><span class="num">${k + 1}<i>+</i></span></div>
    <div class="local-cuerpo">
      <span class="num">${k + 1}<i>+</i></span>
      <div>
        <h3>${seguro(l.t)}${l.nuevo ? ' <span class="nuevo">Nuevo</span>' : ""}</h3>
        <p>${seguro(l.d)}</p>
        <p class="meta">
          <a href="${enlaceMapa(l)}" target="_blank" rel="noopener"><span class="estrellas">★</span> 5,0 · ${textoResenas(l)}</a>
          <span class="abierto${estados[k].abierto ? "" : " cerrado"}">${estados[k].abierto ? "Abierto ahora" : "Cerrado ahora"}</span>
          <span class="sabado">Sábados hasta las ${l.sabado[1]}</span>
        </p>
        <div class="enlaces">
          <a class="boton boton-negro boton-chico" href="${enlaceMapa(l)}" target="_blank" rel="noopener">Cómo llegar ↗</a>
          <a class="boton boton-wa boton-chico" href="${enlaceWhatsApp(`Hola, Opti+ 👋 Te escribo por el local de la ${l.t}.`)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>WhatsApp</a>
        </div>
        <a class="primera-resena" href="${enlaceResena(l)}" target="_blank" rel="noopener">${l.resenas < 5 ? "¿Ya nos visitaste aquí? Deja una de las primeras reseñas ↗" : "¿Te atendimos aquí? Cuéntanos cómo te fue ↗"}</a>
      </div>
    </div>
  </article>`).join("");
$("#puntos-locales").innerHTML = LOCALES.map(() => "<i></i>").join("");
const listaLocales = $("#lista-locales");
function mostrarLocal(id, mover = false) {
  const k = LOCALES.findIndex((x) => x.id === id);
  const l = LOCALES[k];
  document.querySelectorAll(".local, .pin, #plano-foto img").forEach((n) => n.classList.toggle("activo", n.dataset.local === id));
  document.querySelectorAll("#puntos-locales i").forEach((n, i) => n.classList.toggle("activo", i === k));
  $("#plano-foto-texto").innerHTML = `<b>${k + 1}+ · ${seguro(l.t)}</b>${seguro(l.d)}`;
  // En el celular las tarjetas se deslizan de lado: se mueve hasta la del local elegido
  if (mover && celular.matches) {
    const tarjeta = listaLocales.querySelector(`[data-local="${id}"]`);
    listaLocales.scrollTo({ left: tarjeta.offsetLeft - listaLocales.offsetLeft - 16, behavior: sinMovimiento ? "auto" : "smooth" });
  }
}
document.querySelectorAll(".local, .pin").forEach((n) => {
  if (puntero) n.addEventListener("mouseenter", () => mostrarLocal(n.dataset.local));
  n.addEventListener("focus", () => mostrarLocal(n.dataset.local));
  n.addEventListener("click", (e) => { if (!e.target.closest("a")) mostrarLocal(n.dataset.local, n.classList.contains("pin")); });
});
// Al deslizar las tarjetas en el celular, el pin del plano sigue a la tarjeta que se ve
if ("IntersectionObserver" in window) {
  const ioLocales = new IntersectionObserver((entradas) => {
    if (!celular.matches) return;
    const vista = entradas.filter((en) => en.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (vista) mostrarLocal(vista.target.dataset.local);
  }, { root: listaLocales, threshold: 0.6 });
  listaLocales.querySelectorAll(".local").forEach((n) => ioLocales.observe(n));
}
mostrarLocal(LOCALES[0].id);
const hoy = new Date().getDay();
$("#tabla-horario").innerHTML = FILAS_HORARIO.map(([d, , h, corto]) => {
  const esHoy = d === 1 ? hoy >= 1 && hoy <= 5 : hoy === d;
  return `<div class="${esHoy ? "hoy" : ""}"><b>${corto}${esHoy ? " · hoy" : ""}</b><span>${h}</span></div>`;
}).join("");
pendiente($("#tabla-horario"), "horario");
$("#estado").innerHTML = textoAhora();
$("#estado").classList.toggle("cerrado", !abiertos.length);
$("#nota-horario").textContent = notaSabado ? `El sábado ${notaSabado}. Los domingos, con cita previa.` : "Mismo horario en los tres locales.";

// ---------- Reseñas ----------
const resenas = RESENAS.filter((r) => TRABAJO || !r.ejemplo);
const temas = [...new Set(resenas.flatMap((r) => r.temas))];
function pintarResenas(tema) {
  $("#lista-resenas").innerHTML = resenas.filter((r) => !tema || r.temas.includes(tema)).map((r) => `
    <figure class="resena${r.ejemplo ? " ejemplo" : ""}">
      <span class="estrellas" aria-label="5 estrellas">★★★★★</span>
      <blockquote>“${seguro(r.texto)}”</blockquote>
      <figcaption><span class="inicial" aria-hidden="true">${seguro(r.nombre[0])}</span><span><b>${seguro(r.nombre)}</b>${r.local ? seguro(r.local) + " · " : ""}Google</span></figcaption>
    </figure>`).join("");
  document.querySelectorAll("#filtros button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.tema || "") === (tema || ""))));
}
if (temas.length > 1) {
  $("#filtros").innerHTML = `<button type="button" data-tema="">Las más destacadas</button>` + temas.map((t) => `<button type="button" data-tema="${seguro(t)}">${seguro(t)}</button>`).join("");
  $("#filtros").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) pintarResenas(b.dataset.tema); });
} else $("#filtros").hidden = true;
pintarResenas("");
$("#ver-google").href = DATOS.verResenas;
$("#dejar-resena").innerHTML = LOCALES.map((l) => `<a class="boton boton-azul boton-chico" href="${enlaceResena(l)}" target="_blank" rel="noopener">${l.corto} ↗</a>`).join("");

// ---------- Nosotros ----------
const N = DATOS.nosotros;
$("#historia").textContent = N.historia;
$("#mision").textContent = N.mision;
$("#compromiso").textContent = N.compromiso;
$("#valores").innerHTML = N.valores.map((v) => `<span>${seguro(v)}</span>`).join("");
$("#trayectoria").innerHTML = N.trayectoria.map(([t, d]) => `<li><b>${seguro(t)}</b>${seguro(d)}</li>`).join("");
pendiente($("#trayectoria"), "trayectoria");
for (const k of ["historia", "mision", "compromiso", "valores"]) if (!POR_CONFIRMAR.has(k)) $("#" + k).classList.remove("pc");

// ---------- Pie y barra del celular ----------
$("#pie-locales").innerHTML = LOCALES.map((l) => `<p><a href="${enlaceMapa(l)}" target="_blank" rel="noopener">${seguro(l.t)}</a></p>`).join("");
$("#pie-horario").innerHTML = FILAS_HORARIO.map(([, n, h]) => `<p>${n}: ${h}</p>`).join("");
$("#pie-redes").innerHTML = DATOS.redes.map(([n, u]) => `<p><a href="${u}" target="_blank" rel="noopener">${seguro(n)}</a></p>`).join("");
$("#pie-wa").href = enlaceWhatsApp("Hola, Opti+ 👋");
$("#barra-wa").href = enlaceWhatsApp("Hola, Opti+ 👋 Tengo una consulta.");
$("#anio").textContent = new Date().getFullYear();
// La barra de abajo aparece cuando ya no se ven los botones de la portada
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([en]) => document.body.classList.toggle("barra-visible", !en.isIntersecting && en.boundingClientRect.top < 0))
    .observe($("#portada-acciones"));
} else document.body.classList.add("barra-visible");

// ---------- Aparición suave al bajar ----------
if ("IntersectionObserver" in window && !sinMovimiento) {
  const io = new IntersectionObserver((entradas) => entradas.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".aparece").forEach((n) => io.observe(n));
} else document.querySelectorAll(".aparece").forEach((n) => n.classList.add("visible"));

// ---------- Chat de preguntas frecuentes ----------
// Respuestas guardadas por palabras clave. Si no hay respuesta, pasa la pregunta a WhatsApp, a una persona del equipo.
const horarioTexto = `De lunes a viernes de 9:00 a 19:00. Los sábados de 9:00 a ${sabados.at(-1)}${notaSabado ? ` (${notaSabado})` : ""}. Los domingos te atendemos con cita previa: pídela por WhatsApp.`;
const PREGUNTAS = [
  { claves: ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches"], solo: true,
    respuesta: "¡Hola! 😊 ¿En qué te puedo ayudar? Puedes preguntarme por el examen visual, horarios, locales, armazones o precios." },
  { claves: ["gracias", "muy amable", "listo", "perfecto"], solo: true,
    respuesta: "¡Con gusto! Si necesitas algo más, aquí estamos. 👓" },
  { claves: ["agendar", "cita", "turno", "reservar", "separar", "atencion hoy", "puedo ir"],
    respuesta: "Puedes agendar tu cita en un minuto: eliges el local, el servicio, el día y la hora, y nos llega todo por WhatsApp. Te confirmamos enseguida.", ir: ["citas", "Agendar mi cita"] },
  { claves: ["examen", "medida", "vista", "revision", "graduar", "graduacion", "optometr", "chequeo", "control"],
    respuesta: `Hacemos el examen visual completo y te asesoramos con el armazón. La cita dura ${DATOS.cita.duracion.toLowerCase()}.`, ir: ["citas", "Agendar examen"] },
  { claves: ["cuesta el examen", "valor del examen", "precio del examen", "examen gratis", "gratis", "cobran el examen"],
    respuesta: "El examen visual completo cuesta $10, y es gratis si compras tus lentes con nosotros. El control visual y la asesoría de armazones son gratis.", ir: ["citas", "Agendar examen"] },
  { claves: ["precio", "cuesta", "valor", "cuanto", "costo", "barato", "economic"],
    respuesta: "El precio depende de la medida, del tipo de luna y del armazón que elijas. Tenemos opciones para cada presupuesto: cuéntanos qué buscas y te damos opciones.", wa: "Hola, Opti+ 👋 Quisiera saber precios de lentes. Busco: " },
  { claves: ["horario", "hora", "abren", "cierran", "sabado", "domingo", "atienden", "abierto", "feriado"],
    respuesta: `${textoAhora().replace(/<[^>]+>/g, "")}.\n${horarioTexto}` },
  { claves: ["donde", "local", "direccion", "ubicacion", "ubicados", "queda", "reforma", "bolivar", "mercadillo", "sucursal", "llegar"],
    respuesta: "Tenemos tres locales en el centro de Loja:\n1. 18 de Noviembre y Lourdes (junto a la papelería La Reforma)\n2. Bolívar y Mercadillo (Edificio SAID)\n3. Mercadillo 156-25 y Bolívar (el más nuevo)", ir: ["locales", "Ver los locales"] },
  { claves: ["rostro", "cara", "quedan", "favorece", "estilo", "forma"],
    respuesta: "Tenemos una guía en la página: eliges la forma de tu rostro y te mostramos qué armazones te favorecen y cuáles evitar.", ir: ["rostro", "Ver la guía"] },
  { claves: ["armazon", "marco", "montura", "modelos", "catalogo", "marcas", "oakley", "ray", "carolina", "guess", "tous", "tommy", "adidas", "puma", "kodak"],
    respuesta: "Trabajamos con marcas como Ray-Ban, Oakley, Carolina Herrera, Guess, Tous, Tommy Hilfiger, Adidas y Puma, y con lentes Transitions y Kodak. Mira lo más destacado en el catálogo o pregúntanos por un modelo.", ir: ["catalogo", "Ver catálogo"] },
  { claves: ["sol", "gafas", "uv", "polariz"],
    respuesta: "Tenemos gafas de sol con protección UV. También pueden ser con tu medida.", ir: ["catalogo", "Ver gafas de sol"] },
  { claves: ["transitions", "fotocromat", "se oscurecen", "oscurecen", "cambian de color"],
    respuesta: "Los lentes Transitions se oscurecen solos con el sol y se aclaran bajo techo. Protegen del 100 % de los rayos UV.", ir: ["catalogo", "Ver Transitions"] },
  { claves: ["pantalla", "computadora", "celular", "luz azul", "filtro", "blue"],
    respuesta: "Si pasas muchas horas frente a pantallas, te recomendamos lentes con filtro de luz azul: ayudan a que la vista se canse menos.", ir: ["citas", "Agendar examen"] },
  { claves: ["progresiv", "multifocal", "bifocal", "lejos y cerca", "leer"],
    respuesta: "Con los lentes progresivos ves de lejos y de cerca con un solo par. En el examen te explicamos si son para ti.", ir: ["citas", "Agendar examen"] },
  { claves: ["contacto", "pupilentes", "lentillas"],
    respuesta: "Sí, trabajamos con lentes de contacto, con la adaptación y el control del optómetra.", ir: ["citas", "Agendar adaptación"] },
  { claves: ["nino", "nina", "hijo", "hija", "escuela", "bebe", "colegio"],
    respuesta: "Sí, atendemos a niños y tenemos armazones resistentes y cómodos para la escuela.", ir: ["citas", "Agendar para mi hijo"] },
  { claves: ["listo", "listos", "retirar", "demora", "cuanto tarda", "entrega", "pedido", "cuando estan"],
    respuesta: "Te avisamos por WhatsApp apenas tus lentes estén listos. Si quieres saber cómo va tu pedido, escríbenos con tu nombre.", wa: "Hola, Opti+ 👋 Quisiera saber cómo va mi pedido. Mi nombre es: " },
  { claves: ["reparar", "reparacion", "arreglo", "ajuste", "ajustar", "rot", "torn", "flojo"],
    respuesta: "Ajustamos y revisamos tus lentes. Tráelos a cualquiera de nuestros locales o escríbenos qué les pasó.", wa: "Hola, Opti+ 👋 Mis lentes necesitan un ajuste o reparación: " },
  { claves: ["domicilio", "envio", "envian", "a mi casa", "delivery", "entregan"],
    respuesta: "Sí, también hacemos entrega a domicilio. Escríbanos y coordinamos la entrega.", wa: "Hola, Opti+ 👋 Quisiera coordinar una entrega a domicilio." },
  { claves: ["formas de pago", "pago", "tarjeta", "transferencia", "efectivo", "diferido", "credito", "cuotas"],
    respuesta: "Sobre formas de pago te confirma una persona del equipo, para darte el dato exacto.", wa: "Hola, Opti+ 👋 ¿Qué formas de pago tienen?" },
  { claves: ["garantia"],
    respuesta: "Sobre la garantía de tus lentes te explica una persona del equipo con todo detalle.", wa: "Hola, Opti+ 👋 ¿Qué garantía tienen los lentes?" },
];
const iconoWa = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>`;

(function chat() {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "asistente-boton";
  boton.setAttribute("aria-label", "Abrir el chat de preguntas");
  boton.setAttribute("aria-expanded", "false");
  boton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chat"/></svg><span class="asistente-aviso" aria-hidden="true"></span>`;
  const panel = document.createElement("section");
  panel.className = "asistente-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Preguntas frecuentes de Opti+");
  panel.innerHTML = `
    <header class="asistente-cabecera">
      <span class="avatar" aria-hidden="true"><svg viewBox="0 0 46 24"><use href="#gafas-logo"/></svg></span>
      <div><strong>Opti+ responde</strong><small>Respuestas al instante · una persona por WhatsApp</small></div>
      <button type="button" class="asistente-cerrar" aria-label="Cerrar">×</button>
    </header>
    <div class="asistente-mensajes" aria-live="polite"></div>
    <div class="asistente-rapidas"></div>
    <form class="asistente-form">
      <input type="text" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" autocomplete="off" enterkeyhint="send">
      <button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 11.5 21 3l-7.5 18-2.2-7.3L3 11.5Z" fill="currentColor"/></svg></button>
    </form>`;
  document.body.append(boton, panel);
  const lista = panel.querySelector(".asistente-mensajes");
  const entrada = panel.querySelector("input");
  let iniciado = false;

  const agregar = (html, quien) => {
    const m = document.createElement("div");
    m.className = `asistente-msg ${quien}`;
    m.innerHTML = html;
    lista.append(m);
    lista.scrollTop = lista.scrollHeight;
    return m;
  };
  const botonIr = ([destino, texto]) => `<button type="button" class="accion" data-ir="${destino}">${texto} →</button>`;
  const botonWa = (mensaje, texto = "Escribir por WhatsApp") => `<a class="accion wa" href="${enlaceWhatsApp(mensaje)}" target="_blank" rel="noopener">${iconoWa}${texto}</a>`;

  const buscar = (pregunta) => {
    const q = normalizar(pregunta);
    let mejor = null;
    let puntos = 0;
    for (const p of PREGUNTAS) {
      // Las frases largas pesan más que las palabras sueltas
      const n = p.claves.filter((c) => q.includes(normalizar(c))).reduce((s, c) => s + (c.includes(" ") ? 2 : 1), 0);
      if (n > puntos) { mejor = p; puntos = n; }
    }
    // Los saludos solo cuentan si el mensaje no trae otra pregunta
    if (mejor?.solo && q.split(/\s+/).length > 4) {
      const otra = PREGUNTAS.filter((p) => !p.solo).map((p) => [p, p.claves.filter((c) => q.includes(normalizar(c))).length]).sort((a, b) => b[1] - a[1])[0];
      return otra && otra[1] ? otra[0] : null;
    }
    return mejor;
  };

  const preguntar = async (texto) => {
    texto = texto.trim();
    if (!texto) return;
    agregar(seguro(texto), "cliente");
    const escribiendo = agregar("<i></i><i></i><i></i>", "negocio escribiendo");
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));
    escribiendo.remove();
    const r = buscar(texto);
    if (!r) {
      agregar(`Esa pregunta prefiero que te la responda una persona del equipo 🙂 Toca el botón y nos llega tu pregunta por WhatsApp, ya escrita.<br>${botonWa(`Hola, Opti+ 👋 Tengo una pregunta: ${texto}`, "Hablar con una persona")}`, "negocio");
      return;
    }
    let html = seguro(r.respuesta);
    if (r.ir) html += "<br>" + botonIr(r.ir);
    if (r.wa) html += "<br>" + botonWa(r.wa);
    agregar(html, "negocio");
  };

  const rapidas = ["¿Cuánto cuesta el examen?", "¿Atienden sábados?", "¿Dónde están?", "¿Qué lentes me quedan?", "Lentes Transitions"];
  const caja = panel.querySelector(".asistente-rapidas");
  for (const t of rapidas) {
    const b = Object.assign(document.createElement("button"), { type: "button", textContent: t });
    b.addEventListener("click", () => preguntar(t));
    caja.append(b);
  }
  const persona = Object.assign(document.createElement("button"), { type: "button", className: "persona", textContent: "Hablar con una persona" });
  persona.addEventListener("click", () => abrirWhatsApp("Hola, Opti+ 👋 Tengo una consulta."));
  caja.prepend(persona);

  const abrir = (si) => {
    panel.hidden = !si;
    boton.setAttribute("aria-expanded", String(si));
    boton.classList.add("visto");
    if (si && !iniciado) { iniciado = true; agregar("¡Hola! 👓 Soy el chat de Opti+. Pregúntame por el examen visual, horarios, locales o armazones. Si no sé la respuesta, te paso con una persona del equipo por WhatsApp.", "negocio"); }
    if (si && puntero) entrada.focus();
  };
  boton.addEventListener("click", () => abrir(panel.hidden));
  panel.querySelector(".asistente-cerrar").addEventListener("click", () => abrir(false));
  panel.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); preguntar(entrada.value); entrada.value = ""; });
  lista.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ir]");
    if (!b) return;
    if (matchMedia("(max-width: 700px)").matches) abrir(false);
    document.getElementById(b.dataset.ir).scrollIntoView({ behavior: "smooth" });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) abrir(false); });
})();
