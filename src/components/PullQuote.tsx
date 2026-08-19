export default function PullQuote() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
        <span className="sp-display text-6xl md:text-7xl text-sp-primary/20 leading-none select-none">
          &ldquo;
        </span>
        <blockquote className="sp-display text-2xl md:text-4xl text-sp-ink leading-snug -mt-4 md:-mt-6 text-balance">
          We built this practice on a simple idea: your CA should be a phone call away, not a
          quarterly checkbox.
        </blockquote>
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-gray-400">
          &mdash; The Partners, Agrawal Mathur &amp; Associates
        </p>
      </div>
    </section>
  );
}
