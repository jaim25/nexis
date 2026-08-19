'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Layers, Sparkles, CheckCircle, ArrowRight, Clock } from 'lucide-react';

interface AuditHotspot {
  id: string;
  name: string;
  station: string;
  coordinates: { x: number; y: number };
  description: string;
  statutorySafeguard: string;
  turnaround: string;
  video: string;
  protocols: string[];
}

const AUDIT_HOTSPOTS: AuditHotspot[] = [
  {
    id: 'intake',
    name: 'Encrypted Document Vault & Intake Desk',
    station: 'Station 1: Ingestion',
    coordinates: { x: 22, y: 35 },
    description: 'Direct ingestion hub for banking feeds, raw vendor vouchers, sales registers, and Form 26AS records.',
    statutorySafeguard: '256-bit AES encryption · Zero unverified email voucher intake',
    turnaround: '< 4 Hours Intake Verification',
    video: '/videos/clip-1-collection.mp4',
    protocols: ['Automated OCR extraction', 'PAN & GSTIN validity cross-check', 'TDS deduction threshold tagging'],
  },
  {
    id: 'recon',
    name: 'GSTR-2B & Invoice Interlock Terminal',
    station: 'Station 2: Reconciliation',
    coordinates: { x: 48, y: 55 },
    description: 'Automated matching matrix comparing your purchase register line-by-line against GSTN supplier filings.',
    statutorySafeguard: 'Rule 37A 180-day reversal protection · 100% matched ITC lock',
    turnaround: 'Continuous Monthly Sync',
    video: '/videos/clip-2-reconciliation.mp4',
    protocols: ['Supplier GSTR-1 filing status check', 'Invoice number and date normalization', 'Automated discrepancy follow-up dispatch'],
  },
  {
    id: 'audit',
    name: 'Senior Partner Audit & Scrutiny Chamber',
    station: 'Station 3: Review Desk',
    coordinates: { x: 74, y: 30 },
    description: 'Dual-partner inspection of 44AB Tax Audit limits, MSME Section 43B(h) terms, transfer pricing, and depreciation.',
    statutorySafeguard: 'Peer-reviewed ICAI compliance standards',
    turnaround: '48-Hour Partner Inspection SLA',
    video: '/videos/clip-3-seal.mp4',
    protocols: ['Independent audit sampling', 'Ratio & gross profit variation analysis', 'Related-party transaction disclosure'],
  },
  {
    id: 'udin',
    name: 'ICAI UDIN & Cryptographic DSC Station',
    station: 'Station 4: Statutory Seal',
    coordinates: { x: 65, y: 75 },
    description: 'Final audit report certification, Unique Document Identification Number (UDIN) generation, and Class-3 DSC sign-off.',
    statutorySafeguard: 'Immutable legal certification recognized by banks & regulators',
    turnaround: 'Instant Verification',
    video: '/videos/clip-3-seal.mp4',
    protocols: ['ICAI portal API token handshake', 'Cryptographic partner certificate binding', 'Audit report hash generation'],
  },
  {
    id: 'dispatch',
    name: 'Direct Government Portal Gateway',
    station: 'Station 5: Submission',
    coordinates: { x: 35, y: 80 },
    description: 'High-availability direct API filing pipelines into Income Tax Department, GSTN, MCA V3, and DGFT portals.',
    statutorySafeguard: 'Automated retry queues · Zero deadline bottleneck risk',
    turnaround: '< 2 Seconds Portal ACK',
    video: '/videos/clip-4-submission.mp4',
    protocols: ['JSON schema pre-validation', 'Direct portal handshake', 'Instant ITR-V & ARN archival into client vault'],
  },
];

