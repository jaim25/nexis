/**
 * Shared chartered-accountancy domain content.
 *
 * The home variants each render this in their own design language. It lives in
 * one place so ten landing pages can't drift into ten different sets of service
 * names, deadlines or fees — and so the compliance dates are corrected once.
 */

export type ComplianceEvent = {
  date: string;
  tag: 'GST' | 'TDS' | 'PAYROLL' | 'TAX' | 'ROC';
  title: string;
  desc: string;
};

/** Statutory due dates. Also consumed by /calendar. */
export const complianceEvents: ComplianceEvent[] = [
  {
    date: '2026-08-07',
    tag: 'TDS',
    title: 'TDS Payment',
    desc: 'Deposit TDS deducted in July 2026',
  },
  {
    date: '2026-08-11',
    tag: 'GST',
    title: 'GSTR-1',
    desc: 'Monthly return for outward supplies — July 2026',
  },
  {
    date: '2026-08-15',
    tag: 'PAYROLL',
    title: 'PF Payment',
    desc: 'Provident Fund contribution for July 2026',
  },
  {
    date: '2026-08-15',
    tag: 'PAYROLL',
    title: 'ESI Payment',
    desc: 'Employee State Insurance payment for July 2026',
  },
  { date: '2026-08-20', tag: 'GST', title: 'GSTR-3B', desc: 'Summary return for July 2026' },
  {
    date: '2026-09-15',
    tag: 'TAX',
    title: 'Advance Tax (Installment 2)',
    desc: '45% of estimated annual tax liability, less amount already paid',
  },
];

export const complianceCategories = ['All', 'GST', 'TDS', 'PAYROLL', 'TAX'] as const;

export function daysUntil(dateStr: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((new Date(dateStr).getTime() - today.getTime()) / 86_400_000);
}

/** The practice's actual service lines. */
export const services = [
  {
    code: '01',
    name: 'Income tax',
    blurb: 'Regime comparison, advance tax, capital gains, and assessment support.',
    items: [
      'ITR-1 to ITR-7 filing',
      'Advance tax scheduling',
      'Capital gains computation',
      'Notice & scrutiny response',
    ],
  },
  {
    code: '02',
    name: 'GST',
    blurb: 'Registration through annual return, reconciled against your books each month.',
    items: [
      'GSTR-1 & 3B filing',
      'GSTR-2B reconciliation',
      'GSTR-9 / 9C annual return',
      'Refund applications',
    ],
  },
  {
    code: '03',
    name: 'Audit & assurance',
    blurb: 'Statutory, internal and tax audit prepared through the year, not at year-end.',
    items: ['Statutory audit', 'Tax audit u/s 44AB', 'Internal & stock audit', 'Due diligence'],
  },
  {
    code: '04',
    name: 'Company law',
    blurb: 'Incorporation and ongoing ROC compliance for private limited and LLP.',
    items: [
      'Company / LLP incorporation',
      'ROC annual filings',
      'Director KYC & DIN',
      'ESOP documentation',
    ],
  },
  {
    code: '05',
    name: 'Payroll & TDS',
    blurb: 'Monthly payroll processing with PF, ESI and TDS handled end to end.',
    items: [
      'Salary processing',
      'TDS returns (24Q / 26Q)',
      'Form 16 issuance',
      'PF & ESI compliance',
    ],
  },
  {
    code: '06',
    name: 'Startup advisory',
    blurb: 'DPIIT recognition, valuations and the paperwork investors ask for.',
    items: [
      'DPIIT / Startup India',
      'Valuation reports',
      'Cap table & ESOP pools',
      'Fundraising readiness',
    ],
  },
];

/** Who the practice actually serves — used for the segment sections. */
export const segments = [
  {
    name: 'Salaried professionals',
    body: 'Regime selection, capital gains on ESOPs and equity, and returns filed without a last-minute scramble.',
    starting: '₹2,500',
    unit: 'per return',
  },
  {
    name: 'Startups & founders',
    body: 'Incorporation, DPIIT recognition, ESOP pools and monthly books that survive diligence.',
    starting: '₹12,000',
    unit: 'per month',
  },
  {
    name: 'MSME & trading',
    body: 'GST reconciliation, stock audit, working-capital reporting and statutory audit under one engagement.',
    starting: '₹18,000',
    unit: 'per month',
  },
];

export const faqs = [
  {
    q: 'Which tax regime should I actually pick?',
    a: 'It depends on your deductions. Above roughly ₹3.75L of eligible deductions the old regime usually wins; below that the new regime is cheaper. We model both on your real numbers before filing — the estimator on this page runs the same calculation.',
  },
  {
    q: 'How quickly can you file my return?',
    a: 'With complete documents, three working days for a salaried return and seven to ten for business returns requiring a balance sheet. We do not file on the deadline — returns are prepared with weeks of margin.',
  },
  {
    q: 'Do you handle income tax notices?',
    a: 'Yes. Section 143(1) intimations, 139(9) defective-return notices and full 143(2) scrutiny. We draft the response, quote the section, and represent you through assessment.',
  },
  {
    q: 'Can you take over books that are already a mess?',
    a: 'Regularly. We start with a reconciliation of the last two years, quantify the exposure in writing, and then decide together what needs revising versus what is closed.',
  },
  {
    q: 'Are you registered with ICAI?',
    a: 'Yes — a practising firm of chartered accountants registered with the Institute of Chartered Accountants of India, based in Roorkee and serving clients across India.',
  },
];

export const credentials = [
  'ICAI-registered practising firm',
  'GST practitioner enrolled',
  'Income-tax e-return intermediary',
  'DPIIT startup facilitation',
];

/** Headline numbers, one source so they cannot disagree across pages. */
export const metrics = {
  clients: '500+',
  years: '15+',
  filings: '12K',
  onTime: '99.4%',
  states: '7',
  offices: '9',
};
