/* ============================================================
   EJEMPLO PRACTICO: Selectores del DOM en JavaScript
   Tema: "Buscador de Hechizos de Hogwarts" (Harry Potter)

   El HTML arranca con la lista <ul id="lista-hechizos"> VACIA.
   Todas las tarjetas se crean aqui, con document.createElement,
   y usan imagenes (PNG) como icono segun la categoria del hechizo.
   El usuario puede buscar por nombre, filtrar por categoria,
   expandir una tarjeta para ver mas detalle, eliminar un hechizo
   o agregar uno nuevo: nada queda fijo en el HTML.

   Se usan los 4 selectores clasicos (ademas de querySelector,
   que ya se vio en la clase espejo):

   1. getElementById          -> selecciona UN elemento por su id
   2. getElementsByClassName  -> selecciona VARIOS por su clase
   3. getElementsByTagName    -> selecciona VARIOS por su etiqueta
   4. getElementsByName       -> selecciona VARIOS por su atributo name
   ============================================================ */


/* ------------------------------------------------------------
   Datos: icono e idioma de cada categoria, y los hechizos con
   los que arranca el buscador.
------------------------------------------------------------ */
const iconoPorCategoria = {
  encantamientos: "iconos/sparkle.png",
  defensa: "iconos/shield.png",
  utilidad: "iconos/key.png"
};

const nombreCategoria = {
  encantamientos: "Encantamiento",
  defensa: "Defensa",
  utilidad: "Utilidad"
};

const hechizosIniciales = [
  { nombre: "Lumos", categoria: "encantamientos", efecto: "Ilumina la punta de la varita",
    detalle: "Es de los primeros hechizos que se enseñan; muy útil para iluminar lugares oscuros." },
  { nombre: "Wingardium Leviosa", categoria: "encantamientos", efecto: "Hace levitar objetos livianos",
    detalle: "Requiere un movimiento de muñeca preciso y pronunciar bien la palabra." },
  { nombre: "Alohomora", categoria: "utilidad", efecto: "Abre cerraduras sin llave",
    detalle: "No funciona contra cerraduras protegidas con encantamientos más fuertes." },
  { nombre: "Accio", categoria: "utilidad", efecto: "Atrae un objeto hacia quien lo lanza",
    detalle: "Es más difícil de controlar cuanto más lejos o más pesado es el objeto." },
  { nombre: "Reparo", categoria: "utilidad", efecto: "Repara objetos rotos",
    detalle: "No siempre deja el objeto exactamente como estaba si el daño fue muy grande." },
  { nombre: "Expelliarmus", categoria: "defensa", efecto: "Desarma al oponente",
    detalle: "Es uno de los hechizos defensivos más usados en duelos." },
  { nombre: "Protego", categoria: "defensa", efecto: "Crea un escudo que repele hechizos",
    detalle: "Funciona mejor contra hechizos de potencia media." },
  { nombre: "Expecto Patronum", categoria: "defensa", efecto: "Invoca una forma protectora de luz",
    detalle: "Requiere concentrarse en un recuerdo feliz para lanzarlo con éxito." }
];


/* ------------------------------------------------------------
   Construye (con el DOM, sin innerHTML) la tarjeta <li> de un
   hechizo: su icono (una imagen <img>), nombre, efecto corto,
   badge de categoria, detalle extra y botón para eliminarlo.
------------------------------------------------------------ */
function crearTarjetaHechizo(nombre, categoria, efecto, detalle) {
  const li = document.createElement("li");
  li.className = "hechizo";

  const filaPrincipal = document.createElement("div");
  filaPrincipal.className = "fila-principal";

  const icono = document.createElement("img");
  icono.className = "icono";
  icono.src = iconoPorCategoria[categoria];
  icono.alt = nombreCategoria[categoria];

  const info = document.createElement("div");
  info.className = "info";

  const spanNombre = document.createElement("span");
  spanNombre.className = "nombre";
  spanNombre.textContent = nombre;

  const spanEfecto = document.createElement("span");
  spanEfecto.className = "efecto";
  spanEfecto.textContent = efecto;

  info.appendChild(spanNombre);
  info.appendChild(spanEfecto);

  const badge = document.createElement("span");
  badge.className = `categoria ${categoria}`;
  badge.textContent = nombreCategoria[categoria];

  const btnEliminar = document.createElement("button");
  btnEliminar.type = "button";
  btnEliminar.className = "btn-eliminar";
  btnEliminar.setAttribute("aria-label", "Eliminar hechizo");
  btnEliminar.textContent = "✕";

  filaPrincipal.appendChild(icono);
  filaPrincipal.appendChild(info);
  filaPrincipal.appendChild(badge);
  filaPrincipal.appendChild(btnEliminar);

  const parrafoDetalle = document.createElement("p");
  parrafoDetalle.className = "detalle";
  parrafoDetalle.textContent = detalle;

  li.appendChild(filaPrincipal);
  li.appendChild(parrafoDetalle);

  return li;
}


/* ------------------------------------------------------------
   1) getElementById
   ------------------------------------------------------------
   Devuelve UN SOLO elemento (o null si no existe), porque el id
   se supone unico dentro de la pagina. Se usa para ubicar cada
   pieza de la interfaz: el título, el buscador, la lista, el
   contador y los controles del formulario de alta.
------------------------------------------------------------ */
const titulo = document.getElementById("titulo");
const buscador = document.getElementById("buscador");
const listaHechizos = document.getElementById("lista-hechizos");
const inputNombre = document.getElementById("nuevo-nombre");
const inputEfecto = document.getElementById("nuevo-efecto");
const selectCategoria = document.getElementById("nueva-categoria");
const btnAgregar = document.getElementById("btn-agregar");

