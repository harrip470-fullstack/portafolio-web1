/* =========================================================
   perfil.js — Página de perfil profesional
   Etiquetas: [DOM 1] contenido · [DOM 2] estilos · [DOM 3] clases
              [DOM 4] atributos · [DOM 5] eventos · [DOM 6] crear/insertar/eliminar
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- [DOM 3] CLASES + [DOM 1] CONTENIDO: botón "Leer más / Leer menos" ---------- */
  const btnLeerMas = document.getElementById("btnLeerMas");
  const textoExtra = document.getElementById("textoExtra");

  btnLeerMas.addEventListener("click", () => {
    const visible = textoExtra.classList.toggle("visible");
    btnLeerMas.innerHTML = visible
      ? 'Leer menos <i class="bi bi-chevron-up"></i>'
      : 'Leer más <i class="bi bi-chevron-down"></i>';
  });

  /* ---------- [DOM 2] MODIFICAR ESTILOS + [DOM 4] atributos: animar las barras de habilidad ---------- */
  const barras = document.querySelectorAll(".barra-habilidad .progress-bar");
  // Pequeña pausa para que se vea la transición CSS de 0% al valor final
  setTimeout(() => {
    barras.forEach((barra) => {
      const valor = barra.dataset.valor;                 // atributo data-valor
      barra.style.width = valor + "%";                   // estilo en línea
      barra.parentElement.setAttribute("aria-valuenow", valor);
    });
  }, 300);

  /* ---------- [DOM 5] EVENTOS mouseover / mouseout: descripción de normas ---------- */
  const caja = document.getElementById("descripcionNorma");
  const textoInicial = caja.textContent;

  document.querySelectorAll("#normas .badge").forEach((norma) => {
    norma.addEventListener("mouseover", () => {
      caja.textContent = `${norma.textContent}: ${norma.dataset.descripcion}`;
      norma.style.backgroundColor = "#e07a1f";           // estilo directo
      norma.style.cursor = "help";
    });
    norma.addEventListener("mouseout", () => {
      caja.textContent = textoInicial;
      norma.style.backgroundColor = "";                  // quitar el estilo en línea
    });
  });
});
