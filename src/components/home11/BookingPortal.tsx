'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, ArrowRight, Check } from 'lucide-react';

export default function BookingPortal() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState('Statutory & Tax Audit (44AB)');
  const [turnoverBracket, setTurnoverBracket] = useState('₹5 Cr – ₹25 Cr');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="w-full bg-[#121417] text-[#FBF9F5] py-24 px-5 md:px-8 border-b border-[rgba(251,249,245,0.14)]" id="booking">
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#C9A227]/20 text-[#E4C158] px-4 py-1.5 rounded-full text-xs font-['IBM_Plex_Mono',monospace] uppercase tracking-wider mb-4 border border-[#C9A227]/30">
            <Lock className="w-3.5 h-3.5" />
            CONFIDENTIAL ENGAGEMENT PORTAL
          </div>
          <h2 className="text-3xl md:text-5xl font-['Fraunces',Georgia,serif] font-normal tracking-tight mb-4 text-white">
            Schedule a Confidential Partner Review
          </h2>
          <p className="text-[#FBF9F5]/70 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Directly connect with our senior chartered partners. Complete this 60-second review brief to reserve dedicated consultation time.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-[#191C21] border border-white/10 rounded-sm p-6 sm:p-10 shadow-2xl relative">
          {/* Step Progress Bar */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
            {[
              { num: 1, label: '1. Service & Scope' },
              { num: 2, label: '2. Entity Turnover' },
              { num: 3, label: '3. Contact & Schedule' },
            ].map((s) => (
              <button
                key={s.num}
                onClick={() => setStep(s.num as any)}
                className={`flex items-center gap-2 text-xs font-['IBM_Plex_Mono',monospace] uppercase font-bold transition-colors ${
                  step === s.num
                    ? 'text-[#E4C158]'
                    : step > s.num
                    ? 'text-white/80'
                    : 'text-white/30'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    step === s.num
                      ? 'bg-[#C9A227] text-black font-bold'
                      : step > s.num
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-white/5 border border-white/10 text-white/40'
                  }`}
                >
                  {step > s.num ? <Check size={12} /> : s.num}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            ))}
          </div>

          {/* Step 1: Service Area */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h3 className="font-['Fraunces',Georgia,serif] text-xl text-white">Select Primary Advisory Requirement</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Statutory & Tax Audit (44AB)',
                  'GSTR-2B ITC Reconciliation & Filing',
                  'Corporate Direct Tax & Advance Tax',
                  'Income Tax Scrutiny / Notice Defence',
                  'Company Incorporation & MCA Compliance',
                  'Transfer Pricing & International Tax (3CEB)',
                ].map((svc) => (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className={`p-4 rounded-sm border text-left text-xs font-semibold transition-all ${
                      selectedService === svc
                        ? 'bg-[#C9A227]/20 border-[#C9A227] text-[#E4C158]'
                        : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{svc}</span>
                      {selectedService === svc && <CheckCircle2 className="w-4 h-4 text-[#C9A227]" />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-[#C9A227] text-[#121417] px-6 py-2.5 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] font-bold uppercase hover:bg-[#E4C158] flex items-center gap-2"
                >
                  <span>Next: Entity Scale</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Entity Scale */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h3 className="font-['Fraunces',Georgia,serif] text-xl text-white">Select Entity Turnover Bracket</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { bracket: 'Under ₹5 Cr', desc: 'SME / Growing Proprietorship / LLP' },
                  { bracket: '₹5 Cr – ₹25 Cr', desc: 'Mid-Market Pvt Ltd / Regular Tax Audit' },
                  { bracket: '₹25 Cr – ₹100 Cr', desc: 'Corporate Enterprise / High Transaction Volume' },
                  { bracket: '₹100 Cr+', desc: 'Large Enterprise / Multi-State GST & Transfer Pricing' },
                ].map((item) => (
                  <button
                    key={item.bracket}
                    type="button"
                    onClick={() => setTurnoverBracket(item.bracket)}
                    className={`p-4 rounded-sm border text-left transition-all ${
                      turnoverBracket === item.bracket
                        ? 'bg-[#C9A227]/20 border-[#C9A227] text-[#E4C158]'
                        : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-sm font-bold">{item.bracket}</div>
                    <div className="text-[11px] text-white/50 mt-1">{item.desc}</div>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] uppercase text-white/70 hover:text-white"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-[#C9A227] text-[#121417] px-6 py-2.5 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] font-bold uppercase hover:bg-[#E4C158] flex items-center gap-2"
                >
                  <span>Next: Contact Details</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Contact & Booking */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="font-['Fraunces',Georgia,serif] text-2xl text-white">Review Request Confirmed</h3>
                  <p className="text-xs text-[#FBF9F5]/70 max-w-md mx-auto leading-relaxed">
                    Our managing partner has received your consultation brief for <strong className="text-[#E4C158]">{selectedService}</strong> ({turnoverBracket}). You will receive an encrypted meeting link within 2 business hours.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => { setIsSubmitted(false); setStep(1); }}
                      className="text-xs font-['IBM_Plex_Mono',monospace] text-[#E4C158] hover:underline"
                    >
                      Submit another brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm text-xs font-mono text-white/70 flex justify-between">
                    <span>Scope: <strong className="text-[#E4C158]">{selectedService}</strong></span>
                    <span>Scale: <strong className="text-[#E4C158]">{turnoverBracket}</strong></span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ananya Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 px-4 py-2.5 rounded-sm text-xs text-white placeholder-white/30 focus:border-[#C9A227] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1">Entity / Company Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Apex Industrial Works"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 px-4 py-2.5 rounded-sm text-xs text-white placeholder-white/30 focus:border-[#C9A227] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 px-4 py-2.5 rounded-sm text-xs text-white placeholder-white/30 focus:border-[#C9A227] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1">Corporate Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="ananya@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 px-4 py-2.5 rounded-sm text-xs text-white placeholder-white/30 focus:border-[#C9A227] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/70 mb-1">Brief Statutory Context or Pending Deadlines</label>
                    <textarea
                      rows={3}
                      placeholder="Mention any upcoming scrutiny dates, audit targets, or GST reconciliation requirements..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 px-4 py-2.5 rounded-sm text-xs text-white placeholder-white/30 focus:border-[#C9A227] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] uppercase text-white/70 hover:text-white"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="bg-[#C9A227] text-[#121417] px-6 py-3 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] font-bold uppercase hover:bg-[#E4C158] shadow-lg shadow-[#C9A227]/20"
                    >
                      Confirm Confidential Booking
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
