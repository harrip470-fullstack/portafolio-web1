/* =========================================================
   proyectos.js — Página de proyectos
   Etiquetas: [DOM 1] contenido · [DOM 2] estilos · [DOM 3] clases
              [DOM 4] atributos · [DOM 5] eventos · [DOM 6] crear/insertar/eliminar
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const botonesFiltro = document.querySelectorAll(".btn-filtro");
  const proyectos = document.querySelectorAll(".proyecto");
  const cantidad = document.getElementById("cantidadProyectos");

  /* ---------- [DOM 3] CLASES + [DOM 4] ATRIBUTOS: filtrar proyectos por categoría ---------- */
  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      const filtro = boton.dataset.filtro;                       // lee data-filtro

      botonesFiltro.forEach((b) => b.classList.remove("activo")); // quitar clase a todos
      boton.classList.add("activo");                             // agregar al pulsado

      let visibles = 0;
      proyectos.forEach((p) => {
        const mostrar = filtro === "todos" || p.getAttribute("data-categoria") === filtro;
        p.classList.toggle("d-none", !mostrar);                  // d-none es de Bootstrap
        if (mostrar) visibles++;
      });
      cantidad.textContent = visibles;                           // cambiar contenido
    });
  });

  /* ---------- [DOM 1] CONTENIDO + [DOM 6] CREAR/INSERTAR: llenar el modal con los datos del botón ---------- */
  const modal = new bootstrap.Modal(document.getElementById("modalProyecto"));
  const titulo = document.getElementById("modalTitulo");
  const cuerpo = document.getElementById("modalCuerpo");

  document.querySelectorAll(".btn-detalle").forEach((btn) => {
    btn.addEventListener("click", () => {
      titulo.textContent = btn.getAttribute("data-titulo");

      // Copiar la imagen de la tarjeta dentro del modal (crear elemento + atributos)
      const imgTarjeta = btn.closest(".card").querySelector("img");
      const img = document.createElement("img");
      img.setAttribute("src", imgTarjeta.getAttribute("src"));
      img.setAttribute("alt", imgTarjeta.getAttribute("alt"));
      img.className = "img-fluid rounded mb-3";

      const parrafo = document.createElement("p");
      parrafo.textContent = btn.getAttribute("data-detalle");

      cuerpo.replaceChildren(img, parrafo);                      // reemplaza el contenido anterior
      modal.show();
    });
  });
});
