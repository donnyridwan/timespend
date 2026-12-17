/** Format a USD amount the way the design does: $53.00 */
export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
