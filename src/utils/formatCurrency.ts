export function formatCurrency(value: number, currency = 'USD'): string {
  if (value == null || isNaN(value)) return ""
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value)
}
