'use client';

import { Sparkles } from 'lucide-react';

interface CaseStudy {
  id: string;
  clientType: string;
  title: string;
  impact: string;
  summary: string;
  video: string;
  tags: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'mfg',
    clientType: 'Precision Heavy Engineering (Turnover ₹140 Cr)',
    title: 'GSTR-2B Multi-Year Supplier Reconciliation',
    impact: '₹84 Lakhs ITC Recovered · 0 Scrutiny Notices',
    summary: 'Discovered supplier reporting discrepancies across 18 months. Cleaned up input credit registers and interlocked portal records with zero interest penalty.',
    video: '/videos/clip-2-reconciliation.mp4',
    tags: ['GSTR-2B Matching', 'ITC Recovery', 'Rule 37A Compliance'],
  },
  {
    id: 'corp',
    clientType: 'Pharmaceutical & Healthcare Group (Turnover ₹85 Cr)',
    title: 'Section 44AB Tax Audit & MSME 43B(h) Structuring',
    impact: 'Dual Partner UDIN Certified · Clean Audit Report',
    summary: 'Restructured vendor payment terms to meet strict MSME 45-day statutory deadlines. Zero disallowances under Section 43B(h).',
    video: '/videos/clip-3-seal.mp4',
    tags: ['Tax Audit 44AB', 'MSME 43B(h)', 'UDIN Sign-Off'],
  },
  {
    id: 'tech',
    clientType: 'Cross-Border SaaS & Cloud Enterprise (Turnover ₹60 Cr)',
    title: 'Transfer Pricing & Direct Tax Advance Structuring',
    impact: '22% Effective Tax Optimization · Form 3CEB Filed',
    summary: 'Drafted transfer pricing documentation (3CEB) for US & Singapore subsidiary inter-company transactions, avoiding double taxation.',
    video: '/videos/clip-4-submission.mp4',
    tags: ['Transfer Pricing', 'Form 3CEB', 'DTAA Relief'],
  },
];

export default function VideoSpotlight() {

  return (
    <section className="w-full bg-[#FBF9F5] text-[#181A17] py-24 px-5 md:px-8 border-b border-[rgba(24,26,23,0.14)]" id="spotlight">
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#C9A227]/15 text-[#9A7A1E] px-4 py-1.5 rounded-full text-xs font-['IBM_Plex_Mono',monospace] uppercase tracking-wider mb-4 border border-[#C9A227]/30">
            <Sparkles className="w-3.5 h-3.5" />
            CASE STUDY SPOTLIGHTS
          </div>
          <h2 className="text-3xl md:text-5xl font-['Fraunces',Georgia,serif] font-normal tracking-tight mb-4">
            Statutory Outcomes, <em className="italic text-[#C9A227] font-light">Verified</em>.
          </h2>
          <p className="text-[#54503F] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            See how our reconciliation matrices, partner audits, and direct tax structuring resolve critical statutory compliance challenges across diverse industries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="bg-[#F2EEE4] border border-[rgba(24,26,23,0.14)] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#C9A227] transition-all shadow-sm group"
            >
              <div>
                {/* Video Window */}
                <div className="relative aspect-[16/10] bg-black overflow-hidden border-b border-[rgba(24,26,23,0.14)]">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  >
                    <source src={study.video} type="video/mp4" />
                  </video>
                  <div className="absolute top-2.5 right-2.5 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-['IBM_Plex_Mono',monospace] text-[#E4C158] border border-white/10">
                    4K REEL
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-3">
                  <div className="text-[11px] font-['IBM_Plex_Mono',monospace] uppercase font-bold text-[#9A7A1E]">
                    {study.clientType}
                  </div>

                  <h3 className="font-['Fraunces',Georgia,serif] text-xl text-[#181A17] font-normal leading-snug">
                    {study.title}
                  </h3>

                  <div className="p-2.5 bg-[#FBF9F5] border border-[rgba(24,26,23,0.1)] rounded-sm text-xs font-['IBM_Plex_Mono',monospace] font-bold text-[#9A7A1E]">
                    {study.impact}
                  </div>

                  <p className="text-xs text-[#54503F] leading-relaxed">
                    {study.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {study.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="bg-white/80 border border-[rgba(24,26,23,0.08)] px-2 py-0.5 rounded text-[10px] font-mono text-[#54503F]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <a
                  href="#booking"
                  className="w-full text-center block font-['IBM_Plex_Mono',monospace] text-xs uppercase bg-[#181A17] text-[#FBF9F5] py-2.5 rounded-sm font-semibold hover:bg-black transition-colors"
                >
                  Consult on Similar Case
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
