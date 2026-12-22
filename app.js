/* Aplicación del itinerario. El contenido vive en datos.js. */
"use strict";
{
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sinTildes = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const icono = (n, cls = "i") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const leer = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };

/* ---------- Estado ---------- */
const CATEGORIAS = { todas: "Todas", actividad: "Paseos", traslado: "Traslados", alimentacion: "Comidas", descanso: "Descanso" };
const CATEGORIA_1 = { actividad: "Paseo", traslado: "Traslado", alimentacion: "Comida", descanso: "Descanso" };
const K_HECHAS = "itinerario_medellin_completadas_v1"; // la misma clave de la versión anterior
const estado = {
  vista: "todo", categoria: "todas", busca: "", elegida: null,
  hechas: new Set(leer(K_HECHAS, [])),
  origen: leer("viaje-origen", "plan"),   // "plan", "gps" o la clave de un lugar
  gps: null, minGps: null,                // última posición y minutos por carretera desde ella
  propios: leer("viaje-lugares", {}),     // hospedaje de Rionegro fijado en este teléfono
};
delete estado.propios.casa;              // la casa ya tiene su ubicación exacta en datos.js
const ACTS = VIAJE.flatMap(d => d.actividades.map((a, i) => ({ ...a, dia: d, i, id: `${d.id}-${i}`, clave: `d${d.id}-${a.hora}` })));
const porId = id => ACTS.find(a => a.id === id);
const lugar = k => ({ ...LUGARES[k], ...(estado.propios[k] || {}) });

/* ---------- Hora de Colombia. Prueba: agregar ?simular=2026-12-26T09:00 a la dirección ---------- */
const simulada = new URLSearchParams(location.search).get("simular");
const ahora = () => simulada || new Date().toLocaleString("sv-SE", { timeZone: "America/Bogota" }).replace(" ", "T").slice(0, 16);
const hoy = () => ahora().slice(0, 10);
function momento(a) {
  const t = ahora();
  if (a.dia.fecha !== t.slice(0, 10)) return "";
  const h = t.slice(11);
  if (h >= a.inicio && h < a.fin) return "Ahora";
  const sig = ACTS.find(x => x.dia === a.dia && x.inicio > h);
  return sig === a ? "Sigue" : "";
}

/* ---------- Tiempos ---------- */
const rad = g => g * Math.PI / 180;
function km(a, b) {
  const x = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}
const interp = (x, x0, x1, y0, y1) => y0 + (y1 - y0) * Math.min(1, Math.max(0, (x - x0) / (x1 - x0)));
const redondea = m => m < 30 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5;
function duracion(m) {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return `${h} h${r ? ` ${r} min` : ""}`;
}
function rango(lo, hi) {
  lo = redondea(lo); hi = redondea(hi);
  if (lo >= hi) return duracion(hi);
  return hi < 60 ? `${lo} a ${hi} min` : `${duracion(lo)} a ${duracion(hi)}`;
}
/* Minutos en carro sin tráfico entre dos lugares del viaje, o por distancia si no hay ruta guardada. */
function minutosCarro(desde, hasta) {
  const a = LUGARES[desde], b = LUGARES[hasta], pa = lugar(desde), pb = lugar(hasta);
  const cerca = km(a, pa) < 1.5 && km(b, pb) < 1.5;
  if (cerca && a.ruta != null && b.ruta != null && a.ruta !== b.ruta) return RUTAS[a.ruta][b.ruta];
  return porDistancia(km(pa, pb));
}
const porDistancia = d => d * 1.45 / interp(d, 5, 25, 30, 40) * 60;

const conGps = () => estado.origen === "gps" && estado.gps;
/* Trayecto entre dos lugares; salida "gps" = la posición del teléfono.
   Devuelve {icono, texto, modo, desde}, o null si es el mismo sitio. */
