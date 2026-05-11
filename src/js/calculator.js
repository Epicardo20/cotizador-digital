// calculator.js — Lógica pura de cálculo (sin DOM)

/**
 * Calcula el precio total dado el estado actual.
 * @param {{ typePrice: number, extraPrices: number[], multiplier: number }} state
 * @returns {{ subtotal: number, adjustment: number, total: number }}
 */
export function calculate({ typePrice, extraPrices, multiplier }) {
  const subtotal   = typePrice + extraPrices.reduce((a, b) => a + b, 0);
  const total      = Math.round(subtotal * multiplier / 100) * 100;
  const adjustment = total - subtotal;
  return { subtotal, adjustment, total };
}

/**
 * Formatea un número como moneda MXN sin decimales.
 */
export function formatMXN(amount) {
  return '$' + Math.abs(amount).toLocaleString('es-MX');
}
