// El mapa mudo: las preguntas en las que hay que senalar un sitio con el dedo.
//
// Se responde en dos pasos, tocar y luego comprobar. Es adrede: en un movil es
// facil darle al de al lado, y fallar cuesta tres horas de reloj. Por lo mismo
// el mapa se puede ampliar, y ampliado se arrastra con el dedo.
//
// El dibujo no lleva ningun nombre, ni siquiera en el title o en un aria-label:
// el navegador lo ensenaria al pasar el raton y chivaria la respuesta.

const MUDO_ZOOMS = [1, 2, 4, 8];
let mudoElegida = null;
let mudoZoom = 1;

// Lista de lo que se pregunta en un mapa: [codigo, nombre, ...].
function mudoLista(mapa) {
  return mapa === "espana" ? PROVINCIAS : PAISES[mapa];
}

function mudoNombre(mapa, id) {
  const p = mudoLista(mapa).filter(function(x){ return x[0] === id; })[0];
  return p ? p[1] : "";
}

function mudoForma(mapa, id) {
  return CONTORNOS[mapa].formas.filter(function(f){ return f[0] === id; })[0];
}

// marcas: { codigo: clase } para la correccion. Sin marcas es el de jugar.
function mudoSvg(mapa, marcas) {
  const m = CONTORNOS[mapa];
  const tocables = {};
  mudoLista(mapa).forEach(function(p){ tocables[p[0]] = true; });

  let svg = '<svg viewBox="0 0 ' + m.ancho + ' ' + m.alto + '" class="mudo-svg" ' +
            'role="img" aria-label="Mapa mudo">';
  (m.fondo || []).forEach(function(d){ svg += '<path class="mudo-fondo" d="' + d + '"/>'; });
  // Las Canarias no caben en su sitio: van en un recuadro, como en los mapas
  // del colegio.
  if (mapa === "espana") {
    svg += '<rect class="mudo-recuadro" x="4" y="' + (m.alto - 190) + '" width="418" height="186" rx="8"/>';
  }
  m.formas.forEach(function(f){
    let clase = tocables[f[0]] ? "mudo-forma" : "mudo-gris";
    if (marcas && marcas[f[0]]) clase += " " + marcas[f[0]];
    svg += '<path class="' + clase + '" d="' + f[1] + '"' +
           (tocables[f[0]] && !marcas ? ' data-forma="' + f[0] + '"' : '') + '/>';
  });
  // En la correccion, un aro alrededor: en el mapa del mundo un pais pintado de
  // verde se puede pasar por alto.
  if (marcas) {
    Object.keys(marcas).forEach(function(id){
      const f = mudoForma(mapa, id);
      if (f && marcas[id] === "mudo-buena") {
        svg += '<circle class="mudo-aro" cx="' + f[2] + '" cy="' + f[3] + '" r="' + Math.max(34, f[4] + 14) + '"/>';
      }
    });
  }
  return svg + '</svg>';
}

function mudoHtml(pregunta) {
  return '<div class="mudo-caja" id="mudoCaja"><div class="mudo-lienzo" id="mudoLienzo">' +
         mudoSvg(pregunta.mapa) + '</div></div>' +
         '<div class="mudo-barra">' +
         '<button class="tbtn" id="mudoMenos" aria-label="Alejar el mapa">➖</button>' +
         '<button class="tbtn" id="mudoMas" aria-label="Acercar el mapa">➕</button>' +
         '<span id="mudoAviso">Toca el mapa. Con ➕ se amplía</span></div>' +
         '<button class="abtn" id="comprobarMapaBtn" style="justify-content:center" disabled>✅ Comprobar</button>';
}

function mudoPrepara() {
  mudoElegida = null;
  mudoZoom = 1;
  document.getElementById("mudoLienzo").addEventListener("click", function(e){
    const id = e.target.getAttribute("data-forma");
    if (id) mudoElige(id);
  });
  document.getElementById("mudoMas").addEventListener("click", function(){ mudoAmplia(1); });
  document.getElementById("mudoMenos").addEventListener("click", function(){ mudoAmplia(-1); });
  document.getElementById("comprobarMapaBtn").addEventListener("click", checkMapa);
  mudoAmplia(0);
  // En el movil la foto y el texto dejan el mapa por debajo de la pantalla.
  document.getElementById("mudoPregunta").scrollIntoView({ block:"start" });
}

function mudoElige(id) {
  mudoElegida = id;
  document.querySelectorAll("#mudoLienzo [data-forma]").forEach(function(p){
    p.classList.toggle("mudo-elegida", p.getAttribute("data-forma") === id);
  });
  document.getElementById("mudoAviso").textContent = "¿Seguro que es ahí?";
  document.getElementById("comprobarMapaBtn").disabled = false;
}

// Amplia o reduce dejando en el centro lo elegido, o lo que ya se veia si aun
// no se ha elegido nada.
function mudoAmplia(paso) {
  const caja = document.getElementById("mudoCaja");
  const lienzo = document.getElementById("mudoLienzo");
  let cx = (caja.scrollLeft + caja.clientWidth / 2) / (lienzo.offsetWidth || 1);
  let cy = (caja.scrollTop + caja.clientHeight / 2) / (lienzo.offsetHeight || 1);
  if (mudoElegida && paso > 0) {
    const m = CONTORNOS[activePlace.mapa];
    const f = mudoForma(activePlace.mapa, mudoElegida);
    cx = f[2] / m.ancho;
    cy = f[3] / m.alto;
  }
  const i = MUDO_ZOOMS.indexOf(mudoZoom) + paso;
  mudoZoom = MUDO_ZOOMS[Math.max(0, Math.min(MUDO_ZOOMS.length - 1, i))];
  // La caja se queda con el alto del mapa sin ampliar: lo que crece es lo de
  // dentro. El mapamundi es muy apaisado y en el movil se queda en una rendija,
  // asi que al ampliarlo se le da mas alto.
  lienzo.style.width = "100%";
  const alto = lienzo.offsetHeight + 4;
  caja.style.height = (mudoZoom === 1 ? alto : Math.max(alto, 280)) + "px";
  lienzo.style.width = (mudoZoom * 100) + "%";
  caja.scrollLeft = cx * lienzo.offsetWidth - caja.clientWidth / 2;
  caja.scrollTop = cy * lienzo.offsetHeight - caja.clientHeight / 2;
  document.getElementById("mudoMenos").disabled = mudoZoom === MUDO_ZOOMS[0];
  document.getElementById("mudoMas").disabled = mudoZoom === MUDO_ZOOMS[MUDO_ZOOMS.length - 1];
}

function checkMapa() {
  if (!activePlace || activePlace.tipo !== "mapa" || !mudoElegida) return;
  resolverRespuesta(mudoElegida === activePlace.id);
}

// Lo que se ensena al fallar: que se ha tocado y donde estaba lo que se pedia.
function mudoCorreccion(pregunta) {
  const marcas = {};
  marcas[mudoElegida] = "mudo-mala";
  marcas[pregunta.id] = "mudo-buena";
  return "Lo que has tocado es <strong>" + mudoNombre(pregunta.mapa, mudoElegida) + "</strong>. " +
         "En verde tienes <strong>" + pregunta.nombre + "</strong>:" +
         '<div class="mudo-correccion">' + mudoSvg(pregunta.mapa, marcas) + '</div>';
}