function tramo(salida, hasta) {
  const gps = salida === "gps", desde = gps ? estado.gps : lugar(salida), nombre = gps ? "tu ubicación" : desde.nombre;
  if (salida === hasta) return null;
  const d = km(desde, lugar(hasta));
  if (d < .12) return gps ? { icono: "pin", texto: "Ya estás aquí", modo: "", desde: nombre } : null;
  if (d > 150) return { icono: "pin", texto: `A ${Math.round(d)} km`, modo: "en línea recta", desde: nombre };
  if (d < .9) { const p = d * 1.35 / 3.8 * 60; return { icono: "pie", texto: rango(p, p * 1.4), modo: "a pie", desde: nombre }; }
  const min = gps ? estado.minGps?.[hasta] ?? porDistancia(d) : minutosCarro(salida, hasta);
  // Margen por tráfico: mayor en trayectos cortos de ciudad que en carretera
  return { icono: "carro", texto: rango(min * interp(min, 10, 90, 1.3, 1.1), min * interp(min, 10, 90, 1.9, 1.4)), modo: "en carro", desde: nombre };
}
function llegada(a) {
  let k = "gps";
  if (!conGps()) {
    k = estado.origen;
    if (k === "plan" || k === "gps") {
      if (a.modo === "vuelo") return null;
      if (a.modo === "metro") { // en metro o cable vale el tiempo previsto en el plan
        const [h1, m1, h2, m2] = `${a.inicio}:${a.fin}`.split(":").map(Number);
        return { icono: "metro", texto: `Unos ${duracion(h2 * 60 + m2 - h1 * 60 - m1)}`, modo: "en metro", desde: lugar(a.desde).nombre };
      }
      k = a.desde || (a.i ? ACTS[ACTS.findIndex(x => x.id === a.id) - 1].lugar : null);
    }
    if (!k) return null;
  }
  return tramo(k, a.lugar);
}
/* La casa es la referencia hasta la entrega del miércoles 30 en la mañana. */
const conCasa = a => a.dia.id <= 5 && a.lugar !== "casa" && a.modo !== "vuelo";
const htmlTiempo = a => { const t = llegada(a); return t ? `<p class="tiempo">${icono(t.icono)}<span><b>${t.texto}</b> ${t.modo}</span></p>` : ""; };

/* ---------- Ubicación del teléfono ---------- */
const pedirPosicion = () => new Promise((ok, mal) => {
  if (!navigator.geolocation) return mal({ code: 2 });
  navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lng: p.coords.longitude, t: Date.now() }), mal,
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
});
/* Tiempos por carretera desde el GPS. La posición se redondea a unos 100 m antes de enviarla a OSRM. */
async function rutasDesdeGps(p) {
  const claves = Object.keys(LUGARES).filter(k => km(p, lugar(k)) < 150);
  if (!claves.length) return null;
  const pts = [`${p.lng.toFixed(3)},${p.lat.toFixed(3)}`, ...claves.map(k => { const l = lugar(k); return `${l.lng.toFixed(5)},${l.lat.toFixed(5)}`; })];
  const c = new AbortController(), reloj = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(`https://router.project-osrm.org/table/v1/driving/${pts.join(";")}?sources=0&annotations=duration`, { signal: c.signal });
    const j = await r.json();
    return Object.fromEntries(claves.map((k, i) => [k, j.durations[0][i + 1]]).filter(x => x[1] != null).map(([k, s]) => [k, s / 60]));
  } catch { return null; } finally { clearTimeout(reloj); }
}
async function usarGps(silencio) {
  if (!silencio) aviso("Buscando tu ubicación…");
  try {
    const p = await pedirPosicion();
    if (estado.gps && estado.minGps && km(p, estado.gps) < .25) estado.gps = p;
    else { estado.gps = p; estado.minGps = null; fijarOrigen("gps"); estado.minGps = await rutasDesdeGps(p); }
    fijarOrigen("gps");
    if (!silencio) aviso("Tiempos calculados desde tu ubicación");
  } catch (e) {
    if (silencio) return;
    if (estado.origen === "gps") fijarOrigen("plan");
    abrirOrigen(e.code === 1 ? "No hay permiso para usar tu ubicación. Actívalo en el navegador o elige desde dónde sales."
                             : "No se pudo obtener tu ubicación. Elige desde dónde sales.");
  }
}
function fijarOrigen(k) { estado.origen = k; guardar("viaje-origen", k); pintar(true); }
const nombreOrigen = () => estado.origen === "gps" && estado.gps ? "Tu ubicación actual"
  : estado.origen === "plan" || estado.origen === "gps" ? "La parada anterior" : lugar(estado.origen).nombre;