export default function AuditTour() {
  const [selectedHotspot, setSelectedHotspot] = useState<AuditHotspot>(AUDIT_HOTSPOTS[1]);
  const [activeStation, setActiveStation] = useState<string>('all');

  const filteredHotspots = AUDIT_HOTSPOTS.filter(
    (h) => activeStation === 'all' || h.station.toLowerCase().includes(activeStation.toLowerCase())
  );

  return (
    <section className="w-full bg-[#121417] text-[#FBF9F5] py-24 px-5 md:px-8 border-b border-[rgba(251,249,245,0.14)]" id="tour">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#C9A227]/20 text-[#E4C158] px-4 py-1.5 rounded-full text-xs font-['IBM_Plex_Mono',monospace] uppercase tracking-wider mb-4 border border-[#C9A227]/30">
            <Sparkles className="w-3.5 h-3.5" />
            PRACTICE INFRASTRUCTURE
          </div>
          <h2 className="text-3xl md:text-5xl font-['Fraunces',Georgia,serif] font-normal tracking-tight mb-4 text-white">
            Our Audit &amp; Compliance Stations
          </h2>
          <p className="text-[#FBF9F5]/70 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Click the glowing interactive pins on our blueprint map below to explore our document encryption vault, reconciliation terminal, partner review chamber, and direct government gateway.
          </p>
        </div>

        {/* Station Filter Controls (from GY hospital-tour pattern) */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Stations' },
            { id: 'ingestion', label: 'Station 1: Ingestion' },
            { id: 'reconciliation', label: 'Station 2: Reconciliation' },
            { id: 'review', label: 'Station 3: Review Desk' },
            { id: 'seal', label: 'Station 4: Statutory Seal' },
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setActiveStation(st.id)}
              className={`py-2 px-4 rounded-sm text-xs font-['IBM_Plex_Mono',monospace] uppercase transition-all border ${
                activeStation === st.id
                  ? 'bg-[#C9A227] border-[#C9A227] text-[#121417] font-bold shadow-md'
                  : 'bg-white/5 border-white/10 text-white/70 hover:border-white/30 hover:text-white'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        {/* Interactive Tour Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Architectural Blueprint Blueprint Vector Stage Map */}
          <div className="lg:col-span-7 bg-[#191C21] border border-white/10 rounded-sm p-6 min-h-[420px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(201,162,39,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(201,162,39,0.03)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

            <div className="flex justify-between items-center relative z-10">
              <span className="font-['IBM_Plex_Mono',monospace] text-[11px] text-white/40 uppercase tracking-widest flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#C9A227]" />
                FIRM BLUEPRINT &amp; WORKFLOW
              </span>
              <span className="font-['IBM_Plex_Mono',monospace] text-[10px] text-[#E4C158] bg-[#C9A227]/20 px-2.5 py-1 rounded-sm border border-[#C9A227]/30 font-semibold">
                ACTIVE AUDIT MATRIX
              </span>
            </div>

            {/* Immersive Blueprint SVG Map */}
            <div className="my-6 aspect-[16/10] relative rounded-sm bg-[#121417]/80 border border-white/10 flex items-center justify-center p-4">
              <svg className="w-full h-full opacity-30 absolute pointer-events-none" viewBox="0 0 400 250">
                <rect x="20" y="20" width="360" height="210" rx="4" fill="none" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="6,6" />
                <path d="M 130 20 L 130 230 M 270 20 L 270 230 M 20 110 L 380 110" fill="none" stroke="#C9A227" strokeWidth="1" />
                <circle cx="200" cy="125" r="65" fill="none" stroke="#E4C158" strokeWidth="1.5" strokeDasharray="3,3" />
                <circle cx="200" cy="125" r="95" fill="none" stroke="#E4C158" strokeWidth="0.75" strokeDasharray="2,4" />
              </svg>

              {/* Glowing Interactive Hotspot Pins */}
              {filteredHotspots.map((hotspot) => {
                const isActive = selectedHotspot.id === hotspot.id;

                return (
                  <button
                    key={hotspot.id}
                    onClick={() => setSelectedHotspot(hotspot)}
                    className="absolute z-20 group focus:outline-none transition-transform hover:scale-110"
                    style={{ left: `${hotspot.coordinates.x}%`, top: `${hotspot.coordinates.y}%` }}
                  >
                    <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
                      <span
                        className={`absolute w-8 h-8 rounded-full animate-ping opacity-60 ${
                          isActive ? 'bg-[#E4C158]' : 'bg-[#C9A227]'
                        }`}
                      />
                      <span
                        className={`relative w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all shadow-lg ${
                          isActive
                            ? 'bg-[#E4C158] border-white text-black scale-110'
                            : 'bg-[#121417] border-[#C9A227] text-[#E4C158]'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </span>

                      {/* Floating Hotspot Tag */}
                      <span
                        className={`absolute top-8 whitespace-nowrap px-2 py-0.5 rounded text-[10px] font-['IBM_Plex_Mono',monospace] font-bold shadow-lg transition-all ${
                          isActive
                            ? 'bg-[#C9A227] text-[#121417] opacity-100'
                            : 'bg-[#121417]/90 text-white/80 border border-white/10 opacity-70 group-hover:opacity-100'
                        }`}
                      >
                        {hotspot.name.split('&')[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between items-center text-[11px] font-['IBM_Plex_Mono',monospace] text-white/40 border-t border-white/10 pt-3 relative z-10">
              <span>5 Verification Stages</span>
              <span>ICAI Peer Reviewed Framework</span>
            </div>
          </div>

          {/* Hotspot Inspector & Video Stage Panel */}
          <div className="lg:col-span-5 bg-[#191C21] border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between relative shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedHotspot.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-['IBM_Plex_Mono',monospace] text-xs font-bold uppercase text-[#E4C158]">
                      {selectedHotspot.station}
                    </span>
                    <span className="text-[11px] font-mono text-white/40 flex items-center gap-1">
                      <Clock size={12} className="text-[#C9A227]" /> {selectedHotspot.turnaround}
                    </span>
                  </div>

                  <h3 className="font-['Fraunces',Georgia,serif] text-2xl text-white font-normal">
                    {selectedHotspot.name}
                  </h3>
                  <p className="text-xs text-[#FBF9F5]/70 mt-2 leading-relaxed">
                    {selectedHotspot.description}
                  </p>
                </div>

                {/* Hotspot Video Preview */}
                <div className="relative aspect-[16/9] rounded-sm overflow-hidden bg-black border border-white/10 shadow-lg">
                  <video
                    key={selectedHotspot.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={selectedHotspot.video} type="video/mp4" />
                  </video>
                  <div className="absolute bottom-2 left-2 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-['IBM_Plex_Mono',monospace] text-[#E4C158] border border-white/10">
                    LIVE STATION VIEW
                  </div>
                </div>

                {/* Protocols list */}
                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-['IBM_Plex_Mono',monospace] uppercase text-white/50 font-bold">
                    Statutory Protocols:
                  </div>
                  {selectedHotspot.protocols.map((p, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-white/80">
                      <CheckCircle className="w-3.5 h-3.5 text-[#C9A227] shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-white/5 rounded-sm border border-white/10 text-xs">
                  <span className="text-[#E4C158] font-mono font-bold block mb-0.5">Statutory Safeguard:</span>
                  <span className="text-white/70">{selectedHotspot.statutorySafeguard}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 border-t border-white/10">
              <a
                href="#booking"
                className="w-full text-center font-['IBM_Plex_Mono',monospace] text-xs uppercase bg-[#C9A227] text-[#121417] py-3 rounded-sm font-bold hover:bg-[#E4C158] transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Consult Our Audit Team</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
