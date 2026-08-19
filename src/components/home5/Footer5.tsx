'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MessageCircle, Briefcase, Camera, MapPin, Phone, Mail, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Footer5() {
  const socialLinks = [
    { icon: Globe, href: '#' },
    { icon: MessageCircle, href: '#' },
    { icon: Briefcase, href: '#' },
    { icon: Camera, href: '#' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Team', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  const services = [
    { name: 'Tax Advisory', href: '#' },
    { name: 'GST Compliance', href: '#' },
    { name: 'Company Registration', href: '#' },
    { name: 'Audit', href: '#' },
    { name: 'Wealth Planning', href: '#' },
  ];

  return (
    <footer style={{ backgroundColor: 'var(--color-fg-navy)' }} className="text-white pt-20 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 flex items-center justify-center rounded font-bold text-white text-xl"
                style={{ backgroundColor: 'var(--color-fg-ink)' }}
              >
                A
              </div>
              <span className="fg-display text-xl tracking-wide">Agrawal Mathur & Associates</span>
            </div>
            <p className="text-fg-mute mb-8 font-sans leading-relaxed">
              Empowering businesses with strategic financial insights, tax compliance, and
              comprehensive audit services for over a decade.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-fg-line flex items-center justify-center text-fg-mute transition-colors duration-300 hover:text-white"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = 'var(--color-fg-ink)')
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="fg-display text-xl mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-fg-mute hover:text-white transition-colors font-sans flex items-center group"
                  >
                    <span className="w-0 h-px bg-white mr-0 transition-all duration-300 group-hover:w-3 group-hover:mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="fg-display text-xl mb-6">Our Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map((service, idx) => (
                <li key={idx}>
                  <Link
                    href={service.href}
                    className="text-fg-mute hover:text-white transition-colors font-sans flex items-center group"
                  >
                    <span className="w-0 h-px bg-white mr-0 transition-all duration-300 group-hover:w-3 group-hover:mr-2"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="fg-display text-xl mb-6">Contact</h3>
            <ul className="flex flex-col gap-4 font-sans">
              <li className="flex items-start gap-3 text-fg-mute">
                <MapPin
                  size={20}
                  className="shrink-0 mt-1"
                  style={{ color: 'var(--color-fg-ink)' }}
                />
                <span>Roorkee, Uttarakhand</span>
              </li>
              <li className="flex items-center gap-3 text-fg-mute">
                <Phone size={20} className="shrink-0" style={{ color: 'var(--color-fg-ink)' }} />
                <span>+91-7554293273</span>
              </li>
              <li className="flex items-center gap-3 text-fg-mute">
                <Mail size={20} className="shrink-0" style={{ color: 'var(--color-fg-ink)' }} />
                <span>contact@amassociates.com</span>
              </li>
              <li className="flex items-start gap-3 text-fg-mute">
                <Clock
                  size={20}
                  className="shrink-0 mt-1"
                  style={{ color: 'var(--color-fg-ink)' }}
                />
                <span>
                  Mon - Sat: 9:00 AM - 6:00 PM
                  <br />
                  Sun: Closed
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex justify-center items-center">
          <p className="text-fg-mute text-sm font-sans text-center">
            &copy; 2025 Agrawal Mathur & Associates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