/* ---------- Google Maps ---------- */
function enlaces(k) {
  const l = lugar(k), propio = estado.propios[k], q = encodeURIComponent(propio ? `${l.lat},${l.lng}` : l.busqueda);
  const id = !propio && l.placeId ? l.placeId : "";
  return {
    ver: `https://www.google.com/maps/search/?api=1&query=${q}${id ? `&query_place_id=${id}` : ""}`,
    ir: modo => `https://www.google.com/maps/dir/?api=1&destination=${q}${id ? `&destination_place_id=${id}` : ""}&travelmode=${modo}`,
  };
}
const externo = 'target="_blank" rel="noopener"';

/* ---------- Piezas ---------- */
const mini = a => `<img src="img/mini/${a.foto}.jpg" alt="${esc(FOTOS[a.foto].texto)}" width="360" height="360" loading="lazy">`;
const pildora = a => { const m = momento(a); return m ? `<span class="pildora">${m}</span>` : ""; };
const boton = a => { const h = estado.hechas.has(a.clave); return `<button class="marcar" data-marcar="${a.id}" aria-pressed="${h}" aria-label="Marcar como hecha: ${esc(a.titulo)}"><span>${icono("check")}</span></button>`; };
const nota = a => a.aviso ? `<p class="nota">${icono("aviso")}<span><b>${esc(a.aviso.titulo)}</b></span></p>`
  : a.alerta ? `<p class="nota">${icono("aviso")}<span>${esc(a.logistica)}</span></p>` : "";

const tarjeta = a => `<article class="tarjeta">
  <button class="abrir" data-abrir="${a.id}"><span class="foto">${mini(a)}${pildora(a)}</span>
    <h3>${esc(a.titulo)}</h3><p class="gris">${esc(a.hora)}</p></button>
  <a class="enlace mapa" href="${enlaces(a.lugar).ver}" ${externo} aria-label="Ver ${esc(lugar(a.lugar).nombre)} en Google Maps">Google Maps</a>
</article>`;

const renglon = a => `<li class="act${estado.hechas.has(a.clave) ? " hecha" : ""}" id="a-${a.id}" data-id="${a.id}">
  <button class="foto" data-abrir="${a.id}" tabindex="-1" aria-hidden="true">${mini(a)}${pildora(a)}</button>
  <div><button class="abrir" data-abrir="${a.id}"><span class="gris">${esc(a.hora)}</span><h3>${esc(a.titulo)}</h3>
      <span class="sitio">${esc(lugar(a.lugar).nombre)}</span></button>
    ${htmlTiempo(a)}
    <div class="acciones"><a class="enlace" href="${enlaces(a.lugar).ver}" ${externo} aria-label="Ver ${esc(lugar(a.lugar).nombre)} en Google Maps">Google Maps</a>
      <button class="enlace" data-abrir="${a.id}">Ver detalle</button></div></div>
  ${boton(a)}${nota(a)}
</li>`;

