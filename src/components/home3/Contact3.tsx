'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowRight } from 'lucide-react';

const address = '123 Finance Hub, Civil Lines, Roorkee, Uttarakhand 247667';

const methods = [
  {
    icon: Phone,
    label: 'Call Advisor',
    value: '+91 755 429 3273',
    href: 'tel:+917554293273',
  },
  {
    icon: Mail,
    label: 'Send Email',
    value: 'contact@agrawalmathur.com',
    href: 'mailto:contact@agrawalmathur.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp Chat',
    value: 'Direct WhatsApp Line',
    href: 'https://wa.me/917554293273',
  },
  {
    icon: MapPin,
    label: 'Visit Office',
    value: 'Civil Lines, Roorkee',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  },
];

export default function Contact3() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-ws-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="rounded-3xl overflow-hidden relative bg-ws-forest p-8 sm:p-12 md:p-16 border-4 border-ws-lime elev-3 text-white">
          <div className="relative grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="text-xs font-extrabold uppercase tracking-[0.25em] text-ws-forest mb-3">
                GET IN TOUCH WITH US
              </div>
              <h2 className="ws-display text-3xl sm:text-5xl text-white leading-tight mb-6">
                Schedule a consultation
              </h2>
              <p className="text-ws-pale text-sm sm:text-base leading-relaxed mb-8">
                Speak directly with our senior Chartered Accountants to discuss your tax
                optimization, GST compliance, or corporate restructuring.
              </p>

              <div className="space-y-3 text-sm text-ws-pale">
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-ws-forest flex-shrink-0" />
                  <span>Mon &ndash; Sat: 10:00 AM &ndash; 6:00 PM</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-ws-forest flex-shrink-0 mt-0.5" />
                  <span>{address}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Contact Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-6 grid sm:grid-cols-2 gap-4"
            >
              {methods.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target={m.href.startsWith('http') ? '_blank' : undefined}
                  rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="bg-white/5 border border-ws-pale/20 hover:border-ws-lime hover:bg-white/10 rounded-2xl p-5 transition-all flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-ws-lime flex items-center justify-center text-ws-ink font-bold elev-1">
                      <m.icon size={20} />
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-ws-forest group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-ws-forest mb-1">
                      {m.label}
                    </div>
                    <div className="text-sm font-bold text-white">{m.value}</div>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
