import { motion } from 'framer-motion';
import { Bell, Filter, Calendar, ExternalLink } from 'lucide-react';

export default function LatestUpdates() {
  const updates = [
    {
      id: 1,
      category: 'TAX',
      type: 'Circular',
      date: '10 Jan 2025',
      title: 'CBDT issues new circular for TDS on E-commerce transactions',
      desc: 'Clarification on provisions of section 194-O affecting e-commerce operators and multiple compliance procedures.',
      link: '#'
    },
    {
      id: 2,
      category: 'SEBI',
      type: 'Notification',
      date: '07 Jan 2025',
      title: 'SEBI Updates Insider Trading Regulations',
      desc: 'Enhanced disclosure requirements for promoters and key managerial personnel. New deadlines for reporting effective January 2025.',
      link: '#'
    },
    {
      id: 3,
      category: 'TAX',
      type: 'Update',
      date: '02 Jan 2025',
      title: 'Updated Income Tax Slabs for FY 2025-26',
      desc: 'CBDT releases a circular outlining the new regime defaults and conditions for claiming old regime deductions.',
      link: '#'
    },
    {
      id: 4,
      category: 'COMPANY LAW',
      type: 'Alert',
      date: '28 Dec 2024',
      title: 'MCA Mandates ESG Reporting for Large Companies',
      desc: 'Ministry of Corporate Affairs releases new guidelines making BRSR Core mandatory starting FY 2024-25.',
      link: '#'
    },
    {
      id: 5,
      category: 'GST',
      type: 'Press Release',
      date: '20 Dec 2024',
      title: 'GST Council Meeting - Key Decisions',
      desc: 'Rate reductions on essential items, relaxation in return filing for small taxpayers, and clarification on reverse charge mechanism.',
      link: '#'
    }
  ];

  const getCategoryColor = (cat: string) => {
    switch(cat) {
      case 'TAX': return 'bg-red-50 text-red-600 border-red-200';
      case 'GST': return 'bg-green-50 text-green-600 border-green-200';
      case 'SEBI': return 'bg-yellow-50 text-yellow-600 border-yellow-200';
      case 'COMPANY LAW': return 'bg-purple-50 text-purple-600 border-purple-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-brand-50">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        
        <div className="text-center mb-12">
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-brand-200/50 text-brand-700">
            Regulatory Updates
          </span>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 mb-4">
            Stay Informed with Latest Changes
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay informed with the latest changes in tax laws, GST notifications, and regulatory updates directly from official sources.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Feed */}
          <div className="lg:w-2/3 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-sans font-bold text-lg text-navy-900 flex items-center gap-2">
                <Bell size={20} className="text-brand-500" /> Recent Updates (Last 7 Days)
              </h2>
              <button className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-navy-900 transition-colors">
                <Filter size={16} /> Filter
              </button>
            </div>

            {updates.map((update, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={update.id} 
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4">
                  <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                    <Calendar size={12} /> {update.date}
                  </span>
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-2.5 py-1 text-[0.65rem] font-bold tracking-wider rounded-md border ${getCategoryColor(update.category)}`}>
                    {update.category}
                  </span>
                  <span className="px-2.5 py-1 text-[0.65rem] font-bold tracking-wider rounded-md bg-gray-100 text-gray-600">
                    {update.type}
                  </span>
                </div>
                
                <h3 className="font-serif font-bold text-xl text-navy-900 mb-3 group-hover:text-brand-600 transition-colors">
                  {update.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-2xl">
                  {update.desc}
                </p>
                
                <div className="flex items-center gap-3">
                  <a href={update.link} className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-[0_4px_14px_0_rgba(37,99,235,0.39)]">
                    Visit Official Source <ExternalLink size={16} />
                  </a>
                  <button className="px-4 py-2.5 bg-transparent border-2 border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-800 text-sm font-semibold rounded-lg transition-colors">
                    Official Notification 
                  </button>
                </div>
              </motion.div>
            ))}

            <div className="text-center pt-4">
              <button className="px-6 py-3 bg-white border border-gray-200 text-navy-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                Load More Updates
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-serif font-bold text-lg text-navy-900 mb-4 flex items-center gap-2">
                <Bell size={18} className="text-brand-500" /> Quick Notifications
              </h3>
              <div className="space-y-4">
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                  <div className="text-sm font-bold text-navy-900 mb-1">GSTR-9 & 9C Deadline Approaching</div>
                  <div className="text-xs text-gray-600">FY 2023-24 annual return due date is Dec 31, 2024. Penalty applies for late filing.</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <div className="text-sm font-bold text-navy-900 mb-1">Income Tax Audit Due Date</div>
                  <div className="text-xs text-gray-600">Extended due date for filing Tax Audit Report is Nov 15, 2024 for specific cases.</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 shadow-lg text-white">
              <h3 className="font-serif font-bold text-lg mb-6">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-blue-500/50 pb-3">
                  <span className="text-blue-100 text-sm">Active ITR Filings</span>
                  <span className="font-bold">12,500+</span>
                </div>
                <div className="flex justify-between items-center border-b border-blue-500/50 pb-3">
                  <span className="text-blue-100 text-sm">GST Registrations</span>
                  <span className="font-bold">1,400+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100 text-sm">Active Companies</span>
                  <span className="font-bold">750+</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-serif font-bold text-lg text-navy-900 mb-2">Subscribe for Updates</h3>
              <p className="text-xs text-gray-500 mb-4">Get daily compliance alerts directly to your inbox.</p>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl mb-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
              />
              <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-md text-sm">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
