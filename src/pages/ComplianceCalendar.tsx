import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Download, Info } from 'lucide-react';
import { useState } from 'react';

export default function ComplianceCalendar() {
  const [month, setMonth] = useState('December 2025');
  const [category, setCategory] = useState('All Compliances');

  const events = [
    { date: '07', month: 'Dec', tag: 'GST', title: 'GSTR-1', desc: 'Monthly return for outward supplies' },
    { date: '10', month: 'Dec', tag: 'TDS', title: 'TDS Payment', desc: 'Deposit TDS deducted in previous month' },
    { date: '11', month: 'Dec', tag: 'PAYROLL', title: 'ESI Payment', desc: 'Employee State Insurance payment' },
    { date: '15', month: 'Dec', tag: 'PAYROLL', title: 'PF Payment', desc: 'Provident Fund contribution' },
    { date: '20', month: 'Dec', tag: 'GST', title: 'GSTR-3B', desc: 'Summary return for previous month' },
    { date: '31', month: 'Dec', tag: 'TDS', title: 'TDS Return Q2', desc: 'Quarterly TDS statement' },
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen bg-brand-50">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        
        <div className="text-center mb-12">
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-blue-100 text-blue-700">
            Compliance Calendar
          </span>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 mb-4">
            Annual Compliance Calendar FY 2025-26
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay on top of all your compliance obligations with our comprehensive calendar.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-600 mb-2">Select Month</label>
            <select 
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option>November 2025</option>
              <option>December 2025</option>
              <option>January 2026</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-600 mb-2">Filter by Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option>All Compliances</option>
              <option>GST</option>
              <option>Income Tax (TDS/TCS)</option>
              <option>Payroll (PF/ESI)</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-md flex items-center justify-center gap-2">
              <Download size={18} /> Download PDF
            </button>
          </div>
        </div>

        {/* Events List */}
        <div className="space-y-4 mb-12">
          {events.map((evt, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={idx}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center gap-4 group hover:shadow-md transition-all"
            >
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-xl flex flex-col items-center justify-center text-white">
                <span className="text-xs font-semibold uppercase opacity-80">{evt.month}</span>
                <span className="text-2xl font-bold leading-none">{evt.date}</span>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-bold text-navy-900 text-lg group-hover:text-blue-600 transition-colors">
                    {evt.title}
                  </h3>
                  <span className="px-2 py-0.5 text-[0.65rem] font-bold rounded bg-blue-50 text-blue-600 border border-blue-100">
                    {evt.tag}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{evt.desc}</p>
                <div className="mt-2 text-xs font-semibold text-blue-500 hover:text-blue-700 cursor-pointer">
                  View Official Guidelines &rarr;
                </div>
              </div>

              <div className="hidden md:block pr-4 text-gray-300 group-hover:text-blue-400 transition-colors">
                <CalendarIcon size={24} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200/50">
          <h4 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <Info size={18} className="text-yellow-600" /> Important Disclaimer
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Due dates are subject to change based on government notifications</li>
            <li>• Some due dates may be extended during holidays or special circumstances</li>
            <li>• Different rules may apply for different types of taxpayers</li>
            <li>• Always verify the latest due dates from official sources (Income Tax, GST, MCA, EPFO, ESIC)</li>
            <li>• Consult with your CA for personalized compliance requirements</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