// Equivalente con querySelector (visto en clase):
// const titulo = document.querySelector("#titulo");

const coloresTitulo = ["#740001", "#a9790f", "#2452a1", "#2f7d44"];
let indiceColor = 0;

titulo.addEventListener("click", () => {
  indiceColor = (indiceColor + 1) % coloresTitulo.length;
  titulo.style.color = coloresTitulo[indiceColor];
});


/* ------------------------------------------------------------
   2) getElementsByClassName
   ------------------------------------------------------------
   Devuelve una HTMLCollection "viva": si se agrega o se elimina
   un elemento con esa clase, la colección se actualiza sola. Por
   eso aquí se vuelve a llamar cada vez que algo cambia, en vez de
   guardar el resultado una sola vez al principio.

   Se usa para dos cosas:
   a) Obtener todas las tarjetas de hechizo (para buscarlas y
      filtrarlas).
   b) Contar cuántos hechizos hay de cada categoría, llamándola
      una vez por cada nombre de categoría.
------------------------------------------------------------ */
function obtenerHechizos() {
  return Array.from(document.getElementsByClassName("hechizo"));
}

// Equivalente con querySelectorAll (visto en clase), pero esa
// devuelve una lista ESTATICA: no se actualizaría sola al agregar
// o eliminar hechizos.
// const hechizos = document.querySelectorAll(".hechizo");

function actualizarEstadisticasCategorias() {
  const encantamientos = document.getElementsByClassName("encantamientos").length;
  const defensa = document.getElementsByClassName("defensa").length;
  const utilidad = document.getElementsByClassName("utilidad").length;

  document.getElementById("stats-categorias").textContent =
    `Encantamientos: ${encantamientos} · Defensa: ${defensa} · Utilidad: ${utilidad}`;
}


/* ------------------------------------------------------------
   3) getElementsByTagName
   ------------------------------------------------------------
   Devuelve TODOS los elementos de una misma etiqueta HTML. Aquí
   se usa, dentro de la lista, para contar cuántos <li> hay en
   total y cuántos quedan visibles después de buscar o filtrar.
------------------------------------------------------------ */
function actualizarContador() {
  const items = listaHechizos.getElementsByTagName("li");
  const total = items.length;

  let visibles = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].style.display !== "none") {
      visibles++;
    }
  }

  document.getElementById("contador").textContent =
    `${visibles} de ${total} hechizos`;
}


/* ------------------------------------------------------------
   4) getElementsByName
   ------------------------------------------------------------
   Devuelve TODOS los elementos que comparten el mismo atributo
   "name". Aquí selecciona los 4 botones de radio del filtro de
   categoría.
------------------------------------------------------------ */
const filtrosCategoria = document.getElementsByName("categoria");

for (let i = 0; i < filtrosCategoria.length; i++) {
  filtrosCategoria[i].addEventListener("change", aplicarBusquedaYFiltro);
}

function obtenerCategoriaSeleccionada() {
  for (let i = 0; i < filtrosCategoria.length; i++) {
    if (filtrosCategoria[i].checked) {
      return filtrosCategoria[i].value;
    }
  }
  return "todos";
}


/* ------------------------------------------------------------
   Búsqueda + filtro combinados
------------------------------------------------------------ */
function aplicarBusquedaYFiltro() {
  const texto = buscador.value.trim().toLowerCase();
  const categoria = obtenerCategoriaSeleccionada();

  obtenerHechizos().forEach((hechizo) => {
    const nombre = hechizo.querySelector(".nombre").textContent.toLowerCase();
    const coincideTexto = texto === "" || nombre.includes(texto);
    const coincideCategoria =
      categoria === "todos" || hechizo.classList.contains(categoria);

    hechizo.style.display = coincideTexto && coincideCategoria ? "block" : "none";
  });

  actualizarContador();
}

buscador.addEventListener("input", aplicarBusquedaYFiltro);


/* ------------------------------------------------------------
   Interacción dinámica: expandir o eliminar un hechizo
   ------------------------------------------------------------
   Un solo listener en la lista (delegación de eventos) atiende
   los clics de TODAS las tarjetas, incluidas las que todavía no
   existen (las que el usuario agregue después).
------------------------------------------------------------ */
listaHechizos.addEventListener("click", (evento) => {
  const botonEliminar = evento.target.closest(".btn-eliminar");
  if (botonEliminar) {
    botonEliminar.closest(".hechizo").remove();
    actualizarContador();
    actualizarEstadisticasCategorias();
    return;
  }

  const tarjeta = evento.target.closest(".hechizo");
  if (!tarjeta) return;

  tarjeta.classList.toggle("expandido");
});


/* ------------------------------------------------------------
   Interacción dinámica: agregar un hechizo nuevo
------------------------------------------------------------ */
btnAgregar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const efecto = inputEfecto.value.trim() || "Efecto no especificado";

  if (nombre === "") {
    inputNombre.focus();
    return;
  }

  const categoria = selectCategoria.value;
  const tarjeta = crearTarjetaHechizo(
    nombre,
    categoria,
    efecto,
    "Hechizo agregado por el usuario."
  );
  listaHechizos.appendChild(tarjeta);

  inputNombre.value = "";
  inputEfecto.value = "";
  inputNombre.focus();

  actualizarContador();
  actualizarEstadisticasCategorias();
  aplicarBusquedaYFiltro();
});


/* ------------------------------------------------------------
   Inicialización: se crean las tarjetas de los hechizos
   iniciales y se calculan los contadores por primera vez.
------------------------------------------------------------ */
hechizosIniciales.forEach(({ nombre, categoria, efecto, detalle }) => {
  listaHechizos.appendChild(crearTarjetaHechizo(nombre, categoria, efecto, detalle));
});

actualizarContador();
actualizarEstadisticasCategorias();
