// Pure calculation functions for the CA tools — no React, no DOM, so they're
// directly unit-checkable with plain Node (see scripts/verify-calculators.ts).
// Figures follow FY 2025-26 (AY 2026-27) Indian income tax rules. These are
// estimates for planning purposes, not a substitute for a CA's computation.

export interface Slab {
  upTo: number | null; // null = no upper bound
  rate: number; // percent
}

/** Progressive slab tax on a single positive income amount. */
export function progressiveTax(income: number, slabs: Slab[]): number {
  let tax = 0;
  let lower = 0;
  for (const slab of slabs) {
    const upper = slab.upTo ?? Infinity;
    if (income <= lower) break;
    const taxableInSlab = Math.min(income, upper) - lower;
    tax += taxableInSlab * (slab.rate / 100);
    lower = upper;
  }
  return tax;
}

function surcharge(taxableIncome: number, tax: number, capAt25 = true): number {
  let rate = 0;
  if (taxableIncome > 5_00_00_000 && !capAt25) rate = 37;
  else if (taxableIncome > 2_00_00_000) rate = 25;
  else if (taxableIncome > 1_00_00_000) rate = 15;
  else if (taxableIncome > 50_00_000) rate = 10;
  return tax * (rate / 100);
}

export interface IncomeTaxResult {
  taxableIncome: number;
  taxBeforeRebate: number;
  rebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  takeHome: number;
  effectiveRate: number;
}

const NEW_REGIME_SLABS: Slab[] = [
  { upTo: 4_00_000, rate: 0 },
  { upTo: 8_00_000, rate: 5 },
  { upTo: 12_00_000, rate: 10 },
  { upTo: 16_00_000, rate: 15 },
  { upTo: 20_00_000, rate: 20 },
  { upTo: 24_00_000, rate: 25 },
  { upTo: null, rate: 30 },
];

const OLD_REGIME_SLABS: Slab[] = [
  { upTo: 2_50_000, rate: 0 },
  { upTo: 5_00_000, rate: 5 },
  { upTo: 10_00_000, rate: 20 },
  { upTo: null, rate: 30 },
];

/** New regime — default since FY23-24, revised slabs from Budget 2025. */
export function incomeTaxNewRegime(grossIncome: number, isSalaried = true): IncomeTaxResult {
  const standardDeduction = isSalaried ? 75_000 : 0;
  const taxableIncome = Math.max(0, grossIncome - standardDeduction);
  const taxBeforeRebate = progressiveTax(taxableIncome, NEW_REGIME_SLABS);
  const rebate = taxableIncome <= 12_00_000 ? taxBeforeRebate : 0;
  const taxAfterRebate = taxBeforeRebate - rebate;
  const sur = surcharge(taxableIncome, taxAfterRebate, true);
  const cess = (taxAfterRebate + sur) * 0.04;
  const totalTax = Math.round(taxAfterRebate + sur + cess);
  return {
    taxableIncome,
    taxBeforeRebate: Math.round(taxBeforeRebate),
    rebate: Math.round(rebate),
    surcharge: Math.round(sur),
    cess: Math.round(cess),
    totalTax,
    takeHome: grossIncome - totalTax,
    effectiveRate: grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0,
  };
}

/** Old regime — optional, requires opting in every year for salaried individuals. */
export function incomeTaxOldRegime(grossIncome: number, deductions: number, isSalaried = true): IncomeTaxResult {
  const standardDeduction = isSalaried ? 50_000 : 0;
  const taxableIncome = Math.max(0, grossIncome - standardDeduction - Math.max(0, deductions));
  const taxBeforeRebate = progressiveTax(taxableIncome, OLD_REGIME_SLABS);
  const rebate = taxableIncome <= 5_00_000 ? taxBeforeRebate : 0;
  const taxAfterRebate = taxBeforeRebate - rebate;
  const sur = surcharge(taxableIncome, taxAfterRebate, false);
  const cess = (taxAfterRebate + sur) * 0.04;
  const totalTax = Math.round(taxAfterRebate + sur + cess);
  return {
    taxableIncome,
    taxBeforeRebate: Math.round(taxBeforeRebate),
    rebate: Math.round(rebate),
    surcharge: Math.round(sur),
    cess: Math.round(cess),
    totalTax,
    takeHome: grossIncome - totalTax,
    effectiveRate: grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0,
  };
}

export interface GstResult {
  baseAmount: number;
  gstAmount: number;
  totalAmount: number;
}

export function gstCalculate(amount: number, rate: number, mode: 'exclusive' | 'inclusive'): GstResult {
  if (mode === 'exclusive') {
    const gstAmount = amount * (rate / 100);
    return { baseAmount: amount, gstAmount, totalAmount: amount + gstAmount };
  }
  const baseAmount = amount / (1 + rate / 100);
  return { baseAmount, gstAmount: amount - baseAmount, totalAmount: amount };
}

export interface HraResult {
  exemptAmount: number;
  taxableAmount: number;
  limitingFactor: 'Actual HRA received' | 'Rent paid minus 10% of salary' | '50%/40% of basic salary';
}

/** basicPlusDA and hraReceived and rentPaid are all annual figures. */
export function hraExemption(basicPlusDA: number, hraReceived: number, rentPaid: number, isMetro: boolean): HraResult {
  const byRent = Math.max(0, rentPaid - 0.1 * basicPlusDA);
  const bySalary = (isMetro ? 0.5 : 0.4) * basicPlusDA;
  const candidates: [HraResult['limitingFactor'], number][] = [
    ['Actual HRA received', hraReceived],
    ['Rent paid minus 10% of salary', byRent],
    ['50%/40% of basic salary', bySalary],
  ];
  candidates.sort((a, b) => a[1] - b[1]);
  const [limitingFactor, exemptAmount] = candidates[0];
  return { exemptAmount, taxableAmount: Math.max(0, hraReceived - exemptAmount), limitingFactor };
}

export interface EmiResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
}

export function calculateEmi(principal: number, annualRatePercent: number, tenureMonths: number): EmiResult {
  if (principal <= 0 || tenureMonths <= 0) return { emi: 0, totalPayment: 0, totalInterest: 0 };
  const r = annualRatePercent / 12 / 100;
  const emi = r === 0 ? principal / tenureMonths : (principal * r * Math.pow(1 + r, tenureMonths)) / (Math.pow(1 + r, tenureMonths) - 1);
  const totalPayment = emi * tenureMonths;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export interface SipResult {
  investedAmount: number;
  estimatedReturns: number;
  futureValue: number;
}

export function calculateSip(monthlyAmount: number, annualReturnPercent: number, tenureMonths: number): SipResult {
  if (monthlyAmount <= 0 || tenureMonths <= 0) return { investedAmount: 0, estimatedReturns: 0, futureValue: 0 };
  const i = annualReturnPercent / 12 / 100;
  const futureValue = i === 0 ? monthlyAmount * tenureMonths : monthlyAmount * ((Math.pow(1 + i, tenureMonths) - 1) / i) * (1 + i);
  const investedAmount = monthlyAmount * tenureMonths;
  return { investedAmount, estimatedReturns: futureValue - investedAmount, futureValue };
}

export function calculateLumpsum(principal: number, annualReturnPercent: number, tenureYears: number): SipResult {
  if (principal <= 0 || tenureYears <= 0) return { investedAmount: 0, estimatedReturns: 0, futureValue: 0 };
  const futureValue = principal * Math.pow(1 + annualReturnPercent / 100, tenureYears);
  return { investedAmount: principal, estimatedReturns: futureValue - principal, futureValue };
}

export function formatINR(amount: number): string {
  return Math.round(amount).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}
