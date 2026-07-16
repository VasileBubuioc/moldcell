export function formatPrice(value: number): string {
  return new Intl.NumberFormat('ro-MD', {
    style: 'currency',
    currency: 'MDL',
    maximumFractionDigits: 0,
  }).format(value)
}

export function discountPercent(
  price: number,
  oldPrice: number | null,
): number | null {
  if (oldPrice === null || oldPrice <= price) return null
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export function humanizeSpecKey(key: string): string {
  const overrides: Record<string, string> = {
    anc: 'ANC',
    os: 'OS',
  }
  if (overrides[key]) return overrides[key]
  return key.charAt(0).toUpperCase() + key.slice(1)
}
