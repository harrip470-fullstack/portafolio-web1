'use strict';

const buscar = document.querySelector('#buscar');
const filtros = document.querySelector('#filtros');
const trabajos = document.querySelector('#trabajos');
const resultado = document.querySelector('#resultado');
const limpiar = document.querySelector('#limpiar');
const dialogo = document.querySelector('#detalle');
const acciones = document.querySelector('#detalle-acciones');
const vistaDemo = document.querySelector('#vista-demo');
const evidencias = document.querySelector('#evidencias');
const enlaceImagen = document.querySelector('#evidencia-enlace');
const imagen = document.querySelector('#evidencia-imagen');
const caption = document.querySelector('#evidencia-caption');
const controles = document.querySelector('#galeria-controles');
const tema = document.querySelector('#tema');
const medidor = document.querySelector('#progreso');

let unidadActiva = 0;
let actividadAbierta;
let evidenciaActual = 0;
let botonDeOrigen;

const miniaturasVerticales = new Set(['1-a2', '2-a3', '3-a4', '4-a2', '5-a1', '5-a2']);
const miniaturasPanoramicas = new Set(['1-a1', '1-a3', '4-a3', '5-a4']);

function elemento(etiqueta, clase, texto) {
  const nodo = document.createElement(etiqueta);
  if (clase) nodo.className = clase;
  if (texto) nodo.textContent = texto;
  return nodo;
}

function ruta(actividad, archivo) {
  return `actividades/u${actividad.unidad}-${actividad.id}/${archivo}`;
}

