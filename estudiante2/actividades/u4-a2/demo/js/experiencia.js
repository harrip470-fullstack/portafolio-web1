/* =========================================================
   experiencia.js — Página de experiencia laboral
   Etiquetas: [DOM 1] contenido · [DOM 2] estilos · [DOM 3] clases
              [DOM 4] atributos · [DOM 5] eventos · [DOM 6] crear/insertar/eliminar
   ========================================================= */

// Datos de docencia: se convierten en filas de la tabla con JavaScript
const docencia = [
  { u: "Universidad del Valle (Santa Cruz)", m: "Diseño de Estructuras de Acero — Diplomado en Ingeniería Estructural Aplicada", p: "Nov.–dic. 2025 y may. 2026" },
  { u: "Universidad del Valle (Santa Cruz)", m: "Análisis y Diseño de Elementos Estructurales de Acero", p: "Jul.–ago. 2023" },
  { u: "Universidad Mayor de San Andrés", m: "Estructuras Metálicas con Elementos Enrolados en Caliente — Diplomado BIM", p: "Jul.–sep. 2024" },
  { u: "Universidad Católica Boliviana (Santa Cruz)", m: "Estructuras de Acero I y Aplicaciones Informáticas (tres versiones)", p: "2015–2021" },
  { u: "Universidad San Francisco Xavier", m: "Estabilidad Estructural — Maestría en Ingeniería Estructural V.3 a V.6", p: "2012–2018" },
  { u: "Universidad Mayor de San Simón", m: "Laboratorio de Mecánica de Suelos e Ingeniería Geotécnica", p: "2002–2005" },
  { u: "Universidad Mayor de San Simón", m: "Auxiliar de docencia e investigación", p: "2000–2002" },
];

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- [DOM 1] CAMBIAR CONTENIDO: años de experiencia (función de main.js) ---------- */
  document.getElementById("aniosExperiencia").textContent = `Más de ${calcularAniosExperiencia()}`;

  /* ---------- [DOM 6] CREAR, INSERTAR Y ELIMINAR: tabla de docencia ---------- */
  const tbody = document.getElementById("tablaDocencia");
  const select = document.getElementById("filtroInstitucion");

  function dibujarTabla(filtro) {
    tbody.innerHTML = "";                                   // eliminar filas anteriores
    docencia
      .filter((d) => filtro === "todas" || d.u === filtro)
      .forEach((d) => {
        const fila = document.createElement("tr");          // crear elemento
        [d.u, d.m, d.p].forEach((texto) => {
          const celda = document.createElement("td");
          celda.textContent = texto;
          fila.appendChild(celda);                          // insertar celda en la fila
        });
        tbody.appendChild(fila);                            // insertar fila en la tabla
      });
  }

  // Crear las opciones del <select> sin repetir universidades
  [...new Set(docencia.map((d) => d.u))].forEach((u) => {
    const opcion = document.createElement("option");
    opcion.value = u;                                       // propiedad/atributo value
    opcion.textContent = u;
    select.appendChild(opcion);
  });

  dibujarTabla("todas");

  // [DOM 5] Evento change
  select.addEventListener("change", () => dibujarTabla(select.value));

  /* ---------- [DOM 3] CLASES: resaltar un cargo de la línea de tiempo ---------- */
  document.querySelectorAll(".hito").forEach((hito) => {
    hito.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;               // no interferir con "Ver detalles"
      document.querySelectorAll(".hito.resaltado").forEach((h) => {
        if (h !== hito) h.classList.remove("resaltado");    // quitar clase a los demás
      });
      hito.classList.toggle("resaltado");                   // agregar/quitar al actual
    });
  });

  /* ---------- [DOM 4] ATRIBUTOS + [DOM 5] eventos de Bootstrap: texto del botón "Ver detalles" ---------- */
  document.querySelectorAll("[data-bs-toggle='collapse']").forEach((btn) => {
    const destino = document.querySelector(btn.getAttribute("data-bs-target"));
    if (!destino || !btn.closest(".hito")) return;
    destino.addEventListener("shown.bs.collapse", () => { btn.textContent = "Ocultar detalles"; });
    destino.addEventListener("hidden.bs.collapse", () => { btn.textContent = "Ver detalles"; });
  });
});
