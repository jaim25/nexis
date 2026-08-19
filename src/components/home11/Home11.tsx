'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calculator,
  Sparkles,
} from 'lucide-react';
import HeroSection from './HeroSection';
import InteractiveJourney from './InteractiveJourney';
import AuditTour from './AuditTour';
import VideoSpotlight from './VideoSpotlight';
import BookingPortal from './BookingPortal';
import { incomeTaxNewRegime, incomeTaxOldRegime, formatINR } from '@/lib/calculators';
import { metrics } from '@/lib/ca';
import { homeOptions } from '@/lib/nav';

export default function Home11() {
  const [scrolled, setScrolled] = useState(false);
  const [globalScrollProgress, setGlobalScrollProgress] = useState(0);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);

  // Tax comparator state
  const [annualIncome, setAnnualIncome] = useState(1800000);
  const [deductions80C, setDeductions80C] = useState(150000);
  const [deductions80D, setDeductions80D] = useState(25000);
  const [hraExemption, setHraExemption] = useState(120000);

  const totalDeductions = deductions80C + deductions80D + hraExemption;
  const oldRegimeResult = incomeTaxOldRegime(annualIncome, totalDeductions);
  const newRegimeResult = incomeTaxNewRegime(annualIncome);
  const oldRegimeTax = oldRegimeResult.totalTax;
  const newRegimeTax = newRegimeResult.totalTax;
  const taxDifference = oldRegimeTax - newRegimeTax;
  const isNewBetter = taxDifference > 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const totalDoc = document.documentElement.scrollHeight - window.innerHeight;
      if (totalDoc > 0) {
        setGlobalScrollProgress(Math.min(1, Math.max(0, window.scrollY / totalDoc)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#FBF9F5] text-[#181A17] font-['IBM_Plex_Sans',system-ui,sans-serif] selection:bg-[#C9A227] selection:text-[#121417] min-h-screen relative overflow-x-hidden">
      
      {/* Top Global Scroll Progress Bar (from GY scroll-progress pattern) */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-black/10">
        <div
          className="h-full bg-gradient-to-r from-[#C9A227] via-[#E4C158] to-[#C9A227] transition-all duration-75 shadow-[0_0_8px_rgba(201,162,39,0.8)]"
          style={{ width: `${globalScrollProgress * 100}%` }}
        />
      </div>

      {/* =========================================================================
          NAVIGATION BAR
          ========================================================================= */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[clamp(20px,4vw,56px)] transition-all duration-300 ${
          scrolled
            ? 'bg-[#121417]/95 backdrop-blur-md py-3.5 border-b border-[rgba(251,249,245,0.14)]'
            : 'bg-gradient-to-b from-[#121417]/80 to-transparent py-5'
        }`}
      >
        {/* Wordmark */}
        <Link href="/" className="font-['Fraunces',Georgia,serif] text-xl font-medium tracking-wide text-[#FBF9F5] flex items-center gap-1.5">
          <span>VERITAS</span>
          <span className="text-[#C9A227] font-normal">&amp;</span>
          <span>ASSOCIATES</span>
        </Link>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0 font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] uppercase text-[#FBF9F5]/75">
          <li>
            <a href="#journey" className="hover:text-[#E4C158] transition-colors">
              Filing Story
            </a>
          </li>
          <li>
            <a href="#tour" className="hover:text-[#E4C158] transition-colors">
              Audit Blueprint
            </a>
          </li>
          <li>
            <a href="#spotlight" className="hover:text-[#E4C158] transition-colors">
              Case Reels
            </a>
          </li>
          <li>
            <a href="#regime" className="hover:text-[#E4C158] transition-colors">
              Tax Slabs
            </a>
          </li>
          <li>
            <a href="#services" className="hover:text-[#E4C158] transition-colors">
              Disciplines
            </a>
          </li>
          <li>
            <a href="#booking" className="hover:text-[#E4C158] transition-colors text-[#E4C158]">
              Book Review
            </a>
          </li>
        </ul>

        {/* Home Selector & CTA */}
        <div className="flex items-center gap-3">
          {/* Design Variant Dropdown */}
          <div className="relative">
            <button
              onClick={() => setHomeDropdownOpen(!homeDropdownOpen)}
              className="flex items-center gap-1.5 rounded-sm border border-[#C9A227]/40 bg-[#C9A227]/15 px-2.5 py-1 text-[11px] font-['IBM_Plex_Mono',monospace] uppercase text-[#E4C158] hover:bg-[#C9A227]/25 transition-colors"
            >
              <Sparkles size={11} /> Home 11 (Video Engine)
            </button>

            {homeDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-sm bg-[#121417] border border-[#FBF9F5]/20 p-2 shadow-2xl z-50">
                <div className="px-3 py-1.5 text-[10px] font-['IBM_Plex_Mono',monospace] text-[#FBF9F5]/40 uppercase tracking-wider border-b border-[#FBF9F5]/10">
                  Switch Landing Page Language
                </div>
                <div className="max-h-72 overflow-y-auto py-1">
                  {homeOptions.map((opt) => (
                    <Link
                      key={opt.path}
                      href={opt.path}
                      onClick={() => setHomeDropdownOpen(false)}
                      className={`block rounded-sm px-3 py-2 text-xs transition-colors ${
                        opt.path === '/home11'
                          ? 'bg-[#C9A227]/20 text-[#E4C158] font-semibold'
                          : 'text-[#FBF9F5]/80 hover:bg-[#FBF9F5]/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{opt.name}</span>
                        <span className="text-[10px] text-[#FBF9F5]/40 font-mono">{opt.badge}</span>
                      </div>
                      <p className="text-[11px] text-[#FBF9F5]/50 mt-0.5">{opt.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#booking"
            className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.08em] uppercase bg-[#C9A227] text-[#121417] px-4 py-2 rounded-sm font-semibold hover:bg-[#E4C158] transition-colors"
          >
            Book a review
          </a>
        </div>
      </nav>

      {/* =========================================================================
          SECTION 1: HERO (Cinematic Video Background + Scrim + Modal + Badge)
          ========================================================================= */}
      <HeroSection />

      {/* =========================================================================
          MARQUEE TICKER
          ========================================================================= */}
      <div className="bg-[#F2EEE4] border-t border-b border-[rgba(24,26,23,0.14)] overflow-hidden py-4 whitespace-nowrap">
        <div className="inline-flex gap-0 font-['IBM_Plex_Mono',monospace] text-[12.5px] tracking-[0.16em] uppercase text-[#5A5648] animate-[marquee_32s_linear_infinite]">
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">GST 2B RECONCILIATION</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">CORPORATE INCOME TAX</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">TDS &amp; TCS FILING</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">44AB STATUTORY AUDIT</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">MCA V3 ROC COMPLIANCE</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">TRANSFER PRICING 3CEB</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">SCRUTINY DEFENCE</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">GST 2B RECONCILIATION</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">CORPORATE INCOME TAX</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">TDS &amp; TCS FILING</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">44AB STATUTORY AUDIT</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">MCA V3 ROC COMPLIANCE</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">TRANSFER PRICING 3CEB</span>
          <span className="px-6 border-r border-[rgba(24,26,23,0.14)]">SCRUTINY DEFENCE</span>
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: INTERACTIVE FILING JOURNEY (Multi-Tab Video Stages + Tools)
          ========================================================================= */}
      <InteractiveJourney />

      {/* =========================================================================
          SECTION 3: AUDIT BLUEPRINT & HOTSPOT PRACTICE TOUR
          ========================================================================= */}
      <AuditTour />

      {/* =========================================================================
          SECTION 4: VIDEO SPOTLIGHT & CASE REELS
          ========================================================================= */}
      <VideoSpotlight />

      {/* =========================================================================
          SECTION 5: INTERACTIVE TAX REGIME SLABS (Budget 2025/2026)
          ========================================================================= */}
      <section id="regime" className="py-24 bg-[#F2EEE4] border-b border-[rgba(24,26,23,0.14)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,56px)]">
          <div className="max-w-[640px] mb-12">
            <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.18em] uppercase text-[#9A7A1E] mb-3 flex items-center gap-2">
              <Calculator size={14} /> AY 2026–27 Tax Computation
            </div>
            <h2 className="font-['Fraunces',Georgia,serif] text-[clamp(28px,3.6vw,44px)] font-normal tracking-[-0.015em]">
              Old vs. New <em className="italic text-[#C9A227] font-light">Tax Regime</em>
            </h2>
            <p className="mt-3 text-sm text-[#54503F]">
              Direct computation comparison under the latest Finance Act provisions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Inputs */}
            <div className="lg:col-span-5 bg-[#FBF9F5] p-6 rounded-sm border border-[rgba(24,26,23,0.14)] space-y-6">
              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <label className="font-medium text-[#181A17]">Annual Taxable Income</label>
                  <span className="font-['IBM_Plex_Mono',monospace] font-bold text-[#9A7A1E]">{formatINR(annualIncome)}</span>
                </div>
                <input
                  type="range"
                  min={500000}
                  max={5000000}
                  step={50000}
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(Number(e.target.value))}
                  className="w-full h-2 bg-[#121417]/10 rounded-lg appearance-none cursor-pointer accent-[#C9A227]"
                />
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <label className="font-medium text-[#181A17]">Section 80C Deductions</label>
                  <span className="font-['IBM_Plex_Mono',monospace]">{formatINR(deductions80C)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={150000}
                  step={10000}
                  value={deductions80C}
                  onChange={(e) => setDeductions80C(Number(e.target.value))}
                  className="w-full h-2 bg-[#121417]/10 rounded-lg appearance-none cursor-pointer accent-[#C9A227]"
                />
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <label className="font-medium text-[#181A17]">Section 80D Health Cover</label>
                  <span className="font-['IBM_Plex_Mono',monospace]">{formatINR(deductions80D)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={5000}
                  value={deductions80D}
                  onChange={(e) => setDeductions80D(Number(e.target.value))}
                  className="w-full h-2 bg-[#121417]/10 rounded-lg appearance-none cursor-pointer accent-[#C9A227]"
                />
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <label className="font-medium text-[#181A17]">HRA / Housing Exemption</label>
                  <span className="font-['IBM_Plex_Mono',monospace]">{formatINR(hraExemption)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={400000}
                  step={10000}
                  value={hraExemption}
                  onChange={(e) => setHraExemption(Number(e.target.value))}
                  className="w-full h-2 bg-[#121417]/10 rounded-lg appearance-none cursor-pointer accent-[#C9A227]"
                />
              </div>
            </div>

            {/* Right Results */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`p-6 rounded-sm border transition-all ${
                  isNewBetter
                    ? 'border-[#C9A227] bg-[#FBF9F5] shadow-sm'
                    : 'border-[rgba(24,26,23,0.14)] bg-[#FBF9F5]/70'
                }`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase font-bold text-[#5A5648]">
                      New Regime (115BAC)
                    </span>
                    {isNewBetter && (
                      <span className="text-[10px] font-['IBM_Plex_Mono',monospace] bg-[#C9A227] text-[#121417] font-bold px-2 py-0.5 rounded-sm">
                        OPTIMAL
                      </span>
                    )}
                  </div>
                  <div className="font-['Fraunces',Georgia,serif] text-3xl text-[#181A17]">
                    {formatINR(newRegimeTax)}
                  </div>
                  <p className="text-xs text-[#54503F] mt-2">
                    Standard deduction of ₹75,000 applied with simplified slab rates.
                  </p>
                </div>

                <div className={`p-6 rounded-sm border transition-all ${
                  !isNewBetter
                    ? 'border-[#C9A227] bg-[#FBF9F5] shadow-sm'
                    : 'border-[rgba(24,26,23,0.14)] bg-[#FBF9F5]/70'
                }`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase font-bold text-[#5A5648]">
                      Old Regime
                    </span>
                    {!isNewBetter && (
                      <span className="text-[10px] font-['IBM_Plex_Mono',monospace] bg-[#C9A227] text-[#121417] font-bold px-2 py-0.5 rounded-sm">
                        OPTIMAL
                      </span>
                    )}
                  </div>
                  <div className="font-['Fraunces',Georgia,serif] text-3xl text-[#181A17]">
                    {formatINR(oldRegimeTax)}
                  </div>
                  <p className="text-xs text-[#54503F] mt-2">
                    Full Chapter VI-A deductions &amp; HRA exemptions claimed.
                  </p>
                </div>
              </div>

              <div className="bg-[#121417] text-[#FBF9F5] p-6 rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="font-['Fraunces',Georgia,serif] text-lg">
                    {isNewBetter ? 'New Regime saves you more tax' : 'Old Regime yields higher net savings'}
                  </div>
                  <div className="text-xs text-[#FBF9F5]/70 mt-1 font-['IBM_Plex_Mono',monospace]">
                    Net Annual Difference: <span className="text-[#E4C158] font-bold">{formatINR(Math.abs(taxDifference))}</span>
                  </div>
                </div>
                <a
                  href="#booking"
                  className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase bg-[#C9A227] text-[#121417] px-4 py-2 font-semibold hover:bg-[#E4C158] transition-colors rounded-sm shrink-0"
                >
                  Consult a Partner
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: PRACTICE DISCIPLINES (6 Grid Cards)
          ========================================================================= */}
      <section className="services py-24 bg-[#121417] text-[#FBF9F5] border-t border-[rgba(251,249,245,0.14)]" id="services">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,56px)]">
          <div className="max-w-[640px] mb-14">
            <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.18em] uppercase text-[#E4C158] mb-4 flex items-center gap-2.5">
              <span className="w-[26px] h-[1px] bg-current" />
              <span>Practice areas</span>
            </div>
            <h2 className="font-['Fraunces',Georgia,serif] text-[clamp(28px,3.6vw,44px)] font-normal tracking-[-0.015em] leading-[1.12]">
              Six disciplines, <em className="italic text-[#E4C158] font-light">one partner</em>.
            </h2>
            <p className="mt-5 text-[16.5px] text-[#FBF9F5]/66 max-w-[56ch] leading-[1.65]">
              Every service below is handled in-house, by the same team that already knows your books &mdash; nothing is outsourced to a third party you&apos;ve never met.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(251,249,245,0.14)] border border-[rgba(251,249,245,0.14)]">
            <div className="bg-[#121417] p-9 hover:bg-[#191C21] transition-colors">
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] text-[#E4C158] mb-4">01</div>
              <h4 className="font-['Fraunces',Georgia,serif] font-normal text-[21px] tracking-[-0.01em] mb-2.5">GST Filing</h4>
              <p className="text-[14.5px] text-[#FBF9F5]/60 leading-[1.55]">Monthly and quarterly returns, reconciliation against GSTR-2B, and input credit review &mdash; filed on time, every cycle.</p>
            </div>
            <div className="bg-[#121417] p-9 hover:bg-[#191C21] transition-colors">
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] text-[#E4C158] mb-4">02</div>
              <h4 className="font-['Fraunces',Georgia,serif] font-normal text-[21px] tracking-[-0.01em] mb-2.5">Income Tax</h4>
              <p className="text-[14.5px] text-[#FBF9F5]/60 leading-[1.55]">Individual and corporate returns, advance tax planning, and representation in scrutiny where it&apos;s needed.</p>
            </div>
            <div className="bg-[#121417] p-9 hover:bg-[#191C21] transition-colors">
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] text-[#E4C158] mb-4">03</div>
              <h4 className="font-['Fraunces',Georgia,serif] font-normal text-[21px] tracking-[-0.01em] mb-2.5">TDS &amp; TCS</h4>
              <p className="text-[14.5px] text-[#FBF9F5]/60 leading-[1.55]">Deduction, deposit and quarterly return filing, with correction handling before it becomes a notice.</p>
            </div>
            <div className="bg-[#121417] p-9 hover:bg-[#191C21] transition-colors">
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] text-[#E4C158] mb-4">04</div>
              <h4 className="font-['Fraunces',Georgia,serif] font-normal text-[21px] tracking-[-0.01em] mb-2.5">Statutory Audit</h4>
              <p className="text-[14.5px] text-[#FBF9F5]/60 leading-[1.55]">Independent audit conducted to the standard your bank, your investors, and the law expect.</p>
            </div>
            <div className="bg-[#121417] p-9 hover:bg-[#191C21] transition-colors">
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] text-[#E4C158] mb-4">05</div>
              <h4 className="font-['Fraunces',Georgia,serif] font-normal text-[21px] tracking-[-0.01em] mb-2.5">ROC Compliance</h4>
              <p className="text-[14.5px] text-[#FBF9F5]/60 leading-[1.55]">Annual filings, board resolutions, and secretarial records kept current &mdash; never discovered missing at the worst moment.</p>
            </div>
            <div className="bg-[#121417] p-9 hover:bg-[#191C21] transition-colors">
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] text-[#E4C158] mb-4">06</div>
              <h4 className="font-['Fraunces',Georgia,serif] font-normal text-[21px] tracking-[-0.01em] mb-2.5">Advisory</h4>
              <p className="text-[14.5px] text-[#FBF9F5]/60 leading-[1.55]">Structuring, transfer pricing, and the conversations that happen before a decision, not after it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: STATS STRIP
          ========================================================================= */}
      <section className="stats py-24 bg-[#FBF9F5]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,56px)]">
          <div className="max-w-[640px] mb-12">
            <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.18em] uppercase text-[#9A7A1E] mb-4 flex items-center gap-2.5">
              <span className="w-[26px] h-[1px] bg-current" />
              <span>In practice</span>
            </div>
            <h2 className="font-['Fraunces',Georgia,serif] text-[clamp(28px,3.6vw,44px)] font-normal tracking-[-0.015em]">
              Precision, at <em className="italic text-[#C9A227] font-light">scale</em>.
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[rgba(24,26,23,0.14)]">
            <div className="py-11 px-6 border-r border-[rgba(24,26,23,0.14)]">
              <div className="font-['IBM_Plex_Mono',monospace] font-medium text-[clamp(30px,4vw,44px)] text-[#181A17] tracking-[-0.02em]">
                28+
              </div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] uppercase text-[#8A8571] mt-2.5">
                Years in practice
              </div>
            </div>
            <div className="py-11 px-6 border-r lg:border-r border-[rgba(24,26,23,0.14)]">
              <div className="font-['IBM_Plex_Mono',monospace] font-medium text-[clamp(30px,4vw,44px)] text-[#181A17] tracking-[-0.02em]">
                {metrics.clients}+
              </div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] uppercase text-[#8A8571] mt-2.5">
                Active clients
              </div>
            </div>
            <div className="py-11 px-6 border-r border-[rgba(24,26,23,0.14)]">
              <div className="font-['IBM_Plex_Mono',monospace] font-medium text-[clamp(30px,4vw,44px)] text-[#181A17] tracking-[-0.02em]">
                0
              </div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] uppercase text-[#8A8571] mt-2.5">
                Missed statutory deadlines
              </div>
            </div>
            <div className="py-11 px-6">
              <div className="font-['IBM_Plex_Mono',monospace] font-medium text-[clamp(30px,4vw,44px)] text-[#181A17] tracking-[-0.02em]">
                6
              </div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.1em] uppercase text-[#8A8571] mt-2.5">
                Partner-reviewed disciplines
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: CLIENT TRUST QUOTE
          ========================================================================= */}
      <section className="trust py-24 bg-[#F2EEE4]" id="trust">
        <div className="max-w-[820px] mx-auto px-[clamp(20px,4vw,56px)] text-center">
          <p className="font-['Fraunces',Georgia,serif] italic text-[clamp(22px,2.6vw,30px)] font-normal leading-[1.5] text-[#181A17]">
            &ldquo;They found a reconciliation gap our previous firm had missed for two years. Fixed, filed, and explained in terms we actually understood.&rdquo;
          </p>
          <div className="mt-6 font-['IBM_Plex_Mono',monospace] text-[12px] tracking-[0.08em] uppercase text-[#8A8571]">
            Director, manufacturing client &middot; Uttarakhand &amp; Delhi NCR
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: CONFIDENTIAL BOOKING PORTAL (GY Booking Portal pattern)
          ========================================================================= */}
      <BookingPortal />

      {/* =========================================================================
          FOOTER
          ========================================================================= */}
      <footer className="bg-[#121417] text-[#FBF9F5]/60 pt-16 pb-12">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,56px)]">
          <div className="flex justify-between items-center flex-wrap gap-8 pb-10 border-b border-[rgba(251,249,245,0.14)]">
            <div className="font-['Fraunces',Georgia,serif] text-[20px] text-[#FBF9F5]">
              VERITAS<em className="italic text-[#E4C158] font-normal">&amp;</em>ASSOCIATES
            </div>
            <ul className="list-none m-0 p-0 flex gap-7 flex-wrap font-['IBM_Plex_Mono',monospace] text-[11.5px] tracking-[0.06em]">
              <li>
                <a href="#services" className="hover:text-[#E4C158] transition-colors">
                  Disciplines
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-[#E4C158] transition-colors">
                  Filing Story
                </a>
              </li>
              <li>
                <a href="#tour" className="hover:text-[#E4C158] transition-colors">
                  Audit Blueprint
                </a>
              </li>
              <li>
                <a href="#spotlight" className="hover:text-[#E4C158] transition-colors">
                  Case Reels
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#E4C158] transition-colors">
                  Book Review
                </a>
              </li>
            </ul>
          </div>
          <div className="mt-6 font-['IBM_Plex_Mono',monospace] text-[11px] text-[#FBF9F5]/35 flex justify-between flex-wrap gap-2.5">
            <span>Chartered Accountants &middot; ICAI Firm Registration on file</span>
            <span>Roorkee, Uttarakhand &middot; Delhi NCR &middot; Mumbai</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
