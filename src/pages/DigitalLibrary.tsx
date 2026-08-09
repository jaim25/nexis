import { motion } from 'framer-motion';
import { Search, Download, ExternalLink, FileText, Filter } from 'lucide-react';
import { useState } from 'react';

export default function DigitalLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const documents = [
    { id: 1, title: 'Income Tax Act, 1961 (Updated 2024)', category: 'Direct Tax', type: 'ACT', size: '1.4 MB', date: '15 Jan 2024' },
    { id: 2, title: 'Income Tax Rules, 1962', category: 'Direct Tax', type: 'RULES', size: '2.1 MB', date: '01 Feb 2024' },
    { id: 3, title: 'Central Goods and Services Tax Act, 2017', category: 'Indirect Tax', type: 'ACT', size: '1.1 MB', date: '10 Nov 2023' },
    { id: 4, title: 'CGST Rules, 2017', category: 'Indirect Tax', type: 'RULES', size: '3.2 MB', date: '25 Dec 2023' },
    { id: 5, title: 'Companies Act, 2013 (Amended)', category: 'Corporate Law', type: 'ACT', size: '4.5 MB', date: '05 Mar 2024' },
    { id: 6, title: 'Companies Rules & Forms', category: 'Corporate Law', type: 'RULES', size: '2.8 MB', date: '12 Mar 2024' },
    { id: 7, title: 'Insolvency and Bankruptcy Code, 2016', category: 'Corporate Law', type: 'CODE', size: '1.9 MB', date: '20 Jan 2024' },
    { id: 8, title: 'FEMA Act & Regulations', category: 'Other Laws', type: 'ACT', size: '1.5 MB', date: '18 Feb 2024' },
  ];

  const filteredDocs = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    doc.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-28 pb-20 min-h-screen bg-brand-50">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        
        <div className="text-center mb-12">
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-blue-100 text-blue-700">
            Digital Library
          </span>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 mb-4">
            Comprehensive Act & Rule Library
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Access the latest Acts, Rules, Accounting Standards, and recent case laws - all auto-updated for our office reference.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by act, chapter, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 outline-none transition-all"
            />
          </div>
          <div className="relative md:w-64">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-brand-400 outline-none appearance-none cursor-pointer">
              <option value="">All Categories</option>
              <option value="direct">Direct Tax</option>
              <option value="indirect">Indirect Tax</option>
              <option value="corporate">Corporate Law</option>
            </select>
          </div>
        </div>

        {/* Document List */}
        <div className="space-y-4">
          {filteredDocs.map((doc, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={doc.id} 
              className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 text-blue-600">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-navy-900 group-hover:text-brand-500 transition-colors">
                    {doc.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 font-medium flex-wrap">
                    <span className="px-2 py-1 bg-gray-100 rounded-md text-gray-600">{doc.category}</span>
                    <span className="px-2 py-1 bg-green-50 text-green-700 rounded-md border border-green-200">{doc.type}</span>
                    <span>PDF • {doc.size}</span>
                    <span>Last Updated: {doc.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 sm:w-auto w-full">
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors">
                  <ExternalLink size={16} /> Read Online
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 text-sm font-semibold rounded-lg transition-colors">
                  <Download size={16} /> Download
                </button>
              </div>
            </motion.div>
          ))}
          {filteredDocs.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No documents found matching "{searchTerm}"
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
