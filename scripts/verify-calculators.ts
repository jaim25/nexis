// Standalone check for src/lib/calculators.ts — not a test framework, just
// assertions against known reference values. Run with:
//   node scripts/verify-calculators.ts
import assert from 'node:assert/strict';
import {
  incomeTaxNewRegime,
  incomeTaxOldRegime,
  gstCalculate,
  hraExemption,
  calculateEmi,
  calculateSip,
} from '../src/lib/calculators.ts';

// New regime: taxable income exactly at the 12L rebate threshold -> zero tax.
assert.equal(incomeTaxNewRegime(12_75_000, true).totalTax, 0, 'new regime: 12L taxable (12.75L gross, salaried) should be fully rebated');

// New regime: 15,00,000 gross, salaried -> taxable 14,25,000.
// Slab tax: 4L@0 + 4L@5%(20k) + 4L@10%(40k) + 2.25L@15%(33,750) = 93,750
// No rebate (taxable > 12L). Cess 4% -> 97,500. Matches published examples.
assert.equal(incomeTaxNewRegime(15_00_000, true).totalTax, 97_500, 'new regime 15L gross salaried');

// Old regime: taxable income at/under 5L rebate threshold -> zero tax.
assert.equal(incomeTaxOldRegime(5_50_000, 0, true).totalTax, 0, 'old regime: 5.5L gross - 50k std deduction = 5L taxable, fully rebated');

// GST round-trip: adding then removing GST returns the original base.
const added = gstCalculate(1000, 18, 'exclusive');
assert.equal(added.totalAmount, 1180);
const removed = gstCalculate(added.totalAmount, 18, 'inclusive');
assert.ok(Math.abs(removed.baseAmount - 1000) < 1e-6, 'GST round-trip should recover base amount');

// HRA: textbook example — basic 6,00,000/yr, HRA 3,00,000/yr, rent 2,40,000/yr, non-metro.
// byRent = 240000 - 60000 = 180000; bySalary(40%) = 240000; min(300000,180000,240000) = 180000
const hra = hraExemption(6_00_000, 3_00_000, 2_40_000, false);
assert.equal(hra.exemptAmount, 1_80_000);
assert.equal(hra.limitingFactor, 'Rent paid minus 10% of salary');

// EMI: 10,00,000 principal, 9% annual, 12 months -> known EMI ~ 87,451.94
const emi = calculateEmi(10_00_000, 9, 12);
assert.ok(Math.abs(emi.emi - 87451.94) < 1, `EMI should be ~87,451.94, got ${emi.emi.toFixed(2)}`);

// EMI: zero-interest edge case is a plain division.
assert.equal(calculateEmi(12_000, 0, 12).emi, 1000);

// SIP: 0% return edge case is just principal * months (no compounding).
assert.equal(calculateSip(5000, 0, 10).futureValue, 50_000);

console.log('All calculator checks passed.');
