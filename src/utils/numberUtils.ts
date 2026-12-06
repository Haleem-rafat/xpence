export function formatCurrency(number: number, currency: string) {
  if (currency)
    return new Intl.NumberFormat('he', {
      style: 'currency',
      currency: currency,
    }).format(number);
  return new Intl.NumberFormat('he').format(number);
}

export function formatNumber(number: number) {
  return new Intl.NumberFormat('he', {}).format(number);
}
