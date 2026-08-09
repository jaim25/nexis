import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const stats = [
    { value: '500+', label: 'Clients Served' },
    { value: '15+', label: 'Years Experience' },
    { value: '12', label: 'Service Areas' },
    { value: '100%', label: 'Compliance Rate' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden mesh-bg">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#C9A84C" strokeWidth="1"></path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"></rect>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-32 pb-20 md:py-40 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-block mb-5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-vivid-pink/15 text-electric-cyan border border-vivid-pink/30">
            Roorkee · Uttarakhand · Pan-India
          </div>
          
          <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.15] tracking-tight mb-6">
            Trusted Chartered Accounting <span className="text-electric-cyan italic font-light">&amp; Financial</span> Advisory Services
          </h1>
          
          <p className="text-base md:text-lg leading-relaxed max-w-xl text-white/70 mb-10">
            Agrawal Mathur & Associates delivers precise, ethical, and client-centric financial advisory — from tax planning and GST compliance to business incorporation and audits — built on a foundation of trust and expertise.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-7 py-3.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:shadow-[0_4px_20px_rgba(255,29,88,0.45)] hover:-translate-y-1 flex items-center gap-2 bg-gradient-to-br from-vivid-pink to-rose-pink text-white shadow-lg">
              Book Consultation <ArrowRight size={16} />
            </button>
            <button className="px-7 py-3.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 flex items-center gap-2 bg-white/5 text-white border border-white/20 backdrop-blur-md">
              Contact Us
            </button>
          </div>
          
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
              >
                <div className="font-serif font-bold text-2xl text-vivid-pink">{stat.value}</div>
                <div className="font-sans text-[0.65rem] text-white/50 uppercase tracking-widest mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative rounded-2xl overflow-hidden glass-card">
            <img 
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80" 
              alt="Professional CA office and financial consulting" 
              className="w-full h-96 object-cover opacity-80 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-vivid-pink to-rose-pink text-white">
                  <CheckCircle2 size={24} className="text-white" />
                </div>
                <div>
                  <div className="font-serif font-semibold text-white text-lg">Agrawal Mathur & Associates</div>
                  <div className="font-sans text-sm text-white/60">Chartered Accountants · Est. 2009</div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                {['Tax Advisory', 'GST Expert', 'Audit Ready'].map((tag, i) => (
                  <div key={i} className="px-3 py-2 rounded-lg text-center text-xs font-medium bg-electric-cyan/20 text-pastel-yellow border border-electric-cyan/30 backdrop-blur-md">
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Floating badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-6 -top-6 bg-white rounded-2xl p-4 shadow-2xl z-10 hidden xl:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
                ✓
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Govt. Registered</div>
                <div className="text-sm font-bold text-navy-900">Certified CA</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <div className="font-sans text-[0.65rem] text-brand-400 tracking-[0.15em] uppercase">Scroll</div>
        <motion.div 
          animate={{ height: ['1rem', '2rem', '1rem'] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1.5px] bg-gradient-to-b from-brand-400 to-transparent"
        ></motion.div>
      </div>
    </section>
  );
}
