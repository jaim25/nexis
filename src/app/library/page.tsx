'use client';

import { motion } from 'framer-motion';
import { Search, Download, ExternalLink, FileText, Star } from 'lucide-react';
import { useMemo, useState } from 'react';

const documents = [
  { id: 1, title: 'Income Tax Act, 1961 (Updated 2024)', category: 'Direct Tax', type: 'ACT', size: '1.4 MB', date: '15 Jan 2024', featured: true },
  { id: 2, title: 'Income Tax Rules, 1962', category: 'Direct Tax', type: 'RULES', size: '2.1 MB', date: '01 Feb 2024' },
  { id: 3, title: 'Central Goods and Services Tax Act, 2017', category: 'Indirect Tax', type: 'ACT', size: '1.1 MB', date: '10 Nov 2023' },
  { id: 4, title: 'CGST Rules, 2017', category: 'Indirect Tax', type: 'RULES', size: '3.2 MB', date: '25 Dec 2023' },
  { id: 5, title: 'Companies Act, 2013 (Amended)', category: 'Corporate Law', type: 'ACT', size: '4.5 MB', date: '05 Mar 2024' },
  { id: 6, title: 'Companies Rules & Forms', category: 'Corporate Law', type: 'RULES', size: '2.8 MB', date: '12 Mar 2024' },
  { id: 7, title: 'Insolvency and Bankruptcy Code, 2016', category: 'Corporate Law', type: 'CODE', size: '1.9 MB', date: '20 Jan 2024' },
  { id: 8, title: 'FEMA Act & Regulations', category: 'Other Laws', type: 'ACT', size: '1.5 MB', date: '18 Feb 2024' },
];

const categories = ['All', 'Direct Tax', 'Indirect Tax', 'Corporate Law', 'Other Laws'];

export default function DigitalLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  const featured = documents.find((d) => d.featured)!;

  const filteredDocs = useMemo(
    () =>
      documents.filter(
        (doc) =>
          !doc.featured &&
          (category === 'All' || doc.category === category) &&
          (doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || doc.category.toLowerCase().includes(searchTerm.toLowerCase()))
      ),
    [searchTerm, category]
  );

  return (
    <div className="pt-28 pb-20 min-h-screen bg-brand-50">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <div className="mb-10">
          <div className="text-xs font-bold uppercase tracking-widest text-royal-blue mb-4">Digital Library</div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 mb-4 max-w-xl">
            Every act and rule our office keeps on hand
          </h1>
          <p className="text-gray-600 max-w-xl">
            Acts, rules, accounting standards, and recent case laws — auto-updated for reference during client work.
          </p>
        </div>

        <a
          href="#"
          className="group flex flex-col sm:flex-row sm:items-center gap-5 bg-navy-900 rounded-2xl p-6 mb-8 hover:bg-navy-950 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-electric-cyan/15 text-electric-cyan flex items-center justify-center flex-shrink-0">
            <FileText size={22} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Star size={12} className="text-pastel-yellow fill-pastel-yellow" />
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-pastel-yellow">Most Referenced</span>
            </div>
            <h2 className="font-serif font-bold text-lg text-white">{featured.title}</h2>
            <p className="text-xs text-white/40 mt-1">{featured.category} &middot; PDF &middot; {featured.size} &middot; Updated {featured.date}</p>
          </div>
          <ExternalLink size={18} className="text-white/40 group-hover:text-electric-cyan transition-colors flex-shrink-0" />
        </a>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by act, chapter, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-vivid-pink focus:ring-2 focus:ring-vivid-pink/20 outline-none transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  category === c ? 'bg-vivid-pink text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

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
                <div className="w-10 h-10 rounded-lg bg-royal-blue/10 flex items-center justify-center flex-shrink-0 text-royal-blue">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-navy-900 group-hover:text-vivid-pink transition-colors">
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
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-br from-vivid-pink to-rose-pink hover:shadow-lg hover:shadow-vivid-pink/25 text-white text-sm font-semibold rounded-lg transition-all">
                  <ExternalLink size={16} /> Read Online
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border-2 border-royal-blue text-royal-blue hover:bg-royal-blue/5 text-sm font-semibold rounded-lg transition-colors">
                  <Download size={16} /> Download
                </button>
              </div>
            </motion.div>
          ))}
          {filteredDocs.length === 0 && (
            <div className="text-center py-12 text-gray-500">No documents found matching &quot;{searchTerm}&quot;</div>
          )}
        </div>
      </div>
    </div>
  );
}
