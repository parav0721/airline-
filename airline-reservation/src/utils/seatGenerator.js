const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Generate a random seat number like A12, B7
 * @returns {string}
 */
export function generateSeat() {
  const row = ROWS[Math.floor(Math.random() * ROWS.length)];
  const num = Math.floor(Math.random() * 30) + 1;
  return `${row}${num}`;
}
