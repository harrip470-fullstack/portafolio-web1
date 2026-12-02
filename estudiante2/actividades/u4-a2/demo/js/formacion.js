/* =========================================================
   formacion.js — Página de formación académica
   Etiquetas: [DOM 1] contenido · [DOM 2] estilos · [DOM 3] clases
              [DOM 4] atributos · [DOM 5] eventos · [DOM 6] crear/insertar/eliminar
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const tabla = document.getElementById("tablaFormacion");
  const tbody = tabla.querySelector("tbody");
  const buscador = document.getElementById("buscarFormacion");
  const sinResultados = document.getElementById("sinResultados");

  /* ---------- [DOM 5] EVENTO input + [DOM 3] CLASES: buscador de la tabla ---------- */
  buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();
    let visibles = 0;

    tbody.querySelectorAll("tr").forEach((fila) => {
      const coincide = fila.textContent.toLowerCase().includes(texto);
      fila.classList.toggle("fila-oculta", !coincide);      // quitar/agregar clase
      if (coincide) visibles++;
    });

    // [DOM 4] ATRIBUTOS: mostrar u ocultar el mensaje con el atributo hidden
    if (visibles === 0) sinResultados.removeAttribute("hidden");
    else sinResultados.setAttribute("hidden", "");
  });

  /* ---------- [DOM 4] ATRIBUTOS + [DOM 6] mover nodos: ordenar la tabla según data-orden ---------- */
  let ascendente = true;
  tabla.querySelectorAll("th[data-orden]").forEach((th) => {
    th.addEventListener("click", () => {
      const criterio = th.getAttribute("data-orden");        // "grado", "pais" o "anio"
      const filas = [...tbody.querySelectorAll("tr")];

      filas.sort((a, b) => {
        let va, vb;
        if (criterio === "anio") {
          va = Number(a.dataset.anio); vb = Number(b.dataset.anio);
        } else {
          const col = criterio === "grado" ? 0 : 2;
          va = a.cells[col].textContent; vb = b.cells[col].textContent;
        }
        if (va < vb) return ascendente ? -1 : 1;
        if (va > vb) return ascendente ? 1 : -1;
        return 0;
      });

      // Al volver a insertar un nodo existente, appendChild lo MUEVE al final
      filas.forEach((f) => tbody.appendChild(f));
      th.setAttribute("aria-sort", ascendente ? "ascending" : "descending");
      ascendente = !ascendente;
    });
  });

  /* ---------- [DOM 2] ESTILOS + [DOM 5] evento dblclick: resaltar software con doble clic ---------- */
  document.querySelectorAll("#listaSoftware .badge").forEach((b) => {
    b.addEventListener("dblclick", () => {
      b.style.transform = b.style.transform ? "" : "scale(1.25)";
      b.style.transition = "transform .2s";
    });
  });
});