function detalle(a) {
  const f = FOTOS[a.foto], l = lugar(a.lugar), t = llegada(a), g = enlaces(a.lugar), h = estado.hechas.has(a.clave);
  const url = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.archivo.replace(/ /g, "_"))}`;
  return `<div class="det">
    <button class="cerrar" data-cerrar aria-label="Cerrar">${icono("x")}</button>
    <div class="portada"><img src="img/${a.foto}.jpg" alt="${esc(f.texto)}"></div>
    <div class="cuerpo">
      <p class="gris">${esc(a.hora)} · ${CATEGORIA_1[a.categoria]}</p>
      <h2>${esc(a.titulo)}</h2>
      <p>${esc(l.nombre)}</p>
      ${t ? `<div class="llegar">${icono(t.icono)}<div><b>${t.texto} ${t.modo}</b><span class="gris">Desde ${esc(t.desde)}</span></div><button class="enlace" data-origen>Cambiar</button></div>` : ""}
      <div class="botones"><a class="btn lleno" href="${g.ir(a.modo === "metro" ? "transit" : t?.icono === "pie" ? "walking" : "driving")}" ${externo}>${icono("gps")}Cómo llegar</a>
        <a class="btn" href="${g.ver}" ${externo}>${icono("pin")}Google Maps</a></div>
      ${conCasa(a) ? `<a class="volver" href="${enlaces("casa").ir("driving")}" ${externo}>${icono("casa")}<span><b>Volver a la casa</b><span class="gris">${(r => `${r.texto} ${r.modo} desde aquí`)(tramo(a.lugar, "casa"))}</span></span>${icono("der")}</a>` : ""}
      ${a.aviso ? `<div class="aviso">${icono("aviso")}<div><b>${esc(a.aviso.titulo)}</b><p>${esc(a.aviso.texto)}</p>${a.aviso.url ? `<a href="${a.aviso.url}" ${externo}>Fuente: ${esc(a.aviso.fuente)}</a>` : `<span class="gris">Fuente: ${esc(a.aviso.fuente)}</span>`}</div></div>` : ""}
      <div class="bloque"><h3>Qué haremos</h3><p>${esc(a.descripcion)}</p></div>
      <div class="bloque"><h3>Logística y comidas</h3><p>${esc(a.logistica)}</p></div>
      <button class="btn hecho" data-marcar="${a.id}" aria-pressed="${h}">${h ? `${icono("check")}Hecha` : "Marcar como hecha"}</button>
      <p class="credito">Foto: ${esc(f.texto)}. ${esc(f.autor)}, ${esc(f.licencia)}, <a href="${esc(url)}" ${externo}>Wikimedia Commons</a>.</p>
    </div></div>`;
}

/* ---------- Vistas ---------- */
const pasa = a => estado.categoria === "todas" || a.categoria === estado.categoria
  || (estado.categoria === "alimentacion" && /desayuno|almuerz|cena|merienda/i.test(a.titulo + " " + a.logistica));
const filtros = () => `<div class="filtros" role="group" aria-label="Filtrar por tipo">${Object.entries(CATEGORIAS).map(([k, v]) =>
  `<button data-cat="${k}" aria-pressed="${estado.categoria === k}">${v}</button>`).join("")}</div>`;
const vacio = txt => `<div class="vacio"><p>${txt}</p><button class="btn" data-limpiar>Ver todo el viaje</button></div>`;

function vistaTodo() {
  const falta = Math.round((Date.parse(VIAJE[0].fecha) - Date.parse(hoy())) / 864e5);
  const n = ACTS.filter(a => estado.hechas.has(a.clave)).length;
  const sub = falta > 1 ? `Faltan ${falta} días para viajar` : falta === 1 ? "¡El viaje es mañana!" : `${n} de ${ACTS.length} actividades hechas`;
  const filas = VIAJE.map(d => {
    const as = ACTS.filter(a => a.dia === d && pasa(a));
    return as.length ? `<section class="fila"><header><a href="#${d.clave}"><h2>${esc(d.fechaCompleta)}<span class="gris">${esc(d.titulo)}</span></h2>${icono("flecha")}</a>
      <div class="flechas"><button data-riel="-1" aria-label="Anteriores">${icono("izq")}</button><button data-riel="1" aria-label="Siguientes">${icono("der")}</button></div></header>
      <div class="riel">${as.map(tarjeta).join("")}</div></section>` : "";
  }).join("");
  return `<div class="dia-cab"><p class="gris">${sub}</p><h1>Siete días en Medellín y el Oriente antioqueño</h1></div>${filtros()}${filaCasa()}${filas || vacio("No hay actividades de este tipo.")}`;
}

function vistaDia(d) {
  const todas = ACTS.filter(a => a.dia === d), as = todas.filter(pasa);
  const n = todas.filter(a => estado.hechas.has(a.clave)).length;
  const prev = VIAJE[d.id - 2], sig = VIAJE[d.id];
  return `<div class="vista-dia"><div class="dia-cab"><h1>${esc(d.fechaCompleta)}</h1>
      <p class="objetivo"><b>${esc(d.titulo)}.</b> ${esc(d.objetivo)}</p>
      <p class="datos"><span>Exigencia física: ${esc(d.exigencia.toLowerCase())}</span><span>${n} de ${todas.length} hechas</span></p>${filtros()}</div>
    <div><div class="origen"><button class="desde" data-origen>${icono("pin")}<span>Tiempos desde<span>${esc(nombreOrigen())}</span></span>${icono("abajo")}</button>
      <button class="btn" data-gps>${icono("gps")}${estado.origen === "gps" && estado.gps ? "Actualizar" : "Usar mi ubicación"}</button></div>
      ${as.length ? `<ol class="lista">${as.map(renglon).join("")}</ol>` : vacio("Este día no tiene actividades de este tipo.")}
      <div class="pasos">${prev ? `<a class="btn" href="#${prev.clave}">${icono("izq")}${esc(prev.dia)}</a>` : "<span></span>"}${sig ? `<a class="btn" href="#${sig.clave}">${esc(sig.dia)}${icono("der")}</a>` : ""}</div></div>
    <aside class="panel" id="panel" aria-label="Detalle de la actividad"></aside></div>`;
}

/* ---------- Mi hospedaje ---------- */
const botonesCasa = () => { const g = enlaces("casa"); return `<div class="botones"><a class="btn lleno" href="${g.ir("driving")}" ${externo}>${icono("gps")}Cómo volver</a>
  <a class="btn" href="${g.ver}" ${externo}>${icono("pin")}Google Maps</a></div>`; };
const mapaCasa = `<div class="mapa-casa"><img src="img/mapa-casa.jpg" alt="Mapa: la casa está sobre la Carrera 77A, entre la Calle 32BB y la Calle 32C" width="640" height="440"><small>© Colaboradores de OpenStreetMap</small></div>`;
const filaCasa = () => `<a class="fila-casa" href="#hospedaje">${icono("casa")}<span><b>Mi hospedaje</b><span class="gris">${esc(HOSPEDAJE.direccion)}</span></span>${icono("der")}</a>`;

function vistaCasa() {
  const t = conGps() ? tramo("gps", "casa") : null, vistos = new Set();
  const dias = VIAJE.filter(d => d.id <= 5).map(d => {
    const as = ACTS.filter(a => a.dia === d && conCasa(a) && !vistos.has(a.lugar) && vistos.add(a.lugar))
      .map(a => ACTS.find(x => x.dia === d && x.lugar === a.lugar && x.categoria !== "traslado") || a);
    return as.length ? `<h3>${esc(d.fechaCompleta)}</h3>${as.map(a => { const r = tramo("casa", a.lugar); return `<button class="opcion" data-abrir="${a.id}"><span class="cuadro">${mini(a)}</span><span>${esc(lugar(a.lugar).nombre)}<small>${r.texto} ${r.modo}</small></span>${icono("der")}</button>`; }).join("")}` : "";
  }).join("");
  return `<div class="vista-casa"><section class="casa"><h1>Mi hospedaje</h1>
      <p class="direccion">${esc(HOSPEDAJE.direccion)}</p><p>${esc(HOSPEDAJE.sector)}. ${esc(HOSPEDAJE.referencia)}</p><p class="gris">${esc(HOSPEDAJE.fechas)}</p>
      <div class="llegar">${icono(t ? t.icono : "gps")}<div>${t ? `<b>${t.texto} ${t.modo}</b><span class="gris">Desde tu ubicación</span>` : `<b>¿A cuánto estás?</b><span class="gris">Usa el GPS del teléfono</span>`}</div><button class="enlace" data-gps>${t ? "Actualizar" : "Calcular"}</button></div>
      ${botonesCasa()}
      <div class="copiar"><button class="enlace" data-copiar>Copiar dirección</button><button class="enlace" data-compartir>Compartir ubicación</button></div>
      ${mapaCasa}
      <p class="nota suelta">${icono("aviso")}<span>Para un taxi o InDrive, verifiquen que el punto quede en Belén. Con solo la dirección escrita, el buscador de mapas puede marcar otro barrio.</span></p>
      <div class="otra"><h3>Noche del miércoles 30 de diciembre</h3><p>Rionegro, en el hospedaje que se reserve. <button class="enlace" data-info>Ver opciones</button></p></div></section>
    <section class="cercania"><h2>Tiempos desde la casa</h2>${dias}</section></div>`;
}

function vistaBusqueda() {
  const p = sinTildes(estado.busca).split(/\s+/).filter(Boolean);
  const as = ACTS.filter(a => { const t = sinTildes([a.hora, a.titulo, a.descripcion, a.logistica, lugar(a.lugar).nombre, a.dia.fechaCompleta].join(" ")); return pasa(a) && p.every(x => t.includes(x)); });
  const cab = `<div class="dia-cab"><h1>${as.length} ${as.length === 1 ? "resultado" : "resultados"}</h1></div>${filtros()}`;
  return cab + (as.length ? VIAJE.map(d => { const g = as.filter(a => a.dia === d); return g.length ? `<section class="grupo"><h2>${esc(d.fechaCompleta)}</h2><ol class="lista">${g.map(renglon).join("")}</ol></section>` : ""; }).join("")
    : `<div style="height:24px"></div>${vacio("No encontramos nada con esa búsqueda.")}`);
}

const ancha = matchMedia("(min-width:1080px)");
const diaActual = () => VIAJE.find(d => estado.vista === d.clave);

function pintar(conservar) {
  const d = diaActual(), x = conservar ? [...document.querySelectorAll(".riel")].map(r => r.scrollLeft) : [], fx = $(".filtros")?.scrollLeft;
  $("#contenido").innerHTML = estado.busca.trim() ? vistaBusqueda() : d ? vistaDia(d) : estado.vista === "hospedaje" ? vistaCasa() : vistaTodo();
  if (conservar) { document.querySelectorAll(".riel").forEach((r, i) => r.scrollLeft = x[i] || 0); if (fx) $(".filtros").scrollLeft = fx; }
  document.querySelectorAll("#dias a").forEach(e => e.toggleAttribute("aria-current", !estado.busca.trim() && e.hash === "#" + estado.vista));
  pintarPanel();
  const hoja = $("#hoja"); if (hoja.open && hoja.dataset.id) hoja.innerHTML = detalle(porId(hoja.dataset.id));
  document.querySelectorAll(".riel").forEach(r => { r.onscroll = () => flechas(r); flechas(r); });
}
function pintarPanel() {
  const d = diaActual(), p = $("#panel"); if (!p) return;
  const as = ACTS.filter(a => a.dia === d && pasa(a));
  const a = as.find(a => a.id === estado.elegida) || as.find(a => momento(a) === "Ahora") || as.find(a => momento(a)) || as[0];
  p.innerHTML = a ? detalle(a) : "";
  document.querySelectorAll(".act").forEach(e => e.classList.toggle("elegida", ancha.matches && e.dataset.id === a?.id));
}
function flechas(r) {
  const [i, s] = r.parentElement.querySelectorAll("[data-riel]");
  i.disabled = r.scrollLeft < 4; s.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 4;
}

/* ---------- Hojas ---------- */
const hoja = $("#hoja");
function abrirHoja(html, id = "") { hoja.innerHTML = html; hoja.dataset.id = id; if (!hoja.open) hoja.showModal(); hoja.scrollTop = 0; }
function abrir(id) {
  if (ancha.matches && $("#panel")) { estado.elegida = id; pintarPanel(); $("#panel").scrollTop = 0; }
  else abrirHoja(detalle(porId(id)), id);
}
function abrirOrigen(mensaje) {
  const op = (k, ic, t, s) => `<button class="opcion" data-fijar="${k}">${icono(ic)}<span>${esc(t)}${s ? `<small>${esc(s)}</small>` : ""}</span>${estado.origen === k ? icono("check") : ""}</button>`;
  const casa = k => `<button class="opcion" data-propio="${k}">${icono("pin")}<span>${esc(LUGARES[k].nombre)}<small>${estado.propios[k] ? "Ubicación guardada en este teléfono. Toca para borrarla." : "Toca al llegar para guardar aquí la ubicación exacta."}</small></span></button>`;
  abrirHoja(`<div class="hoja-simple"><button class="cerrar" data-cerrar aria-label="Cerrar">${icono("x")}</button><h2>¿Desde dónde sales?</h2>
    ${mensaje ? `<p class="gris">${esc(mensaje)}</p>` : ""}
    ${op("gps", "gps", "Mi ubicación actual", "Usa el GPS del teléfono")}${op("plan", "flecha", "La parada anterior del plan", "Según el orden del itinerario")}
    <h3>Hospedaje del miércoles 30 de diciembre</h3>${casa("hospedaje")}
    <h3>Otro punto de partida</h3>${Object.keys(LUGARES).filter(k => k !== "cucuta").map(k => op(k, "pin", lugar(k).nombre)).join("")}</div>`);
}
function abrirCreditos() {
  abrirHoja(`<div class="hoja-simple"><button class="cerrar" data-cerrar aria-label="Cerrar">${icono("x")}</button><h2>Créditos de las fotos</h2>
    <p class="gris">Tomadas de Wikimedia Commons y recortadas. Las que tienen licencia CC BY-SA se comparten con la misma licencia.</p>
    ${Object.values(FOTOS).map(f => `<p class="cred"><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.archivo.replace(/ /g, "_"))}" ${externo}>${esc(f.texto)}</a><br><span class="gris">${esc(f.autor)} · ${esc(f.licencia)}</span></p>`).join("")}</div>`);
}
let reloj;
function aviso(t) { const e = $("#toast"); e.textContent = t; e.classList.add("ver"); clearTimeout(reloj); reloj = setTimeout(() => e.classList.remove("ver"), 2600); }

async function copiar(t, ok) { try { await navigator.clipboard.writeText(t); aviso(ok); } catch { aviso(t); } }

/* ---------- Eventos ---------- */
document.addEventListener("click", async e => {
  if (e.target === hoja) return hoja.close();
  const b = e.target.closest("button,[data-abrir]"); if (!b) return;
  const d = b.dataset;
  if (d.abrir) abrir(d.abrir);
  else if ("cerrar" in d) hoja.close();
  else if (d.marcar) {
    const a = porId(d.marcar), h = !estado.hechas.has(a.clave);
    estado.hechas[h ? "add" : "delete"](a.clave); guardar(K_HECHAS, [...estado.hechas]); pintar(true);
    (hoja.open ? $(".hecho", hoja) : $(`.act [data-marcar="${a.id}"]`))?.focus({ preventScroll: true });
  }
  else if (d.cat) { estado.categoria = d.cat; pintar(true); $(`[data-cat="${d.cat}"]`)?.focus({ preventScroll: true }); }
  else if (d.riel) { const r = b.closest(".fila").querySelector(".riel"); r.scrollBy({ left: d.riel * r.clientWidth * .8, behavior: "smooth" }); }
  else if ("gps" in d) usarGps();
  else if ("origen" in d) abrirOrigen();
  else if (d.fijar) { hoja.close(); d.fijar === "gps" ? usarGps() : fijarOrigen(d.fijar); }
  else if (d.propio) {
    const k = d.propio;
    if (estado.propios[k]) { delete estado.propios[k]; aviso("Ubicación borrada"); }
    else {
      try { const p = await pedirPosicion(); estado.propios[k] = { lat: p.lat, lng: p.lng }; aviso("Ubicación guardada en este teléfono"); }
      catch { return aviso("No se pudo obtener tu ubicación"); }
    }
    guardar("viaje-lugares", estado.propios); estado.minGps = null; pintar(true); abrirOrigen();
  }
  else if ("copiar" in d) copiar(HOSPEDAJE.direccion, "Dirección copiada");
  else if ("compartir" in d) {
    const url = enlaces("casa").ver;
    if (navigator.share) { try { await navigator.share({ title: "Mi hospedaje en Medellín", text: HOSPEDAJE.direccion, url }); return; } catch (x) { if (x.name === "AbortError") return; } }
    copiar(`${HOSPEDAJE.direccion} ${url}`, "Ubicación copiada para pegar en un mensaje");
  }
  else if ("info" in d) $("#info").scrollIntoView({ behavior: "smooth" });
  else if (d.ir) ir(d.ir);
  else if ("limpiar" in d) { estado.categoria = "todas"; ir("todo"); }
  else if (b.id === "verCreditos") abrirCreditos();
});
hoja.addEventListener("close", () => { hoja.dataset.id = ""; });
const q = $("#q");
q.addEventListener("input", () => { estado.busca = q.value; pintar(); });
$("#buscador").addEventListener("submit", e => { e.preventDefault(); q.value.trim() ? q.blur() : q.focus(); });
document.addEventListener("keydown", e => {
  const r = document.activeElement?.closest?.(".riel"); if (!r || !/^Arrow(Left|Right)$/.test(e.key)) return;
  e.preventDefault(); r.scrollBy({ left: e.key === "ArrowRight" ? 212 : -212, behavior: "smooth" });
});

function ir(v) { if (location.hash === "#" + v) mostrar(); else location.hash = v; }
function mostrar() {
  const v = location.hash.slice(1);
  estado.vista = v === "hospedaje" || VIAJE.some(d => d.clave === v) ? v : "todo";
  document.body.dataset.vista = estado.vista;
  estado.busca = q.value = ""; estado.elegida = null;
  if (hoja.open) hoja.close();
  pintar();
  scrollTo(0, 0);
  const t = $("#dias [aria-current]"); if (t) $("#dias").scrollLeft = t.offsetLeft - (innerWidth - t.offsetWidth) / 2;
  const act = document.querySelector(".act .pildora")?.closest(".act");
  if (act && act.previousElementSibling) act.scrollIntoView({ block: "center" });
}
addEventListener("hashchange", mostrar);
ancha.addEventListener("change", () => { if (hoja.open) hoja.close(); pintar(true); });

/* ---------- Inicio ---------- */
$("#dias").innerHTML = `<a href="#todo">${icono("todo")}<b>Todo</b><span>7 días</span></a><a href="#hospedaje">${icono("casa")}<b>Hospedaje</b><span>La casa</span></a>` + VIAJE.map(d =>
  `<a href="#${d.clave}"${d.fecha === hoy() ? ' class="hoy"' : ""} aria-label="${esc(d.fechaCompleta)}: ${esc(d.corto)}">${icono(d.icono)}<b>${esc(d.dia)}</b><span>${esc(d.corto)}</span></a>`).join("");
$("#infoLista").innerHTML = INFO.map(i => `<details><summary>${esc(i.titulo)}${icono("abajo")}</summary>${i.intro ? `<p>${esc(i.intro)}</p>` : ""}${i.puntos.length ? `<ul>${i.puntos.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</details>`).join("");
$("#actualizado").textContent = `Programación actualizada el ${ACTUALIZADO}`;
const diaHoy = VIAJE.find(d => d.fecha === hoy());
if (!location.hash && diaHoy) history.replaceState(null, "", location.search + "#" + diaHoy.clave);
mostrar();

// Si ya dio permiso, renueva la ubicación al abrir y al volver a la aplicación
const renovar = async () => {
  if (estado.origen !== "gps" || document.hidden || (estado.gps && Date.now() - estado.gps.t < 12e4)) return;
  try { if ((await navigator.permissions.query({ name: "geolocation" })).state === "granted") usarGps(true); } catch { /* sin API de permisos */ }
};
renovar();
document.addEventListener("visibilitychange", renovar);
let minuto = ahora();
setInterval(() => { if (ahora() !== minuto && !hoja.open && !estado.busca && document.activeElement === document.body) { minuto = ahora(); pintar(true); } }, 3e4);
if ("serviceWorker" in navigator) {
  // sw.js recarga la página cuando hay una versión nueva
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => {
    document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => {});
}
}
