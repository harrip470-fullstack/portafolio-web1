/* =========================================================
   main.js — Código común a TODAS las páginas
   - Marca el enlace activo del menú (atributos + clases)
   - Modo oscuro (agregar / quitar clases)
   - Año del pie de página (cambiar contenido)
   - Botón "volver arriba" (evento scroll)
   - Animación de aparición al hacer scroll (clases + IntersectionObserver)

   Etiquetas usadas en los comentarios (para el informe):
   [DOM 1] Cambiar el contenido
   [DOM 2] Modificar los estilos CSS
   [DOM 3] Agregar o quitar clases
   [DOM 4] Consultar y modificar atributos
   [DOM 5] Escuchar eventos
   [DOM 6] Crear, insertar y eliminar elementos
   ========================================================= */

// Año de inicio de la carrera profesional (primer cargo, 2002).
// Se usa en Inicio y en Experiencia para que el dato sea siempre el mismo.
const ANIO_INICIO_CARRERA = 2002;
function calcularAniosExperiencia() {
  return new Date().getFullYear() - ANIO_INICIO_CARRERA;
}

// [DOM 5] Evento DOMContentLoaded: espera a que el HTML esté cargado antes de manipular el DOM
document.addEventListener("DOMContentLoaded", () => {
  marcarEnlaceActivo();
  iniciarTema();
  ponerAnioPie();
  iniciarBotonArriba();
  iniciarAparicion();
});

/* ---------- 1. Menú: [DOM 4] CONSULTAR ATRIBUTOS + [DOM 3] AGREGAR CLASES ---------- */
function marcarEnlaceActivo() {
  // Nombre del archivo actual, ej: "experiencia.html" (si está vacío es index.html)
  const paginaActual = location.pathname.split("/").pop() || "index.html";
  const enlaces = document.querySelectorAll(".navbar-perfil .nav-link");

  enlaces.forEach((enlace) => {
    const destino = enlace.getAttribute("href");       // consultar atributo
    if (destino === paginaActual) {
      enlace.classList.add("activo");                  // agregar clase
      enlace.setAttribute("aria-current", "page");     // modificar atributo (accesibilidad)
    }
  });
}

/* ---------- 2. Modo oscuro: [DOM 3] classList.toggle ---------- */
function iniciarTema() {
  const boton = document.getElementById("btnTema");
  if (!boton) return;

  // Recordar la preferencia entre páginas (try/catch por si el navegador bloquea el almacenamiento)
  try {
    if (localStorage.getItem("tema") === "oscuro") document.body.classList.add("tema-oscuro");
  } catch (e) { /* sin almacenamiento: se usa el tema claro */ }
  actualizarBotonTema(boton);

  // [DOM 5] Forma 3 de eventos: addEventListener
  boton.addEventListener("click", () => {
    const oscuro = document.body.classList.toggle("tema-oscuro"); // agrega o quita la clase
    try { localStorage.setItem("tema", oscuro ? "oscuro" : "claro"); } catch (e) {}
    actualizarBotonTema(boton);
  });
}

function actualizarBotonTema(boton) {
  const oscuro = document.body.classList.contains("tema-oscuro");
  // [DOM 1] Cambiar contenido con innerHTML (incluye un ícono)
  boton.innerHTML = oscuro
    ? '<i class="bi bi-sun-fill"></i> Claro'
    : '<i class="bi bi-moon-stars-fill"></i> Oscuro';
}

/* ---------- 3. Pie de página: [DOM 1] CAMBIAR CONTENIDO con textContent ---------- */
function ponerAnioPie() {
  const span = document.getElementById("anio");
  if (span) span.textContent = new Date().getFullYear();
}

/* ---------- 4. Botón volver arriba: [DOM 5] evento scroll + [DOM 3] clases ---------- */
function iniciarBotonArriba() {
  const btn = document.getElementById("btnArriba");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    // classList.toggle con segundo argumento: agrega si es true, quita si es false
    btn.classList.toggle("mostrar", window.scrollY > 300);
  });

  // [DOM 5] Forma 2 de eventos: propiedad on<evento>
  btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- 5. Aparición al hacer scroll: [DOM 3] agregar clases ----------
   A cada bloque se le agrega la clase .revelar (invisible y desplazado).
   Cuando entra en pantalla, IntersectionObserver le agrega .aparecido
   y la transición CSS lo muestra suavemente.                              */
function iniciarAparicion() {
  if (!("IntersectionObserver" in window)) return;    // navegadores antiguos: sin animación

  const bloques = document.querySelectorAll(
    "main .tarjeta, main .card, main .list-group, main .table-responsive, main .accordion, main .cita, main .banner-perfil"
  );

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        const bloque = entrada.target;
        bloque.classList.add("aparecido");             // agregar clase
        observador.unobserve(bloque);                  // solo se anima una vez
        // Quitar el retraso después de aparecer para que los efectos hover respondan al instante
        setTimeout(() => { bloque.style.transitionDelay = ""; }, 900);
      }
    });
  }, { threshold: 0.1 });

  bloques.forEach((bloque, i) => {
    if (bloque.closest(".modal")) return;              // no animar el contenido del modal
    if (bloque.parentElement.closest(".revelar")) return; // ya se anima con su contenedor
    bloque.classList.add("revelar");                   // agregar clase
    bloque.style.transitionDelay = `${(i % 3) * 80}ms`; // [DOM 2] pequeño desfase entre bloques
    observador.observe(bloque);
  });
}
