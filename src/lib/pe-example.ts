import { calculate } from './calculators';

const ratio = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 5 });

export function explainPe(price: number, eps: number) {
  const result = calculate('pe-ratio-calculator', price, Math.abs(eps));
  if (!result.ok) {
    const zeroEarnings = eps === 0 && Number.isFinite(price) && price > 0;
    return {
      label: zeroEarnings ? 'P/E undefined' : 'Check your inputs',
      detail: result.error,
    };
  }

  if (eps < 0) {
    return {
      label: 'P/E often shown as N/A',
      detail: `Dividing price by EPS gives −${ratio.format(result.value)}. The company lost money, so this number cannot tell you how much investors pay per dollar of profit.`,
    };
  }

  return {
    label: `P/E = ${ratio.format(result.value)}×`,
    detail:
      'This multiple shows the price paid per dollar of earnings for the period.',
  };
}
