const TASA_EQUIPO = 0.09;
const SUBTOTAL_MINIMO_DESCUENTO = 100000;

function validarEntrada(subtotal, esClienteFidelidad) {
  const errores = [];

  if (typeof subtotal !== 'number' || !Number.isFinite(subtotal)) {
    errores.push('El subtotal debe ser un número válido.');
  } else if (subtotal < 0) {
    errores.push('El subtotal no puede ser negativo.');
  }

  if (typeof esClienteFidelidad !== 'boolean') {
    errores.push('La fidelidad debe indicarse con true o false.');
  }

  return {
    valido: errores.length === 0,
    errores,
  };
}

function calcularCompra(subtotal, esClienteFidelidad) {
  const validacion = validarEntrada(subtotal, esClienteFidelidad);

  if (!validacion.valido) {
    throw new Error(validacion.errores.join(' '));
  }

  const aplicaDescuento =
    esClienteFidelidad && subtotal >= SUBTOTAL_MINIMO_DESCUENTO;

  const tasaAplicada = aplicaDescuento ? TASA_EQUIPO : 0;
  const descuento = Math.round(subtotal * tasaAplicada * 100) / 100;
  const total = Math.round((subtotal - descuento) * 100) / 100;

  return {
    subtotal,
    tasaAplicada,
    descuento,
    total,
  };
}

module.exports = { calcularCompra, validarEntrada };