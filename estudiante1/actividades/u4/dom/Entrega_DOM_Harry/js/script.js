// PRACTICA DE DOM - PROGRAMACION WEB
// Este archivo se comparte entre las seis paginas HTML.
// Los elementos se buscan solo cuando existen en la pagina actual.

// 1. CAMBIAR CONTENIDO: getElementById() y textContent
const btnActualizarPerfil = document.getElementById("btnActualizarPerfil");
if (btnActualizarPerfil) {
  btnActualizarPerfil.addEventListener("click", function () {
    const descripcion = document.getElementById("descripcionIntro");
    descripcion.textContent = "¡Bienvenido! Diseño páginas web interactivas con HTML, CSS y JavaScript.";
  });
}

// 2. MODIFICAR ESTILOS CSS: propiedad style
const btnTema = document.getElementById("btnTema");
if (btnTema) {
  let fondoAlternativo = false;
  btnTema.addEventListener("click", function () {
    fondoAlternativo = !fondoAlternativo;
    document.body.style.backgroundColor = fondoAlternativo ? "#d9eef2" : "#f3f7f8";
    document.getElementById("mensajeTema").textContent =
      fondoAlternativo ? "Fondo azul claro activado." : "Fondo original activado.";
  });
}

// 3. AGREGAR O QUITAR CLASES: classList.toggle()
const btnResaltar = document.getElementById("btnResaltar");
if (btnResaltar) {
  btnResaltar.addEventListener("click", function () {
    const tarjeta = document.getElementById("tarjetaHTML");
    tarjeta.classList.toggle("resaltado");
  });
}

// 4. CONSULTAR Y MODIFICAR ATRIBUTOS: getAttribute() y setAttribute()
const btnFoto = document.getElementById("btnFoto");
if (btnFoto) {
  btnFoto.addEventListener("click", function () {
    const foto = document.getElementById("fotoProfesional");
    const rutaActual = foto.getAttribute("src");
    const mostrarAlternativa = rutaActual.includes("profesional.png");
    foto.setAttribute("src", mostrarAlternativa
      ? "imagenes/ilustracion-profesional.svg" : "imagenes/profesional.png");
    foto.setAttribute("alt", mostrarAlternativa
      ? "Ilustracion alternativa del profesional" : "Retrato de muestra del profesional");
  });
}

// 5. ESCUCHAR EVENTOS DE TRES FORMAS DIFERENTES
// FORMA A: atributo onclick en el HTML (ver boton en perfil.html).
function mostrarBienvenida() {
  const mensaje = document.getElementById("mensajeBienvenida");
  if (mensaje) mensaje.textContent = "¡Bienvenido a mi perfil profesional!";
}

// FORMA B: asignar la propiedad onmouseover en JavaScript.
const tarjetaEventos = document.getElementById("tarjetaEventos");
if (tarjetaEventos) {
  tarjetaEventos.onmouseover = function () {
    tarjetaEventos.classList.add("al-pasar-mouse");
  };
  tarjetaEventos.onmouseout = function () {
    tarjetaEventos.classList.remove("al-pasar-mouse");
  };
}

// FORMA C: metodo addEventListener() para el evento input.
const campoNombre = document.getElementById("campoNombre");
if (campoNombre) {
  campoNombre.addEventListener("input", function () {
    const nombre = campoNombre.value.trim();
    document.getElementById("saludoPersonalizado").textContent =
      nombre ? `¡Hola, ${nombre}! Gracias por visitar mi perfil.` : "Tu saludo aparecera aqui.";
  });
}

// 6. CREAR, INSERTAR Y ELIMINAR: createElement(), appendChild(), remove()
const btnAgregar = document.getElementById("btnAgregar");
const btnEliminar = document.getElementById("btnEliminar");
const proyectosAgregados = [];
if (btnAgregar && btnEliminar) {
  btnAgregar.addEventListener("click", function () {
    const campo = document.getElementById("nombreProyecto");
    const nombre = campo.value.trim();
    if (!nombre) {
      document.getElementById("estadoProyectos").textContent = "Escribe un nombre primero.";
      return;
    }
    const nuevoProyecto = document.createElement("li");
    nuevoProyecto.className = "list-group-item";
    nuevoProyecto.textContent = nombre;
    document.getElementById("listaProyectos").appendChild(nuevoProyecto);
    proyectosAgregados.push(nuevoProyecto);
    campo.value = "";
    document.getElementById("estadoProyectos").textContent = "Proyecto agregado correctamente.";
  });
  btnEliminar.addEventListener("click", function () {
    const ultimoProyecto = proyectosAgregados.pop();
    if (ultimoProyecto) {
      ultimoProyecto.remove();
      document.getElementById("estadoProyectos").textContent = "Ultimo proyecto eliminado.";
    } else {
      document.getElementById("estadoProyectos").textContent = "No hay proyectos nuevos para eliminar.";
    }
  });
}
