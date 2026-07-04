// Central place to format prices. Change the symbol/locale here and it
// updates everywhere in the app.
export function formatPrice(amount) {
  const rounded = Math.round(Number(amount));
  return `Rs. ${rounded.toLocaleString('en-IN')}`;
}
