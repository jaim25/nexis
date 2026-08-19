import { Plus } from 'lucide-react';

const faqs = [
  {
    q: 'Do I need to file an ITR if my income is below the taxable limit?',
    a: 'Not strictly required if your total income is under the basic exemption limit, but it’s worth filing anyway if TDS was deducted (to claim a refund), if you want to apply for a loan or visa, or if you’ve incurred a business loss you want to carry forward.',
  },
  {
    q: 'What documents do I need for GST registration?',
    a: 'PAN and Aadhaar of the proprietor/partners/directors, business address proof (electricity bill/rent agreement), bank account details, and a digital signature for companies/LLPs. We’ll give you an exact checklist once we know your business structure.',
  },
  {
    q: 'Old regime or new regime — which should I choose?',
    a: 'It depends on how many deductions you actually claim. If your 80C/80D/HRA and home loan deductions add up to a meaningful amount, the old regime often wins. If you claim few deductions, the new regime’s lower slab rates usually come out ahead. Run both in our Income Tax Calculator — it compares them side by side.',
  },
  {
    q: 'How long does Private Limited company registration take?',
    a: 'Typically 7–12 working days from when we have all documents — name approval, DIN/DSC for directors, and MCA filing are the main steps. Delays usually come from name approval or incomplete KYC documents, not the process itself.',
  },
  {
    q: 'What happens if I miss a GST return filing deadline?',
    a: 'A late fee starts accruing per day, plus interest on any tax due, and repeated defaults can affect your GST compliance rating and input tax credit for buyers. We set up reminders through our Compliance Calendar specifically to prevent this.',
  },
  {
    q: 'Can I switch between the old and new tax regime every year?',
    a: 'Salaried individuals can choose either regime each financial year when filing their return. If you have business or professional income, switching back to the old regime after opting for the new one comes with restrictions — worth a conversation before you decide.',
  },
  {
    q: 'Do freelancers and consultants need to register for GST?',
    a: 'Generally required once your aggregate turnover crosses ₹20 lakh (₹10 lakh in some special category states) in a financial year, or if you provide services across state lines regardless of turnover. Below that, registration is optional.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-sp-soft">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <div className="mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-sp-primary-deep mb-4">
            05 &mdash; FAQ
          </div>
          <h2 className="sp-display text-3xl md:text-5xl text-sp-ink leading-tight text-balance">
            Questions we hear most often.
          </h2>
        </div>

        <div className="divide-y divide-gray-200 border-t border-sp-line">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-sp-ink [&::-webkit-details-marker]:hidden">
                <span className="text-base md:text-lg">{item.q}</span>
                <Plus
                  size={18}
                  className="flex-shrink-0 text-sp-primary transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 text-sm md:text-base text-sp-mute leading-relaxed pr-8">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
