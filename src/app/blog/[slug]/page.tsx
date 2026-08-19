import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { blogPosts, getPostBySlug } from '@/lib/blog';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: `${post.title} | Agrawal Mathur & Associates`, description: post.excerpt };
}

const categoryColor: Record<string, string> = {
  Guide: 'bg-vivid-pink/10 text-vivid-pink border-vivid-pink/20',
  Regulatory: 'bg-royal-blue/10 text-royal-blue border-royal-blue/20',
  Explainer: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="pt-28 pb-20 min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-5 md:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-vivid-pink transition-colors mb-8">
          <ArrowLeft size={15} /> All articles
        </Link>

        <span className={`inline-block mb-4 px-2.5 py-1 rounded text-xs font-bold border ${categoryColor[post.category]}`}>
          {post.category}
        </span>

        <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 leading-tight mb-4 text-balance">{post.title}</h1>

        <div className="flex items-center gap-3 text-sm text-gray-400 mb-10">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
          </time>
          <span>&middot;</span>
          <span>{post.readMins} min read</span>
        </div>

        <p className="text-lg text-gray-600 leading-relaxed mb-10 pb-10 border-b border-gray-100">{post.excerpt}</p>

        <div className="space-y-6">
          {post.content.map((block, i) => (
            <div key={i}>
              {block.h && <h2 className="font-serif font-bold text-xl text-navy-900 mb-3 mt-2">{block.h}</h2>}
              {block.p && <p className="text-base text-gray-700 leading-relaxed">{block.p}</p>}
              {block.ul && (
                <ul className="space-y-2 mt-2">
                  {block.ul.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-vivid-pink flex-shrink-0 mt-2.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 bg-brand-50 rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-serif font-bold text-lg text-navy-900 mb-1">Have a question about your own numbers?</h3>
            <p className="text-sm text-gray-500">Talk to our team, or run the numbers yourself first.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link href="/calculators" className="px-4 py-2.5 bg-white border border-gray-200 text-navy-900 text-sm font-semibold rounded-lg hover:border-gray-300 transition-colors">
              Calculators
            </Link>
            <a href="/#contact" className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-br from-vivid-pink to-rose-pink text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-vivid-pink/25 transition-all">
              Contact us <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
