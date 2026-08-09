import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C9A84C" strokeWidth="1"></path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)"></rect>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-un-blue to-max-purple">
                <span className="font-serif font-bold text-sm text-white">AMA</span>
              </div>
              <div className="leading-tight">
                <div className="font-serif font-bold text-lg text-white">Agrawal Mathur</div>
                <div className="font-sans text-[0.65rem] text-pastel-pink tracking-[0.12em] uppercase">
                  & Associates
                </div>
              </div>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Delivering precise, ethical, and client-centric financial advisory services across Uttarakhand and Pan-India since 2009.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Firm', 'Our Services', 'Testimonials', 'Blog & Insights', 'Contact Us'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-gray-400 hover:text-carolina transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-carolina/50"></span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {['Income Tax Filing', 'GST Registration', 'Company Formation', 'Statutory Audits', 'Tax Planning', 'Startup Advisory'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-gray-400 hover:text-carolina transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-carolina/50"></span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-lg mb-6">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={18} className="text-carolina flex-shrink-0 mt-0.5" />
                <span>123 Finance Hub, Civil Lines,<br/>Roorkee, Uttarakhand 247667</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={18} className="text-carolina flex-shrink-0" />
                <span>+91 755 429 3273</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={18} className="text-carolina flex-shrink-0" />
                <span>contact@agrawalmathur.com</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Clock size={18} className="text-carolina flex-shrink-0" />
                <span>Mon - Sat: 10:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Agrawal Mathur & Associates. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-gray-500 hover:text-brand-400">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-brand-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
