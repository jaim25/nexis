'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Layers,
  Building,
  Briefcase,
  Globe,
  BookOpen,
  Shield,
  Calculator,
  TrendingUp,
  BarChart,
  Zap,
  ChevronRight,
  Check,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    title: 'Income Tax Return',
    icon: FileText,
    desc: 'Accurate and timely ITR filing for individuals, HUFs, and businesses, with every legitimate deduction claimed.',
    includes: [
      'Salary, capital gains & business income returns',
      'Maximum eligible deductions identified',
      'E-filing with acknowledgment handled end-to-end',
    ],
  },
  {
    title: 'GST Registration & Filing',
    icon: Layers,
    desc: 'Hassle-free GST registration and monthly or quarterly return filing so you stay compliant and penalty-free.',
    includes: [
      'New GSTIN registration in 3–7 working days',
      'Monthly/quarterly GSTR-1 and GSTR-3B filing',
      'Input tax credit reconciliation',
    ],
  },
  {
    title: 'Company Registration',
    icon: Building,
    desc: 'End-to-end incorporation of Private Limited, Public Limited, and Section 8 companies with MCA compliance built in.',
    includes: [
      'Private Ltd, Public Ltd, Section 8 incorporation',
      'DIN, DSC, and name approval handled',
      'MCA compliance from day one',
    ],
  },
  {
    title: 'LLP Registration',
    icon: Briefcase,
    desc: 'Seamless Limited Liability Partnership formation with a customized LLP agreement and capital structuring.',
    includes: [
      'LLP agreement drafted and filed',
      'Partner capital contribution structuring',
      'Post-registration compliance calendar set up',
    ],
  },
  {
    title: 'ROC Compliance',
    icon: Globe,
    desc: 'Timely filing of annual returns and statutory registers to keep your company in good standing with the ROC.',
    includes: [
      'Annual return (MGT-7) and financials (AOC-4)',
      'Board resolutions and statutory registers',
      'Director KYC and DIN compliance tracked',
    ],
  },
  {
    title: 'Accounting & Bookkeeping',
    icon: BookOpen,
    desc: 'Systematic, accurate books of accounts on cloud software, giving you real-time visibility into your finances.',
    includes: [
      'Cloud-based books (Tally, Zoho, QuickBooks)',
      'Monthly reconciliation and MIS reports',
      'Real-time dashboard access for your business',
    ],
  },
  {
    title: 'Audit & Assurance',
    icon: Shield,
    desc: 'Statutory, internal, and tax audits conducted with a rigorous, risk-based methodology.',
    includes: [
      'Statutory, tax, and internal audits',
      'Risk-based audit methodology',
      'Audit report delivered with actionable findings',
    ],
  },
  {
    title: 'Tax Planning',
    icon: Calculator,
    desc: 'Proactive, legally sound tax planning to minimize your tax burden while maximizing long-term wealth creation.',
    includes: [
      'Investment and deduction planning before year-end',
      'Advance tax computation and reminders',
      'Capital gains tax minimization strategies',
    ],
  },
  {
    title: 'Business Advisory',
    icon: TrendingUp,
    desc: 'Strategic consulting covering financial restructuring, regulatory navigation, and growth planning.',
    includes: [
      'Financial restructuring and cost analysis',
      'Regulatory and licensing navigation',
      'Growth and fundraising readiness review',
    ],
  },
  {
    title: 'Financial Consulting',
    icon: BarChart,
    desc: 'In-depth financial analysis, budgeting, and cash-flow management to strengthen your financial position.',
    includes: [
      'Budgeting and cash-flow forecasting',
      'Investment and working-capital advisory',
      'Financial health checks each quarter',
    ],
  },
  {
    title: 'Startup Registration',
    icon: Zap,
    desc: 'Complete startup ecosystem support, from DPIIT recognition to Startup India registration and funding advisory.',
    includes: [
      'DPIIT recognition and Startup India benefits',
      'Cap table and ESOP structuring guidance',
      'Ongoing compliance for the first 3 years',
    ],
  },
];

function ServiceDetail({ service }: { service: (typeof services)[number] }) {
  return (
    <div>
      <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 bg-sp-primary/10 text-sp-primary">
        <service.icon size={26} strokeWidth={1.75} />
      </div>
      <h3 className="sp-display text-2xl text-sp-ink mb-3">{service.title}</h3>
      <p className="text-sp-mute leading-relaxed mb-6">{service.desc}</p>
      <ul className="space-y-2.5 mb-7">
        {service.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
            <Check size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
            {item}
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="inline-flex items-center gap-2 text-sm font-bold text-sp-primary hover:text-sp-magenta transition-colors"
      >
        Ask about this service <ArrowRight size={15} />
      </a>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="py-24 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-sp-primary mb-4">
            02 &mdash; Services
          </div>
          <h2 className="sp-display text-3xl md:text-5xl text-sp-ink leading-tight text-balance">
            Every financial touchpoint your business will encounter, covered under one roof.
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-8">
          <div className="lg:col-span-5">
            {services.map((service, idx) => (
              <div key={service.title} className="border-b border-sp-line last:border-0">
                <button
                  onClick={() => setActive(idx)}
                  className={`w-full flex items-center gap-4 py-4 text-left group transition-colors ${active === idx ? '' : 'hover:bg-sp-soft/60'}`}
                >
                  <span
                    className={`sp-display text-lg w-8 flex-shrink-0 tabular-nums ${active === idx ? 'text-sp-primary' : 'text-white/70'}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 font-semibold ${active === idx ? 'text-sp-ink' : 'text-sp-mute group-hover:text-sp-ink-2'}`}
                  >
                    {service.title}
                  </span>
                  <ChevronRight
                    size={16}
                    className={`flex-shrink-0 transition-transform ${active === idx ? 'text-sp-primary translate-x-0.5' : 'text-white/70'}`}
                  />
                </button>
                {/* Inline detail on mobile/tablet, right under the active row */}
                <div className="lg:hidden">
                  <AnimatePresence initial={false}>
                    {active === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-12 pr-2">
                          <ServiceDetail service={service} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky detail panel, desktop only */}
          <div className="hidden lg:block lg:col-span-7">
            <div className="sticky top-28 bg-sp-soft rounded-3xl p-10 border border-sp-line">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <ServiceDetail service={services[active]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
