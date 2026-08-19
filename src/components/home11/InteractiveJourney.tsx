'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Calendar,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Layers,
  FileCheck,
  Calculator,
  ArrowRight,
  Check,
} from 'lucide-react';
import { formatINR } from '@/lib/calculators';

export default function InteractiveJourney() {
  const [activeTab, setActiveTab] = useState<'filing' | 'calendar' | 'reconciliation' | 'pricing'>('filing');

  // Tab 1: Filing Stage State (0 to 3)
  const [currentFilingIndex, setCurrentFilingIndex] = useState(0);

  // Tab 2: Fiscal Quarter state (Q1 to Q4)
  const [activeQuarter, setActiveQuarter] = useState<1 | 2 | 3 | 4>(1);

  // Tab 3: Reconciliation simulator state
  const [matchedFilter, setMatchedFilter] = useState<'all' | 'matched' | 'mismatched' | 'pending'>('all');

  // Tab 4: Pricing Calculator states
  const [includeAudit, setIncludeAudit] = useState(true);
  const [includeGST2B, setIncludeGST2B] = useState(true);
  const [includeTransferPricing, setIncludeTransferPricing] = useState(false);
  const [includeMCA, setIncludeMCA] = useState(true);
  const [entityType, setEntityType] = useState<'pvt_ltd' | 'llp' | 'proprietorship'>('pvt_ltd');

  const calculateCustomEstimate = () => {
    let total = entityType === 'pvt_ltd' ? 35000 : entityType === 'llp' ? 25000 : 15000;
    if (includeAudit) total += 45000;
    if (includeGST2B) total += 18000;
    if (includeTransferPricing) total += 30000;
    if (includeMCA) total += 15000;
    return total;
  };

  const FILING_STAGES = [
    {
      id: '01',
      title: '01 — Raw Document Intake & Classification',
      headline: 'Every voucher, invoice and bank slip gathered into structure.',
      description:
        'Loose invoices, bank feeds, payment gateway statements, and physical slips are ingested via encrypted links without messy email threads. Automated OCR categorizes expense heads.',
      video: '/videos/clip-1-collection.mp4',
      badge: 'Document Ingestion',
      stat: '100% Paperless & Encrypted',
      highlights: ['Encrypted signed upload links', 'Multi-bank statement parsing', 'Section 194C/J TDS tagging'],
    },
    {
      id: '02',
      title: '02 — GSTR-2B & Ledger Reconciliation',
      headline: 'Purchase registers interlocked against government GSTN records.',
      description:
        'Automated line-by-line matching of your purchase register against supplier GSTR-2B returns. Unmatched items trigger automated supplier nudge alerts to recover 100% Input Tax Credit.',
      video: '/videos/clip-2-reconciliation.mp4',
      badge: 'Hero Stage · ITC Interlock',
      stat: 'Zero Lost Input Credit',
      highlights: ['Automated supplier GSTN query', 'GSTR-2B vs Books matrix', 'Rule 37A reversal safeguard'],
    },
    {
      id: '03',
      title: '03 — Partner Audit, UDIN & Cryptographic Seal',
      headline: 'Dual chartered accountant review, not template autopilot.',
      description:
        'Senior partners inspect ratios, depreciation schedules, Section 43B(h) MSME payment compliance, and transfer pricing. Verified by ICAI UDIN and Class-3 DSC digital signature.',
      video: '/videos/clip-3-seal.mp4',
      badge: 'Partner Certification',
      stat: 'ICAI UDIN Verified',
      highlights: ['44AB Tax Audit compliance', 'MSME 45-day payment tracking', 'Partner sign-off report'],
    },
    {
      id: '04',
      title: '04 — Direct API Submission & Permanent Vault',
      headline: 'Direct portal submission, instant ARN, and archived clarity.',
      description:
        'Automated, encrypted API transmission directly to Income Tax (ITR-6), GSTN, and MCA portals. Acknowledgement receipts (ITR-V and ARN) are automatically stored in your permanent 8-year vault.',
      video: '/videos/clip-4-submission.mp4',
      badge: 'Statutory Acknowledgement',
      stat: 'Instant ARN Archival',
      highlights: ['Direct MCA/IT/GSTN API dispatch', 'Instant ARN generation', '8-Year statutory vault retention'],
    },
  ];

  const QUARTER_DATA = [
    {
      quarter: 1,
      name: 'Q1: April – June',
      focus: 'Advance Tax Q1 & FY Opening Ledgers',
      deadlines: [
        { date: 'June 15', task: '1st Installment of Advance Tax (15%)', form: 'Challan 280' },
        { date: 'June 30', task: 'TDS Certificate (Form 16/16A) issuance', form: 'Form 16' },
        { date: 'July 07', task: 'Monthly TDS/TCS deposit for June', form: 'Challan 281' },
      ],
      guideline: 'Reconcile Q1 purchase ledgers against supplier GSTR-1 to prevent credit lockups early in the fiscal year.',
    },
    {
      quarter: 2,
      name: 'Q2: July – September',
      focus: 'Tax Audit (44AB) & Corporate Tax Advance',
      deadlines: [
        { date: 'July 31', task: 'ITR Filing for Non-Audit Entities', form: 'ITR-1 / ITR-4' },
        { date: 'Sept 15', task: '2nd Installment of Advance Tax (45%)', form: 'Challan 280' },
        { date: 'Sept 30', task: 'Tax Audit Report (TAR) Filing (44AB)', form: 'Form 3CA/3CD' },
      ],
      guideline: 'Ensure all MSME supplier payments under Section 43B(h) are settled within statutory 15/45 day limits.',
    },
    {
      quarter: 3,
      name: 'Q3: October – December',
      focus: 'Corporate ITR-6 & ROC Annual Returns',
      deadlines: [
        { date: 'Oct 31', task: 'Corporate ITR Filing (Audit Cases)', form: 'ITR-6' },
        { date: 'Nov 30', task: 'ROC Annual Filing (AOC-4 & MGT-7)', form: 'MCA V3' },
        { date: 'Dec 15', task: '3rd Installment of Advance Tax (75%)', form: 'Challan 280' },
      ],
      guideline: 'Hold Annual General Meeting (AGM) and approve audited balance sheet for timely MCA ROC filings.',
    },
    {
      quarter: 4,
      name: 'Q4: January – March',
      focus: 'FY Closeout & Final 100% Advance Tax',
      deadlines: [
        { date: 'Jan 15', task: 'TDS Quarterly Return for Q3', form: 'Form 24Q / 26Q' },
        { date: 'March 15', task: '4th Installment of Advance Tax (100%)', form: 'Challan 280' },
        { date: 'March 31', task: 'Physical Inventory Count & Depreciation Lock', form: 'Year-End Close' },
      ],
      guideline: 'Review entire FY depreciation schedules, GST annual return readiness (GSTR-9), and bad debt write-offs.',
    },
  ];

  const currentStage = FILING_STAGES[currentFilingIndex];

  return (
    <div className="w-full bg-transparent py-24 px-5 md:px-8 border-b border-[rgba(24,26,23,0.14)]" id="journey">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#C9A227]/15 text-[#9A7A1E] px-4 py-1.5 rounded-full text-xs font-['IBM_Plex_Mono',monospace] uppercase tracking-wider mb-4 border border-[#C9A227]/30">
            <Sparkles className="w-3.5 h-3.5" />
            INTERACTIVE ADVISORY ENGINE
          </div>
          <h2 className="text-3xl md:text-5xl font-['Fraunces',Georgia,serif] font-normal text-[#181A17] tracking-tight mb-4">
            Interactive Statutory Journey &amp; Tools
          </h2>
          <p className="text-[#54503F] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Switch between our 4-stage filing journey, fiscal quarter calendar, GSTR-2B reconciliation matrix, and customized fee estimator.
          </p>
        </div>

        {/* Navigation Tabs (inspired by GY interactive-journey) */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {[
            { id: 'filing', label: '1. 4-Stage Filing Video Story', icon: Layers },
            { id: 'calendar', label: '2. Fiscal Year Calendar (Q1–Q4)', icon: Calendar },
            { id: 'reconciliation', label: '3. GSTR-2B Reconciliation Matrix', icon: FileCheck },
            { id: 'pricing', label: '4. Advisory Fee Estimator', icon: Calculator },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-5 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] uppercase font-semibold transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-[#121417] border-[#121417] text-[#E4C158] shadow-md'
                    : 'bg-[#FBF9F5] border-[rgba(24,26,23,0.14)] text-[#54503F] hover:border-[#C9A227] hover:text-[#181A17]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: 4-Stage Filing Video Story */}
        {activeTab === 'filing' && (
          <div className="bg-[#121417] text-[#FBF9F5] rounded-sm border border-[rgba(251,249,245,0.14)] p-6 md:p-10 shadow-2xl">
            {/* Step Selector Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 pb-8 border-b border-white/10">
              {FILING_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  onClick={() => setCurrentFilingIndex(idx)}
                  className={`p-3 rounded-sm text-left border transition-all ${
                    currentFilingIndex === idx
                      ? 'bg-[#C9A227]/20 border-[#C9A227] text-[#E4C158]'
                      : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10px] font-['IBM_Plex_Mono',monospace] uppercase">{st.id} STAGE</div>
                  <div className="text-xs font-bold font-['Fraunces',Georgia,serif] truncate mt-1 text-white">
                    {st.badge}
                  </div>
                </button>
              ))}
            </div>

            {/* Active Stage Content & Video */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#C9A227]/20 text-[#E4C158] text-[11px] font-['IBM_Plex_Mono',monospace] uppercase font-bold">
                  <span>{currentStage.badge}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-['Fraunces',Georgia,serif] text-white font-normal leading-snug">
                  {currentStage.headline}
                </h3>

                <p className="text-sm text-[#FBF9F5]/70 leading-relaxed">
                  {currentStage.description}
                </p>

                <div className="space-y-2 pt-2">
                  {currentStage.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentFilingIndex((prev) => Math.max(0, prev - 1))}
                      disabled={currentFilingIndex === 0}
                      className="p-2 rounded-sm bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setCurrentFilingIndex((prev) => Math.min(FILING_STAGES.length - 1, prev + 1))}
                      disabled={currentFilingIndex === FILING_STAGES.length - 1}
                      className="p-2 rounded-sm bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <a
                    href="#booking"
                    className="font-['IBM_Plex_Mono',monospace] text-xs uppercase bg-[#C9A227] text-[#121417] px-4 py-2 rounded-sm font-semibold hover:bg-[#E4C158]"
                  >
                    Engage for This Stage
                  </a>
                </div>
              </div>

              {/* Right Stage Video Card */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] rounded-sm overflow-hidden bg-black border border-white/15 shadow-xl">
                  <video
                    key={currentStage.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={currentStage.video} type="video/mp4" />
                  </video>
                  <div className="absolute top-3 right-3 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-sm text-[10px] font-['IBM_Plex_Mono',monospace] text-[#E4C158] border border-white/10">
                    STAGE {currentStage.id} PLAYHEAD
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-sm text-[11px] text-white/80 border border-white/10">
                    Statutory Metric: {currentStage.stat}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Fiscal Year Calendar */}
        {activeTab === 'calendar' && (
          <div className="bg-[#FBF9F5] p-6 md:p-10 rounded-sm border border-[rgba(24,26,23,0.14)] space-y-8">
            <div className="flex justify-between items-center flex-wrap gap-4 border-b border-[rgba(24,26,23,0.14)] pb-6">
              <div>
                <h3 className="font-['Fraunces',Georgia,serif] text-2xl text-[#181A17]">
                  Statutory Tax Due-Dates (FY 2025–26 / AY 2026–27)
                </h3>
                <p className="text-xs text-[#54503F] mt-1">Select a fiscal quarter to view statutory deadlines and requirements.</p>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((q) => (
                  <button
                    key={q}
                    onClick={() => setActiveQuarter(q as any)}
                    className={`px-3.5 py-1.5 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] font-bold border transition-colors ${
                      activeQuarter === q
                        ? 'bg-[#C9A227] border-[#C9A227] text-[#121417]'
                        : 'bg-[#F2EEE4] border-[rgba(24,26,23,0.14)] text-[#54503F] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    Q{q}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Quarter Details */}
            {(() => {
              const qData = QUARTER_DATA.find((q) => q.quarter === activeQuarter)!;
              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 bg-[#F2EEE4] p-6 rounded-sm space-y-4">
                    <span className="font-['IBM_Plex_Mono',monospace] text-xs font-bold uppercase text-[#9A7A1E]">
                      {qData.name}
                    </span>
                    <h4 className="font-['Fraunces',Georgia,serif] text-xl text-[#181A17]">{qData.focus}</h4>
                    <p className="text-xs text-[#54503F] leading-relaxed">{qData.guideline}</p>
                    <div className="pt-4 border-t border-[rgba(24,26,23,0.14)]">
                      <Link
                        href="/calendar"
                        className="inline-flex items-center gap-1.5 text-xs font-['IBM_Plex_Mono',monospace] font-bold text-[#9A7A1E] hover:underline uppercase"
                      >
                        View Full Year Master Calendar <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-3">
                    {qData.deadlines.map((dl, i) => (
                      <div
                        key={i}
                        className="p-4 bg-white rounded-sm border border-[rgba(24,26,23,0.14)] flex items-center justify-between gap-4 hover:border-[#C9A227] transition-colors"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="w-8 h-8 rounded-sm bg-[#C9A227]/15 text-[#9A7A1E] flex items-center justify-center font-bold text-xs font-mono">
                            {i + 1}
                          </span>
                          <div>
                            <div className="text-xs font-bold text-[#181A17]">{dl.task}</div>
                            <div className="text-[11px] text-[#54503F] font-mono mt-0.5">Statutory Form: {dl.form}</div>
                          </div>
                        </div>
                        <div className="font-['IBM_Plex_Mono',monospace] text-xs font-bold text-[#9A7A1E] bg-[#F2EEE4] px-2.5 py-1 rounded-sm">
                          {dl.date}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Tab 3: GSTR-2B Reconciliation Matrix */}
        {activeTab === 'reconciliation' && (
          <div className="bg-[#121417] text-[#FBF9F5] p-6 md:p-10 rounded-sm border border-[rgba(251,249,245,0.14)] space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4 border-b border-white/10 pb-6">
              <div>
                <h3 className="font-['Fraunces',Georgia,serif] text-2xl text-white">
                  GSTR-2B vs. Purchase Register Matching Matrix
                </h3>
                <p className="text-xs text-[#FBF9F5]/60 mt-1">Simulate live reconciliation between your ERP invoices and GSTN portal data.</p>
              </div>
              <div className="flex gap-2 text-xs font-['IBM_Plex_Mono',monospace]">
                <button
                  onClick={() => setMatchedFilter('all')}
                  className={`px-3 py-1 rounded-sm border ${matchedFilter === 'all' ? 'bg-[#C9A227] text-black border-[#C9A227]' : 'bg-white/5 border-white/10 text-white/70'}`}
                >
                  All (4)
                </button>
                <button
                  onClick={() => setMatchedFilter('matched')}
                  className={`px-3 py-1 rounded-sm border ${matchedFilter === 'matched' ? 'bg-[#C9A227] text-black border-[#C9A227]' : 'bg-white/5 border-white/10 text-white/70'}`}
                >
                  Matched (100%)
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { supplier: 'Tata Steel Tubes Ltd', gstin: '07AAACT1234F1Z5', invoice: 'INV-2026-891', erpAmt: '₹4,85,000', gstnAmt: '₹4,85,000', status: 'MATCHED', itc: '₹87,300' },
                { supplier: 'Schneider Electric Infotech', gstin: '05AABCS9876D1Z2', invoice: 'SE-99120', erpAmt: '₹1,20,000', gstnAmt: '₹1,20,000', status: 'MATCHED', itc: '₹21,600' },
                { supplier: 'Amazon Web Services India', gstin: '27AALCA0987H1Z8', invoice: 'AWS-DEL-441', erpAmt: '₹75,400', gstnAmt: '₹75,400', status: 'MATCHED', itc: '₹13,572' },
                { supplier: 'Blue Dart Express Logistics', gstin: '07AAACB0001L1Z0', invoice: 'BD-EXP-772', erpAmt: '₹32,100', gstnAmt: '₹32,100', status: 'MATCHED', itc: '₹5,778' },
              ].map((row, i) => (
                <div key={i} className="bg-white/[0.03] border border-white/10 p-4 rounded-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-['IBM_Plex_Mono',monospace]">
                  <div>
                    <div className="font-bold text-white text-sm">{row.supplier}</div>
                    <div className="text-[11px] text-white/40 mt-0.5">GSTIN: {row.gstin} · Inv #{row.invoice}</div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-white/50 text-[10px]">ERP vs GSTN</div>
                      <div className="text-white font-bold">{row.erpAmt}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white/50 text-[10px]">Eligible ITC</div>
                      <div className="text-[#E4C158] font-bold">{row.itc}</div>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-sm font-bold text-[10px]">
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex justify-between items-center text-xs text-white/60">
              <span>Total ITC Claimed: <strong className="text-[#E4C158] font-mono">₹1,28,250</strong></span>
              <span className="text-emerald-400 font-bold">100% Reconciliation Accuracy Guaranteed</span>
            </div>
          </div>
        )}

        {/* Tab 4: Fee & Service Retainer Estimator */}
        {activeTab === 'pricing' && (
          <div className="bg-[#FBF9F5] p-6 md:p-10 rounded-sm border border-[rgba(24,26,23,0.14)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Configuration */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="font-['Fraunces',Georgia,serif] text-2xl text-[#181A17]">
                    Custom Annual Retainer Estimator
                  </h3>
                  <p className="text-xs text-[#54503F] mt-1">Configure your entity and compliance modules to estimate standard advisory retainer.</p>
                </div>

                {/* Entity Selector */}
                <div>
                  <label className="block text-xs font-bold text-[#181A17] uppercase font-mono mb-2">
                    Entity Structure
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'pvt_ltd', label: 'Private Limited' },
                      { id: 'llp', label: 'LLP / Partnership' },
                      { id: 'proprietorship', label: 'Proprietorship' },
                    ].map((ent) => (
                      <button
                        key={ent.id}
                        onClick={() => setEntityType(ent.id as any)}
                        className={`p-3 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] font-bold border text-center transition-colors ${
                          entityType === ent.id
                            ? 'bg-[#121417] text-[#E4C158] border-[#121417]'
                            : 'bg-[#F2EEE4] text-[#54503F] border-[rgba(24,26,23,0.14)] hover:bg-[#FBF9F5]'
                        }`}
                      >
                        {ent.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Modular Addons */}
                <div className="space-y-3 pt-2">
                  {[
                    { label: 'Statutory Audit (Section 139) & 44AB Tax Audit', state: includeAudit, setter: setIncludeAudit, fee: '₹45,000' },
                    { label: 'Monthly GSTR-1, GSTR-3B & 2B Reconciliation', state: includeGST2B, setter: setIncludeGST2B, fee: '₹18,000' },
                    { label: 'MCA ROC Annual Compliance (AOC-4, MGT-7, DIR-3 KYC)', state: includeMCA, setter: setIncludeMCA, fee: '₹15,000' },
                    { label: 'Transfer Pricing & Cross-Border Advisory (3CEB)', state: includeTransferPricing, setter: setIncludeTransferPricing, fee: '₹30,000' },
                  ].map((mod, idx) => (
                    <label
                      key={idx}
                      className="flex items-center justify-between p-3.5 bg-[#F2EEE4] border border-[rgba(24,26,23,0.14)] rounded-sm cursor-pointer hover:bg-white transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={mod.state}
                          onChange={(e) => mod.setter(e.target.checked)}
                          className="w-4 h-4 accent-[#C9A227] rounded-sm cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-[#181A17]">{mod.label}</span>
                      </div>
                      <span className="text-xs font-['IBM_Plex_Mono',monospace] font-bold text-[#9A7A1E]">{mod.fee}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Right Output Box */}
              <div className="lg:col-span-5 bg-[#121417] text-[#FBF9F5] p-6 sm:p-8 rounded-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-[11px] font-['IBM_Plex_Mono',monospace] uppercase text-[#E4C158] tracking-wider">
                    ESTIMATED ANNUAL RETAINER
                  </span>
                  <div className="font-['Fraunces',Georgia,serif] text-4xl text-white mt-2">
                    {formatINR(calculateCustomEstimate())}
                    <span className="text-sm font-normal text-white/50"> / year</span>
                  </div>
                  <p className="text-xs text-white/60 mt-3 leading-relaxed">
                    Includes dedicated partner desk, monthly reconciliation, UDIN certification, and year-round direct tax consultation.
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-white/75 font-['IBM_Plex_Mono',monospace]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E4C158]" /> Zero surprise billing
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E4C158]" /> Direct partner phone hotline
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E4C158]" /> Scrutiny notice defence included
                  </div>
                </div>

                <a
                  href="#booking"
                  className="w-full text-center font-['IBM_Plex_Mono',monospace] text-xs uppercase bg-[#C9A227] text-[#121417] py-3.5 rounded-sm font-bold hover:bg-[#E4C158] transition-all"
                >
                  Schedule Retainer Consultation
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
