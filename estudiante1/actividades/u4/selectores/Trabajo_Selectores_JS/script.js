// Detecta el clic en el botón para ejecutar los 4 selectores solicitados
document.getElementById('btn-accion').addEventListener('click', function() {

    // 1. getElementById: Modifica el título principal mediante su ID
    const titulo = document.getElementById('titulo-principal');
    titulo.style.color = '#ff007f';
    titulo.innerText = 'CATALOGO GAMER ACTUALIZADO';

    // 2. getElementsByClassName: Modifica las tarjetas de productos por su clase
    const tarjetas = document.getElementsByClassName('producto-tarjeta');
    for (let i = 0; i < tarjetas.length; i++) {
        tarjetas[i].style.borderColor = '#00ffcc';
    }

    // 3. getElementsByTagName: Modifica los elementos de lista por su etiqueta <li>
    const items = document.getElementsByTagName('li');
    for (let i = 0; i < items.length; i++) {
        items[i].style.color = '#ffcc00';
    }

    // 4. getElementsByName: Lee los elementos del formulario mediante su atributo name
    const metodosPago = document.getElementsByName('pago');
    metodosPago.forEach(metodo => {
        if (metodo.checked) {
            console.log("Método de pago seleccionado: " + metodo.value);
        }
    });

});