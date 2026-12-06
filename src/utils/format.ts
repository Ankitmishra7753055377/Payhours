const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function parseNonNegative(value: string): number {
  if (!value || typeof value !== 'string') return 0;
  const cleaned = value.replace(/,/g, '').trim();
  if (cleaned === '') return 0;
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num < 0) return 0;
  return num;
}

export function formatMoney(amount: number): string {
  const safe = Number.isFinite(amount) && amount > 0 ? amount : 0;
  return currencyFormatter.format(safe);
}

export function formatDecimal(value: number, decimals = 2): string {
  const safe = Number.isFinite(value) && value > 0 ? value : 0;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function formatMinutesAsHMM(totalMinutes: number): string {
  const safeMinutes = Number.isFinite(totalMinutes) && totalMinutes > 0 ? Math.round(totalMinutes) : 0;
  const hours = Math.floor(safeMinutes / 60);
  const minutes = safeMinutes % 60;
  return `${hours}:${String(minutes).padStart(2, '0')}`;
}

export function formatDecimalHoursAsHMM(decimalHours: number): string {
  const safeHours = Number.isFinite(decimalHours) && decimalHours > 0 ? decimalHours : 0;
  return formatMinutesAsHMM(Math.round(safeHours * 60));
}
