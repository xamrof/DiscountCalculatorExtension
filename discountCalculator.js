"use strict";
document.addEventListener('DOMContentLoaded', function () {
    const precioInput = document.getElementById('precio');
    const descuentoInput = document.getElementById('descuento');
    const montoDescontado = document.getElementById('montoDescontado');
    const precioFinal = document.getElementById('precioFinal');

    function calcularDescuento() {
        const precio = parseFloat(precioInput.value) || 0;
        const porcentaje = parseFloat(descuentoInput.value) || 0;
        const descuento = precio * (porcentaje / 100);
        const final = precio - descuento;
        montoDescontado.textContent = `$${descuento.toFixed(2)}`;
        precioFinal.textContent = `$${final.toFixed(2)}`;
    }

    precioInput.addEventListener('input', calcularDescuento);
    descuentoInput.addEventListener('input', calcularDescuento);
});