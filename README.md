# Calculadora de descuentos — Tienda de ropa

## Integrantes

Ordenados alfabéticamente por apellido:

1. Mateo Correa Pino — número de lista 4
2. Juan Sebastian Herrera Osorio — número de lista 10
3. Juan David Orozco Patiño — número de lista 16
4. Emmanuel Palacios Duque — número de lista 17

**N = 4**

**Tasa del equipo:** (N % 5) + 5 = (4 % 5) + 5 = **9 %**

## Negocio y reglas de cálculo

El módulo calcula el total de una compra en una tienda de ropa.

- El subtotal debe ser un número finito mayor o igual a cero.
- La entrada de fidelidad debe ser `true` o `false`.
- Los clientes con tarjeta de fidelidad reciben un descuento del 9 % si su subtotal es de $100.000 COP o más.
- Las demás compras no reciben descuento.
- El cálculo devuelve el subtotal, la tasa aplicada, el descuento y el total.

## Pruebas unitarias

| Caso | Entradas | Salida esperada |
|---|---|---|
| Compra normal sin fidelidad | subtotal: 80.000; fidelidad: `false` | tasa: 0; descuento: 0; total: 80.000 |
| Cliente fiel en el mínimo | subtotal: 100.000; fidelidad: `true` | tasa: 0,09; descuento: 9.000; total: 91.000 |
| Cliente fiel sobre el mínimo | subtotal: 150.000; fidelidad: `true` | tasa: 0,09; descuento: 13.500; total: 136.500 |
| Subtotal en cero | subtotal: 0; fidelidad: `true` | válido; descuento: 0; total: 0 |
| Subtotal negativo | subtotal: -1.000; fidelidad: `false` | inválido; error: subtotal negativo |
| Subtotal de tipo texto | subtotal: `"100000"`; fidelidad: `true` | inválido; se requiere un número |

## Ejecutar las pruebas

```powershell
npm test