
const botones = document.querySelectorAll("[data-unidad]");
const unidades = document.querySelectorAll("[data-seccion]");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const seleccion = boton.dataset.unidad;

        unidades.forEach(unidad => {
            const mostrar = seleccion === "todas" ||
                            seleccion === unidad.dataset.seccion;

            unidad.style.display = mostrar ? "" : "none";
        });

        botones.forEach(b => b.classList.remove("active"));
        boton.classList.add("active");
    });
});
