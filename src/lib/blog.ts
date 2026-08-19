export type BlogBlock = { h?: string; p?: string; ul?: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Guide' | 'Regulatory' | 'Explainer';
  excerpt: string;
  date: string; // ISO
  readMins: number;
  content: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'new-vs-old-tax-regime-fy-2025-26',
    title: 'New Tax Regime vs Old: A Complete FY 2025-26 Comparison',
    category: 'Guide',
    excerpt: "The slabs changed again this year and the rebate now stretches to ₹12L. Here's exactly when the new regime wins, when the old one still makes sense, and how to check your own number.",
    date: '2026-04-18',
    readMins: 6,
    content: [
      {
        p: 'Budget 2025 revised the new regime slabs effective FY 2025-26 (AY 2026-27) and pushed the Section 87A rebate threshold up to ₹12,00,000 of taxable income. That single change flipped the decision for a lot of taxpayers who were sitting on the fence — so it is worth re-running the comparison even if you settled on a regime last year.',
      },
      {
        h: 'The new regime slabs for FY 2025-26',
        ul: [
          '₹0 – ₹4,00,000: Nil',
          '₹4,00,000 – ₹8,00,000: 5%',
          '₹8,00,000 – ₹12,00,000: 10%',
          '₹12,00,000 – ₹16,00,000: 15%',
          '₹16,00,000 – ₹20,00,000: 20%',
          '₹20,00,000 – ₹24,00,000: 25%',
          'Above ₹24,00,000: 30%',
        ],
      },
      {
        p: 'Salaried taxpayers also get a ₹75,000 standard deduction under the new regime, and — this is the part that changes everything — a full tax rebate if taxable income doesn’t exceed ₹12,00,000. Combined with the standard deduction, a salaried individual can effectively earn up to ₹12,75,000 and pay zero tax under the new regime.',
      },
      {
        h: 'What the old regime still has going for it',
        p: 'The old regime’s rebate caps out at ₹5,00,000 taxable income, far lower, but it lets you stack deductions the new regime doesn’t allow: Section 80C (up to ₹1.5L — PF, ELSS, life insurance, principal repayment on home loans), 80D (health insurance premiums), HRA exemption, and Section 24(b) interest on a home loan (up to ₹2L for a self-occupied property). If those add up to a large number relative to your income, the old regime can still win.',
      },
      {
        h: 'A worked example',
        p: 'Take a ₹15,00,000 salary with ₹1,50,000 of Section 80C deductions claimed. Under the new regime, standard deduction brings taxable income to ₹14,25,000, and the slab calculation works out to ₹97,500 in tax. Under the old regime, standard deduction (₹50,000) plus the ₹1,50,000 deduction bring taxable income to ₹13,00,000 — but at the old regime’s steeper rates, the bill comes to ₹2,10,600. At this deduction level, the new regime wins by well over a lakh.',
      },
      {
        p: 'The gap narrows the more deductions you can genuinely claim — a large home loan interest deduction on top of 80C and 80D can bring the old regime back into contention, especially in the ₹15L–₹25L range. There isn’t a single right answer; it depends entirely on your actual deduction total for the year.',
      },
      {
        h: 'Check your own number',
        p: 'Rather than estimate, run your actual income and deductions through our Income Tax Calculator — it computes both regimes side by side and tells you which one is lower for your specific numbers, not a generic example.',
      },
    ],
  },
  {
    slug: 'gstr-9-9c-annual-return-checklist',
    title: 'GSTR-9 / 9C Annual Return: A Practical Filing Checklist',
    category: 'Regulatory',
    excerpt: 'Who actually needs to file, what the reconciliation statement checks for, and the mismatches that cause the most rework every year.',
    date: '2026-03-02',
    readMins: 5,
    content: [
      {
        p: 'GSTR-9 is the annual return every regular GST-registered taxpayer files once a financial year, consolidating the GSTR-1 and GSTR-3B filings from all twelve months into a single statement. GSTR-9C is the reconciliation statement that sits on top of it for larger taxpayers, comparing your audited books against what was actually reported in GSTR-9.',
      },
      {
        h: 'Who needs to file what',
        ul: [
          'Aggregate turnover up to ₹2 crore: GSTR-9 is optional (but recommended for record-keeping)',
          'Aggregate turnover above ₹2 crore: GSTR-9 is mandatory',
          'Aggregate turnover above ₹5 crore: GSTR-9C reconciliation statement is also mandatory',
          'Composition scheme taxpayers file GSTR-9A instead, not GSTR-9',
        ],
      },
      {
        h: 'Documents to have ready before you start',
        ul: [
          'Monthly GSTR-1 and GSTR-3B filed for the full financial year',
          'GSTR-2A/2B for input tax credit reconciliation',
          'Audited financial statements (for GSTR-9C)',
          'HSN-wise summary of outward and inward supplies',
          'Details of any amendments, credit/debit notes issued during the year',
        ],
      },
      {
        h: 'Where the mismatches usually come from',
        p: 'The most common source of rework is a gap between what your books show as sales and what was actually reported across the twelve GSTR-1 filings — usually from a credit note issued late, an invoice reported in the wrong month, or an e-invoice that didn’t sync correctly. The second most common issue is input tax credit claimed in GSTR-3B that doesn’t match GSTR-2B, often because a vendor filed their return late or filed it with an error.',
      },
      {
        p: 'Both of these are far easier to catch with a monthly reconciliation habit than a once-a-year scramble in December. If you’re currently doing books-to-GST reconciliation only at year-end, that’s usually the single change that saves the most time on this filing.',
      },
    ],
  },
  {
    slug: 'common-mistakes-income-tax-notice',
    title: '5 Common Mistakes That Trigger an Income Tax Notice',
    category: 'Guide',
    excerpt: 'Most notices aren’t about hiding income — they’re about a number in your return not matching a number the department already has on file.',
    date: '2026-02-11',
    readMins: 5,
    content: [
      {
        p: 'The income tax department’s systems now cross-check your return against data reported by banks, employers, mutual funds, and registrars in real time. Most notices we see clients receive aren’t about undisclosed income at all — they’re about a figure in the return not matching a figure the department already has.',
      },
      {
        h: '1. Form 26AS / AIS mismatch',
        p: 'Your Annual Information Statement (AIS) now shows far more than TDS — dividend income, mutual fund transactions, high-value credit card spends, and property registrations all show up. If your ITR doesn’t account for something visible in AIS, expect a query.',
      },
      {
        h: '2. Unreported interest income',
        p: 'Savings account interest, fixed deposit interest, and recurring deposit interest are all taxable and all reported to the department by your bank. "I didn’t get a TDS certificate" doesn’t mean the income wasn’t reported — banks report interest even when TDS wasn’t deducted.',
      },
      {
        h: '3. High-value transactions',
        p: 'Cash deposits above ₹10L in a year, property purchases above ₹30L, and certain large mutual fund or credit card transactions get reported to the department under the Statement of Financial Transactions (SFT). If your declared income doesn’t plausibly support the transaction, that’s a common trigger.',
      },
      {
        h: '4. Claiming deductions you can’t substantiate',
        p: 'HRA claimed without a rent agreement or rent receipts, 80C claimed for an investment that lapsed mid-year, or a deduction claimed twice across employer and personal filing — these are increasingly flagged by automated scrutiny before a human ever looks at the return.',
      },
      {
        h: '5. Not filing a revised return for a known error',
        p: 'If you spot an error after filing — a missed income source, a wrong bank account for refund, an incorrect deduction — a revised return filed before the deadline is a routine correction. Leaving a known error uncorrected and hoping it goes unnoticed is what tends to escalate a simple fix into a notice.',
      },
      {
        p: 'If you’ve already received a notice, the response window is usually short and the language is formal — it’s worth having someone review it before you reply rather than after.',
      },
    ],
  },
  {
    slug: 'startup-india-dpiit-recognition-explained',
    title: 'Startup India Registration: What DPIIT Recognition Actually Gets You',
    category: 'Explainer',
    excerpt: 'DPIIT recognition and the Section 80-IAC tax holiday are two different things — and mixing them up is the most common misunderstanding we see founders have.',
    date: '2026-01-22',
    readMins: 4,
    content: [
      {
        p: 'DPIIT recognition is often talked about as if it automatically means "no income tax for three years." It doesn’t. Recognition and the tax exemption are two separate applications, and knowing the difference saves founders from a fairly common disappointment.',
      },
      {
        h: 'Who qualifies',
        ul: [
          'Incorporated as a Private Limited Company, LLP, or Registered Partnership',
          'Less than 10 years old from the date of incorporation',
          'Annual turnover hasn’t exceeded ₹100 crore in any financial year since incorporation',
          'Working towards innovation, improvement of products/processes, or a scalable business model with high potential for employment or wealth creation',
        ],
      },
      {
        h: 'What DPIIT recognition itself gives you',
        ul: [
          'Self-certification under 6 labour laws and 3 environment laws (no routine inspections for the certified period)',
          'Fast-tracked patent and trademark applications with an 80% rebate on patent filing fees',
          'Easier public procurement — exemption from prior experience/turnover criteria in many government tenders',
          'Easier winding-up under the Insolvency and Bankruptcy Code (within 90 days for eligible startups)',
        ],
      },
      {
        h: 'What it doesn’t automatically give you',
        p: 'The income tax exemption under Section 80-IAC — a 100% tax deduction on profits for any 3 consecutive years out of the first 10 — requires a separate application to the Inter-Ministerial Board (IMB) after you already have DPIIT recognition. It’s assessed on additional criteria around innovation and scalability, and not every DPIIT-recognized startup gets approved. The angel tax exemption under Section 56(2)(viib) works similarly — recognition is a prerequisite, not a guarantee.',
      },
      {
        p: 'The practical takeaway: budget for DPIIT recognition as the first step, and treat the 80-IAC application as a distinct filing with its own documentation — a pitch deck, a note on innovation, and financials — rather than something that happens automatically once you’re recognized.',
      },
    ],
  },
  {
    slug: 'section-87a-rebate-explained',
    title: 'Section 87A Rebate Explained: Who Actually Pays Zero Tax This Year',
    category: 'Explainer',
    excerpt: '"Income up to ₹12L is tax-free" isn’t quite accurate — and the gap between what that sentence means and what actually happens at ₹12,00,001 catches people out.',
    date: '2025-12-08',
    readMins: 4,
    content: [
      {
        p: 'The Section 87A rebate is easy to misdescribe, and the shorthand version — "income up to ₹12 lakh is tax-free under the new regime" — leads to a real misunderstanding about what happens just above that line.',
      },
      {
        h: 'How it actually works',
        p: 'The rebate isn’t an exemption or a higher slab boundary. Tax is still calculated slab-by-slab exactly as normal — 5% from ₹4L to ₹8L, 10% from ₹8L to ₹12L, and so on. The rebate then wipes out that entire calculated tax amount, but only if your taxable income doesn’t exceed ₹12,00,000. Cross that line, even by ₹1, and the rebate disappears entirely — you owe tax on the full slab calculation, not just the amount above ₹12L.',
      },
      {
        h: 'Marginal relief softens the cliff edge',
        p: 'Because losing the rebate entirely at ₹12,00,001 would mean a ₹1 increase in income costing roughly ₹61,500 in tax, the law provides marginal relief: your tax liability is capped at the amount your income exceeds ₹12,00,000 by. So at ₹12,10,000 taxable income, tax is limited to roughly ₹10,000 rather than the full slab-calculated amount — the relief tapers off as income rises further past the threshold, until the two calculations converge.',
      },
      {
        h: 'The old regime version',
        p: 'The old regime has the same mechanism at a lower threshold — ₹5,00,000 taxable income — with its own marginal relief just above that line. It’s the same shape, just a different cutoff.',
      },
      {
        p: 'This is exactly the kind of threshold effect that’s easy to get wrong by hand and worth double-checking — our Income Tax Calculator applies the rebate correctly for both regimes so you can see your actual liability rather than the rounded version of the rule.',
      },
    ],
  },
  {
    slug: 'tds-rent-freelance-property-quick-reference',
    title: 'TDS on Rent, Freelance Income & Property Sale: A Quick Reference',
    category: 'Guide',
    excerpt: 'Three situations that come up constantly and the deduction rates that apply — with the caveat that rates do change and this is a starting point, not a final answer.',
    date: '2025-11-14',
    readMins: 4,
    content: [
      {
        p: 'These are the three TDS situations we field the most questions about outside of standard salary TDS. Rates and thresholds are set by the Finance Act and do change — treat this as a starting point for the conversation, not a substitute for confirming the current rate before you deduct.',
      },
      {
        h: 'Rent paid by an individual (Section 194-IB)',
        p: 'If you’re an individual or HUF not subject to tax audit, paying rent above ₹50,000 a month, you’re required to deduct TDS — deducted once a year (in the last month of tenancy or the financial year) rather than monthly, which trips people up because there’s no monthly TDS habit to prompt it.',
      },
      {
        h: 'Freelance and professional fees (Section 194J)',
        p: 'Businesses paying a freelancer, consultant, or professional (legal, medical, technical, accounting) above the threshold in a financial year must deduct TDS before payment. This is the one freelancers most often discover only when they check Form 26AS and find tax already deducted against their PAN.',
      },
      {
        h: 'Sale of property (Section 194-IA)',
        p: 'For immovable property (other than agricultural land) sold for ₹50 lakh or more, the buyer — not the seller — is responsible for deducting TDS and depositing it before registration. This is a common point of confusion in resale transactions: the seller doesn’t deduct anything, but should confirm the buyer actually deposited it, since the credit shows up against the seller’s PAN.',
      },
      {
        p: 'If you’re on either side of one of these transactions — paying rent, engaging a freelancer, buying or selling property — it’s worth a quick call before the payment goes out rather than after, since correcting a missed TDS deduction after the fact involves interest and, in some cases, disallowance of the expense.',
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
