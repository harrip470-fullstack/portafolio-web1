/* =========================================================
   referencias.js — Página de referencias laborales
   [DOM 6] CREAR, INSERTAR y ELIMINAR elementos del DOM
   Etiquetas: [DOM 1] contenido · [DOM 2] estilos · [DOM 3] clases
              [DOM 4] atributos · [DOM 5] eventos · [DOM 6] crear/insertar/eliminar
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formReferencia");
  const lista = document.getElementById("listaReferencias");
  const total = document.getElementById("totalReferencias");
  const vacio = document.getElementById("mensajeVacio");

  // Actualiza el contador y el mensaje de "lista vacía"
  function actualizarTotal() {
    const n = lista.children.length;
    total.textContent = n;                                   // cambiar contenido
    vacio.hidden = n > 0;                                    // propiedad hidden
  }

  // Crea un párrafo con ícono: <p class="mb-1"><i class="bi ..."></i> texto</p>
  function crearLinea(icono, texto) {
    const p = document.createElement("p");
    p.className = "mb-1";
    const i = document.createElement("i");
    i.className = `bi ${icono} me-1`;
    p.append(i, texto);                                      // texto se inserta como nodo de texto (seguro)
    return p;
  }

  /* ---------- [DOM 6] CREAR + INSERTAR ([DOM 5] evento submit) ---------- */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("refNombre").value.trim();
    const cargo = document.getElementById("refCargo").value.trim();
    const empresa = document.getElementById("refEmpresa").value.trim();
    const contacto = document.getElementById("refContacto").value.trim();
    const alInicio = document.getElementById("refAlInicio").checked;

    // 1) Crear los elementos
    const articulo = document.createElement("article");
    articulo.classList.add("card", "referencia", "nueva", "mb-3");

    const cuerpo = document.createElement("div");
    cuerpo.className = "card-body";

    const h3 = document.createElement("h3");
    h3.className = "h5 card-title";
    h3.textContent = nombre;

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.className = "btn btn-sm btn-outline-danger btn-eliminar mt-2";
    btnEliminar.innerHTML = '<i class="bi bi-trash"></i> Eliminar';

    // 2) Armar la estructura (insertar hijos)
    cuerpo.append(h3, crearLinea("bi-person-workspace", cargo), crearLinea("bi-building", empresa));
    if (contacto) cuerpo.appendChild(crearLinea("bi-telephone", contacto));
    cuerpo.appendChild(btnEliminar);
    articulo.appendChild(cuerpo);

    // 3) Insertar en la página: al inicio (prepend) o al final (appendChild)
    if (alInicio) lista.prepend(articulo);
    else lista.appendChild(articulo);

    form.reset();
    actualizarTotal();
  });

  /* ---------- [DOM 6] ELIMINAR ([DOM 5] delegación de eventos) ----------
     Un solo listener en el contenedor sirve para todos los botones,
     incluso para los que se crean después.                         */
  lista.addEventListener("click", (e) => {
    const boton = e.target.closest(".btn-eliminar");
    if (!boton) return;
    const tarjeta = boton.closest(".referencia");
    tarjeta.remove();                                        // elimina el elemento del DOM
    actualizarTotal();
  });

  actualizarTotal();
});
