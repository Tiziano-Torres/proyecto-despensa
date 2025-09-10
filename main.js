let carrito = [];

function agregarAlCarrito(nombre, precio) {
    const producto = carrito.find(item => item.nombre === nombre);
    if (producto) {
        producto.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    actualizarCarrito();
}

function quitarDelCarrito(nombre) {
    carrito = carrito.filter(item => item.nombre !== nombre);
    actualizarCarrito();
}

// 🔹 Quitar solo una unidad
function quitarUno(nombre) {
    const producto = carrito.find(item => item.nombre === nombre);
    if (producto) {
        producto.cantidad--;
        if (producto.cantidad <= 0) {
            carrito = carrito.filter(item => item.nombre !== nombre);
        }
    }
    actualizarCarrito();
}

// 🔹 Vaciar todo el carrito
function borrarCarrito() {
    carrito = [];
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const total = document.getElementById("total");
    const btnBorrar = document.getElementById("btn-borrar-carrito");

    lista.innerHTML = "";
    let suma = 0;

    carrito.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;

        // Botón quitar 1
        const btnQuitarUno = document.createElement("button");
        btnQuitarUno.textContent = "Quitar 1";
        btnQuitarUno.onclick = () => quitarUno(item.nombre);

        // Botón quitar todo
        const btnQuitarTodo = document.createElement("button");
        btnQuitarTodo.textContent = "Quitar todo";
        btnQuitarTodo.onclick = () => quitarDelCarrito(item.nombre);

        li.appendChild(btnQuitarUno);
        li.appendChild(btnQuitarTodo);
        lista.appendChild(li);

        suma += item.precio * item.cantidad;
    });

    total.textContent = `Total: $${suma}`;

    // Mostrar u ocultar botón vaciar carrito
    btnBorrar.style.display = carrito.length > 0 ? "block" : "none";
}

function confirmarCompra() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
    } else {
        // 🔹 Generar mensaje para WhatsApp
        let mensaje = "Hola, buenos dias me gustaría hacer el siguiente pedido:\n\n";

        carrito.forEach(item => {
            mensaje += `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}\n`;
        });

        let total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        mensaje += `\nTotal: $${total}\n\nGracias por la atención.`;

        // Codificar el mensaje para usarlo en una URL
        mensaje = encodeURIComponent(mensaje);

        // Número de WhatsApp (con código de país)
        const numeroTelefono = '5493516531341';
        const urlWhatsApp = `https://wa.me/${numeroTelefono}?text=${mensaje}`;

        // Redirigir al usuario a WhatsApp
        window.open(urlWhatsApp, '_blank');

        // Vaciar el carrito después de la compra
        carrito = [];
        actualizarCarrito();
    }
}
