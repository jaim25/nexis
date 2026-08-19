'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '@/lib/blog';

const categories = ['All', 'Guide', 'Regulatory', 'Explainer'] as const;

const categoryColor: Record<string, string> = {
  Guide: 'bg-vivid-pink/10 text-vivid-pink border-vivid-pink/20',
  Regulatory: 'bg-royal-blue/10 text-royal-blue border-royal-blue/20',
  Explainer: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function BlogIndex() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All');

  const posts = useMemo(
    () =>
      blogPosts
        .filter((p) => category === 'All' || p.category === category)
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date)),
    [category]
  );

  return (
    <div className="pt-28 pb-20 min-h-screen bg-brand-50">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <div className="mb-10">
          <div className="text-xs font-bold uppercase tracking-widest text-vivid-pink mb-4">Blog</div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 mb-4">
            Tax and compliance, explained without the jargon
          </h1>
          <p className="text-gray-600 max-w-xl">
            Guides, regulatory explainers, and practical checklists written by our team — the same things we end up explaining on client calls, written down once.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                category === c ? 'bg-vivid-pink text-white' : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-6">
              <div className="sm:w-32 flex-shrink-0 text-xs text-gray-400 font-medium">
                {new Date(post.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                <div className="sm:mt-1.5">{post.readMins} min read</div>
              </div>
              <div className="flex-1 min-w-0">
                <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[0.65rem] font-bold border ${categoryColor[post.category]}`}>
                  {post.category}
                </span>
                <h2 className="font-serif font-bold text-lg md:text-xl text-navy-900 group-hover:text-vivid-pink transition-colors mb-1.5">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{post.excerpt}</p>
              </div>
              <ArrowRight size={18} className="hidden sm:block text-gray-300 group-hover:text-vivid-pink group-hover:translate-x-1 transition-all flex-shrink-0" />
            </Link>
          ))}
          {posts.length === 0 && <div className="py-12 text-center text-gray-500">No {category} posts yet.</div>}
        </div>
      </div>
    </div>
  );
}
