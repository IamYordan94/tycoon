// Utility helpers

export function formatCurrency(amount: number): string {
  return `€${amount.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}`;
}

export function formatNumber(n: number): string {
  return n.toLocaleString('nl-NL');
}