function normalizar(valor) {
  return valor.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

const indice = new Map(actividades.map((actividad) => {
  const unidad = unidades.find(({ id }) => id === actividad.unidad);
  const texto = [actividad.titulo, actividad.tipo, actividad.resumen, ...actividad.temas, unidad.titulo, `unidad ${unidad.id}`];
  return [actividad, normalizar(texto.join(' '))];
}));

function crearTarjeta(actividad) {
  const tarjeta = elemento('article', 'card');
  const vista = elemento('div', 'card-media');
  vista.setAttribute('aria-hidden', 'true');
  if (actividad.galeria?.length) {
    const miniatura = elemento('img');
    miniatura.src = ruta(actividad, actividad.galeria[0][0]);
    miniatura.alt = '';
    miniatura.loading = 'lazy';
    miniatura.decoding = 'async';
    const id = `${actividad.unidad}-${actividad.id}`;
    if (miniaturasVerticales.has(id)) miniatura.classList.add('portrait');
    if (miniaturasPanoramicas.has(id)) miniatura.classList.add('wide-evidence');
    vista.append(miniatura);
  } else {
    vista.append(elemento('span', 'motif', actividad.motivo));
  }

  const contenido = elemento('div', 'card-body');
  const boton = elemento('button', 'card-action', 'Ver actividad');
  boton.type = 'button';
  boton.setAttribute('aria-label', `Ver actividad: ${actividad.titulo}`);
  boton.addEventListener('click', () => abrirDetalle(actividad, boton));
  contenido.append(
    elemento('p', 'card-type', actividad.tipo),
    elemento('h4', 'card-title', actividad.titulo),
    elemento('p', 'card-summary', actividad.resumen),
    boton,
  );
  tarjeta.append(vista, contenido);
  return tarjeta;
}

function mostrarActividades() {
  const palabras = normalizar(buscar.value).split(/\s+/).filter(Boolean);
  const visibles = actividades.filter((actividad) => (
    (!unidadActiva || unidadActiva === actividad.unidad)
    && palabras.every((palabra) => indice.get(actividad).includes(palabra))
  ));
  filtros.querySelectorAll('button').forEach((boton) => {
    boton.setAttribute('aria-pressed', String(Number(boton.dataset.unidad) === unidadActiva));
  });
  limpiar.hidden = !unidadActiva && !palabras.length;
  resultado.textContent = visibles.length === 1 ? '1 actividad' : `${visibles.length} actividades`;
  trabajos.replaceChildren();

  if (!visibles.length) {
    trabajos.append(elemento('p', 'empty', 'No encontré actividades con esa búsqueda. Prueba con otro tema o limpia los filtros.'));
    actualizarProgreso();
    return;
  }

  for (const unidad of unidades) {
    const grupo = visibles.filter((actividad) => actividad.unidad === unidad.id);
    if (!grupo.length) continue;
    const seccion = elemento('section', 'unit');
    const encabezado = elemento('div', 'unit-heading');
    const titulo = elemento('h3', '', unidad.titulo);
    titulo.id = `unidad-${unidad.id}`;
    encabezado.append(elemento('p', 'eyebrow', `Unidad ${unidad.id}`), titulo, elemento('p', '', unidad.temas));
    seccion.dataset.unit = unidad.id;
    seccion.setAttribute('aria-labelledby', titulo.id);
    const tarjetas = elemento('div', 'cards');
    tarjetas.append(...grupo.map(crearTarjeta));
    seccion.append(encabezado, tarjetas);
    trabajos.append(seccion);
  }
  actualizarProgreso();
}

function enlace(texto, url, principal = false) {
  const nodo = elemento('a', `button ${principal ? 'button-primary' : 'button-secondary'}`, texto);
  nodo.href = url;
  nodo.target = '_blank';
  nodo.rel = 'noopener noreferrer';
  if (/\.(?:docx|pptx)$/i.test(url)) nodo.download = '';
  return nodo;
}

function mostrarDemo(boton, actividad) {
  if (!vistaDemo.hidden) {
    vistaDemo.replaceChildren();
    vistaDemo.hidden = true;
    boton.textContent = 'Vista previa';
    boton.setAttribute('aria-expanded', 'false');
    return;
  }
  const marco = elemento('iframe');
  marco.title = `Vista previa de ${actividad.titulo}`;
  marco.setAttribute('sandbox', 'allow-scripts');
  marco.referrerPolicy = 'no-referrer';
  marco.src = ruta(actividad, actividad.demo);
  vistaDemo.append(marco);
  vistaDemo.hidden = false;
  boton.textContent = 'Ocultar vista previa';
  boton.setAttribute('aria-expanded', 'true');
}

function mostrarEvidencia(direccion = 0) {
  const galeria = actividadAbierta?.galeria;
  const cantidad = galeria?.length ?? 0;
  evidencias.hidden = !cantidad;
  if (!cantidad) return;
  evidenciaActual = (evidenciaActual + direccion + cantidad) % cantidad;
  const [archivo, titulo] = galeria[evidenciaActual];
  imagen.src = ruta(actividadAbierta, archivo);
  imagen.alt = titulo;
  enlaceImagen.href = imagen.src;
  enlaceImagen.setAttribute('aria-label', `Ampliar evidencia: ${titulo}`);
  caption.textContent = cantidad === 1 ? titulo : `${titulo} (${evidenciaActual + 1}/${cantidad})`;
  controles.hidden = cantidad < 2;
}

function abrirDetalle(actividad, origen) {
  actividadAbierta = actividad;
  botonDeOrigen = origen;
  evidenciaActual = 0;
  document.querySelector('#detalle-unidad').textContent = `Unidad ${actividad.unidad} · ${actividad.tipo}`;
  document.querySelector('#detalle-titulo').textContent = actividad.titulo;
  document.querySelector('#detalle-descripcion').textContent = actividad.resumen;
  const creditos = document.querySelector('#detalle-creditos');
  creditos.hidden = !actividad.creditos;
  creditos.textContent = actividad.creditos ?? '';
  acciones.replaceChildren();

  if (actividad.demo) {
    const boton = elemento('button', 'button button-primary', 'Vista previa');
    boton.type = 'button';
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-controls', 'vista-demo');
    boton.addEventListener('click', () => mostrarDemo(boton, actividad));
    acciones.append(boton, enlace('Abrir demo', ruta(actividad, actividad.demo)));
  }
  for (const [texto, url] of actividad.enlaces ?? []) {
    acciones.append(enlace(texto, url, !acciones.children.length));
  }
  for (const [texto, archivo] of actividad.archivos ?? []) {
    acciones.append(enlace(texto, ruta(actividad, archivo), !acciones.children.length));
  }

  mostrarEvidencia();
  dialogo.showModal();
  dialogo.scrollTop = 0;
}

function usarTema(valor) {
  const oscuro = valor === 'oscuro';
  document.documentElement.dataset.theme = oscuro ? 'oscuro' : 'claro';
  tema.setAttribute('aria-pressed', String(oscuro));
  tema.setAttribute('aria-label', oscuro ? 'Activar tema claro' : 'Activar tema oscuro');
}

function actualizarProgreso() {
  const alto = document.documentElement.scrollHeight - window.innerHeight;
  const rango = alto > 0 ? Math.min(1, Math.max(0, window.scrollY / alto)) : 0;
  medidor.style.transform = `scaleX(${rango})`;
}

document.querySelector('#total-unidades').textContent = unidades.length;
document.querySelector('#total-actividades').textContent = actividades.length;
for (const [id, texto] of [[0, 'Todas'], ...unidades.map((unidad) => [unidad.id, `Unidad ${unidad.id}`])]) {
  const boton = elemento('button', 'filter', texto);
  boton.dataset.unidad = id;
  boton.type = 'button';
  boton.addEventListener('click', () => {
    unidadActiva = id;
    mostrarActividades();
  });
  filtros.append(boton);
}

buscar.addEventListener('input', mostrarActividades);
limpiar.addEventListener('click', () => {
  unidadActiva = 0;
  buscar.value = '';
  mostrarActividades();
  buscar.focus();
});

document.querySelector('#anterior').addEventListener('click', () => mostrarEvidencia(-1));
document.querySelector('#siguiente').addEventListener('click', () => mostrarEvidencia(1));
dialogo.addEventListener('click', (evento) => {
  if (evento.target === dialogo) {
    const { top, right, bottom, left } = dialogo.getBoundingClientRect();
    if (evento.clientX < left || evento.clientX > right || evento.clientY < top || evento.clientY > bottom) dialogo.close();
  }
});
dialogo.addEventListener('close', () => {
  vistaDemo.replaceChildren();
  vistaDemo.hidden = true;
  imagen.removeAttribute('src');
  actividadAbierta = undefined;
  botonDeOrigen?.focus({ preventScroll: true });
});

let temaGuardado;
try { temaGuardado = localStorage.getItem('andrea-portafolio-tema'); } catch { /* El archivo local puede bloquear el almacenamiento. */ }
usarTema(temaGuardado || (matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'));
tema.addEventListener('click', () => {
  const nuevo = document.documentElement.dataset.theme === 'oscuro' ? 'claro' : 'oscuro';
  usarTema(nuevo);
  try { localStorage.setItem('andrea-portafolio-tema', nuevo); } catch { /* El cambio aún funciona en esta pestaña. */ }
});

let animando = false;
window.addEventListener('scroll', () => {
  if (animando) return;
  animando = true;
  requestAnimationFrame(() => {
    actualizarProgreso();
    animando = false;
  });
}, { passive: true });
window.addEventListener('resize', actualizarProgreso);
mostrarActividades();
