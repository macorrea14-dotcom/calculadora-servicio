const { calcularCompra, validarEntrada } = require('./calculadora');

describe('Tienda de ropa', () => {
  test('compra normal sin tarjeta de fidelidad: no aplica descuento', () => {
    // Arrange
    const subtotal = 80000;
    const esClienteFidelidad = false;

    // Act
    const resultado = calcularCompra(subtotal, esClienteFidelidad);

    // Assert
    expect(resultado).toEqual({
      subtotal: 80000,
      tasaAplicada: 0,
      descuento: 0,
      total: 80000,
    });
  });

  test('cliente fiel con compra mínima: aplica matemáticamente el 9 %', () => {
    // Arrange
    const subtotal = 100000;
    const esClienteFidelidad = true;

    // Act
    const resultado = calcularCompra(subtotal, esClienteFidelidad);

    // Assert
    expect(resultado.descuento).toBe(9000);
    expect(resultado.total).toBe(91000);
    expect(resultado.tasaAplicada).toBe(0.09);
  });

  test('cliente fiel con compra superior: calcula el 9 % del subtotal', () => {
    // Arrange
    const subtotal = 150000;
    const esClienteFidelidad = true;

    // Act
    const resultado = calcularCompra(subtotal, esClienteFidelidad);

    // Assert
    expect(resultado.descuento).toBe(13500);
    expect(resultado.total).toBe(136500);
  });

  test('subtotal cero: es válido y el total queda en cero', () => {
    // Arrange
    const subtotal = 0;
    const esClienteFidelidad = true;

    // Act
    const resultado = calcularCompra(subtotal, esClienteFidelidad);

    // Assert
    expect(resultado.total).toBe(0);
    expect(resultado.descuento).toBe(0);
  });

  test('subtotal negativo: la entrada no es válida', () => {
    // Arrange
    const subtotal = -1000;
    const esClienteFidelidad = false;

    // Act
    const resultado = validarEntrada(subtotal, esClienteFidelidad);

    // Assert
    expect(resultado.valido).toBe(false);
    expect(resultado.errores).toContain('El subtotal no puede ser negativo.');
  });

  test('subtotal de texto: la entrada no es válida', () => {
    // Arrange
    const subtotal = '100000';
    const esClienteFidelidad = true;

    // Act
    const resultado = validarEntrada(subtotal, esClienteFidelidad);

    // Assert
    expect(resultado.valido).toBe(false);
    expect(resultado.errores).toContain('El subtotal debe ser un número válido.');
  });
});