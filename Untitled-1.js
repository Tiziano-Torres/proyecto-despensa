
    let mensaje = "Hola, buenos dias me gustaría hacer el siguiente pedido:\n\n";

    carrito.forEach(item => {
        mensaje += `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}\n`;
    });

    let total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    mensaje += `\nTotal: $${total}\n\nGracias por la atención.`;

    // Codificar el mensaje para usarlo en una URL
    mensaje = encodeURIComponent(mensaje);

    // Reemplazar [NúmeroDeTeléfono] con el número de teléfono de WhatsApp al que quieres redirigir
    const numeroTelefono = '5493516531341'; // Asegúrate de poner el número de WhatsApp correcto (con código de país).
    const urlWhatsApp = `https://wa.me/${numeroTelefono}?text=${mensaje}`;

    // Redirigir al usuario a WhatsApp
    window.open(urlWhatsApp, '_blank');
    
    // Limpiar el carrito después de la compra
    carrito = [];
    actualizarCarrito();
}
