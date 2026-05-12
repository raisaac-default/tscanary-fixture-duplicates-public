export function formatCurrency(amount: number, currency: string = 'USD'): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  const whole = Math.floor(abs);
  const cents = Math.round((abs - whole) * 100);
  const padded = cents.toString().padStart(2, '0');
  return `${sign}${currency} ${whole}.${padded}`;
}

export function parsePrice(input: string): number {
  const cleaned = input.replace(/[^\d.-]/g, '');
  const value = Number.parseFloat(cleaned);
  if (Number.isNaN(value)) {
    throw new Error(`parsePrice: cannot parse "${input}"`);
  }
  return value;
}
