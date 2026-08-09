import { motion } from 'framer-motion';
import { FileText, Layers, Building, Briefcase, Globe, BookOpen, Shield, Calculator, TrendingUp, BarChart, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    { icon: <FileText />, title: "Income Tax Return", desc: "Accurate and timely ITR filing for individuals, HUFs, and businesses. We ensure maximum deductions and full compliance with the latest tax laws." },
    { icon: <Layers />, title: "GST Registration & Filing", desc: "Hassle-free GST registration and monthly/quarterly return filing. Stay compliant and avoid penalties with our expert GST advisory." },
    { icon: <Building />, title: "Company Registration", desc: "End-to-end incorporation of Private Limited, Public Limited, and Section 8 companies with MCA compliance handled entirely by our team." },
    { icon: <Briefcase />, title: "LLP Registration", desc: "Seamless Limited Liability Partnership formation with customized LLP agreements, partner capital structuring, and post-registration support." },
    { icon: <Globe />, title: "ROC Compliance", desc: "Timely filing of annual returns, board resolutions, and statutory registers to keep your company in good standing with the Registrar of Companies." },
    { icon: <BookOpen />, title: "Accounting & Bookkeeping", desc: "Systematic and accurate books of accounts maintained on cloud or desktop software, providing real-time financial visibility for your business." },
    { icon: <Shield />, title: "Audit & Assurance", desc: "Statutory, internal, and tax audits conducted with rigorous methodology to provide stakeholders with credible financial assurance." },
    { icon: <Calculator />, title: "Tax Planning", desc: "Proactive, legally sound tax planning strategies tailored to minimize your tax burden while maximizing wealth creation." },
    { icon: <TrendingUp />, title: "Business Advisory", desc: "Strategic business consulting covering financial restructuring, regulatory navigation, and growth planning for SMEs and startups." },
    { icon: <BarChart />, title: "Financial Consulting", desc: "In-depth financial analysis, budgeting, cash-flow management, and investment advisory to strengthen your financial position." },
    { icon: <Zap />, title: "Startup Registration", desc: "Complete startup ecosystem support — DPIIT recognition, Startup India registration, funding advisory, and ongoing compliance." },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-brand-50 relative">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-block mb-4 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-vivid-pink/10 text-vivid-pink">
            What We Offer
          </span>
          <h2 className="font-serif font-bold text-3xl md:text-5xl text-navy-900 leading-tight mb-6">
            Comprehensive Financial &amp; Compliance <span className="text-vivid-pink italic">Services</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-vivid-pink to-rose-pink rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 leading-relaxed">
            From day-one incorporation to mature corporate governance, our practice areas cover every financial touchpoint your business will ever encounter.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((svc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:border-vivid-pink/30 transition-all duration-300 group cursor-pointer flex flex-col"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-vivid-pink/10 text-vivid-pink group-hover:bg-gradient-to-br group-hover:from-vivid-pink group-hover:to-rose-pink group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-vivid-pink/30 transition-all duration-300 [&>svg]:w-6 [&>svg]:h-6 [&>svg]:stroke-[2px]">
                {svc.icon}
              </div>
              <h3 className="font-serif font-bold text-xl text-navy-900 mb-3 group-hover:text-vivid-pink transition-colors">
                {svc.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed flex-1">
                {svc.desc}
              </p>
              
              <div className="mt-6 flex items-center gap-2 text-sm font-bold text-vivid-pink group-hover:text-rose-pink opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                Explore Service &rarr;
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
