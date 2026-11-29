/**
 * Calcula el precio final aplicando un porcentaje de impuestos.
 *
 * @param {number} precio - Precio original del producto.
 * @param {number} impuesto - Porcentaje de impuestos (por ejemplo, 21).
 * @returns {number} Precio final con impuestos.
 */

function calcularPrecioConImpuestos(precio, impuesto) {
    if (precio < 0 || impuesto < 0) {
        throw new Error("El precio y el impuesto no pueden ser negativos");
    }

    return Number((precio * (1 + impuesto / 100)).toFixed(2));
}

/**
 * Calcula el descuento aplicado a un producto.
 *
 * @param {number} precio - Precio original.
 * @param {number} descuento - Porcentaje de descuento.
 * @returns {number} Precio después del descuento.
 */
function aplicarDescuento(precio, descuento) {
    return precio * (1 - descuento / 100);
}

/**
 * Calcula el precio final aplicando primero un descuento
 * y después los impuestos.
 *
 * @param {number} precio - Precio original.
 * @param {number} descuento - Porcentaje de descuento.
 * @param {number} impuesto - Porcentaje de impuestos.
 * @returns {number} Precio final.
 */
function calcularPrecioFinal(precio, descuento, impuesto) {
    const precioDescontado = aplicarDescuento(precio, descuento);
    return calcularPrecioConImpuestos(precioDescontado, impuesto);
}

module.exports = {
    calcularPrecioConImpuestos,
    aplicarDescuento,
    calcularPrecioFinal
};
