/* =========================================================
   inicio.js — Página de datos personales y contacto

   Etiquetas usadas en los comentarios (para el informe):
   [DOM 1] Cambiar el contenido
   [DOM 2] Modificar los estilos CSS
   [DOM 3] Agregar o quitar clases
   [DOM 4] Consultar y modificar atributos
   [DOM 5] Escuchar eventos
   [DOM 6] Crear, insertar y eliminar elementos
   ========================================================= */

/* ---------- [DOM 5] Forma 1 de eventos: función llamada desde el atributo onclick del HTML ---------- */
function alternarFoto() {
  const foto = document.getElementById("fotoPerfil");
  const boton = document.getElementById("btnFoto");

  const ampliada = foto.classList.toggle("ampliada");          // [DOM 3] agregar/quitar clase
  boton.innerHTML = ampliada                                    // [DOM 1] cambiar contenido
    ? '<i class="bi bi-zoom-out"></i> Reducir foto'
    : '<i class="bi bi-zoom-in"></i> Ampliar foto';
  foto.setAttribute("title", ampliada ? "Foto ampliada" : "Carlos Andrés Pérez Eulate"); // [DOM 4] modificar atributo
}

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- [DOM 1] CAMBIAR CONTENIDO: saludo según la hora ---------- */
  const saludo = document.getElementById("saludo");
  const hora = new Date().getHours();
  let texto = "¡Buenas noches!";
  if (hora >= 5 && hora < 12) texto = "¡Buenos días!";
  else if (hora >= 12 && hora < 19) texto = "¡Buenas tardes!";
  saludo.textContent = `${texto} Bienvenido a mi perfil profesional.`;

  /* ---------- [DOM 1] CAMBIAR CONTENIDO: años de experiencia (función de main.js) ---------- */
  document.getElementById("aniosBadge").textContent = calcularAniosExperiencia();

  /* ---------- [DOM 4] ATRIBUTOS: armar el enlace de WhatsApp ---------- */
  const enlaceWa = document.getElementById("enlaceWhatsapp");
  const numero = enlaceWa.dataset.numero;                       // lee data-numero
  const textoWa = encodeURIComponent("Hola Ing. Pérez, vi su perfil profesional.");
  enlaceWa.setAttribute("href", `https://wa.me/${numero}?text=${textoWa}`);

  /* ---------- [DOM 2] MODIFICAR ESTILOS: tamaño de letra de la lista de contacto ---------- */
  const lista = document.getElementById("listaContacto");
  let tamLetra = 16; // px
  // [DOM 5] Forma 2 de eventos: propiedad onclick
  document.getElementById("btnMasLetra").onclick = () => {
    if (tamLetra < 22) tamLetra += 2;
    lista.style.fontSize = tamLetra + "px";                     // estilo en línea
  };
  document.getElementById("btnMenosLetra").onclick = () => {
    if (tamLetra > 12) tamLetra -= 2;
    lista.style.fontSize = tamLetra + "px";
  };

  /* ---------- [DOM 4] + [DOM 3] ATRIBUTOS + CLASES: botones "copiar" ---------- */
  document.querySelectorAll(".btn-copiar").forEach((btn) => {
    // [DOM 5] Forma 3 de eventos: addEventListener
    btn.addEventListener("click", async () => {
      const valor = btn.getAttribute("data-copiar");            // consultar atributo
      try { await navigator.clipboard.writeText(valor); } catch (e) { /* sin permiso de portapapeles */ }
      const fila = btn.closest("li");
      fila.classList.add("copiado");                            // agregar clase
      btn.innerHTML = '<i class="bi bi-check2"></i>';
      setTimeout(() => {
        fila.classList.remove("copiado");                       // quitar clase
        btn.innerHTML = '<i class="bi bi-clipboard"></i>';
      }, 1500);
    });
  });

  /* ---------- [DOM 5] EVENTOS: input (contador) y submit (formulario) ---------- */
  const form = document.getElementById("formContacto");
  const mensaje = document.getElementById("mensaje");
  const contador = document.getElementById("contador");

  mensaje.addEventListener("input", () => {
    contador.textContent = mensaje.value.length;
    // [DOM 2] estilo: el contador se pone rojo cerca del límite
    contador.style.color = mensaje.value.length > 180 ? "red" : "";
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();                                    // evita recargar la página
    const respuesta = document.getElementById("respuestaForm");

    if (!form.checkValidity()) {
      form.classList.add("was-validated");                      // [DOM 3] clase de Bootstrap que muestra errores
      return;
    }
    const nombre = document.getElementById("nombre").value.trim();

    // [DOM 6] CREAR elemento para mostrar la confirmación
    respuesta.innerHTML = "";                                   // eliminar el mensaje anterior
    const alerta = document.createElement("div");
    alerta.className = "alert alert-success";
    alerta.textContent = `Gracias, ${nombre}. Su mensaje fue registrado (demostración).`;
    respuesta.appendChild(alerta);                              // insertar

    form.reset();
    form.classList.remove("was-validated");
    contador.textContent = "0";
  });
});
