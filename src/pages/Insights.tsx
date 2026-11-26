import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Search, ArrowRight, BookOpen, ShieldCheck, Sparkles, Calendar } from 'lucide-react';
import { BRAND } from '@/config/site';
import SEO from '@/components/common/SEO';
import FeaturedHomeCompanions from '@/components/common/FeaturedHomeCompanions';
import { getBlogVisual } from '@/config/routeVisuals';
import { BlogPost } from '@/types';
import { getLiveBlogs, getBacklinkStats, getPublishingMetrics } from '@/services/autoPublishEngine';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

const INSIGHTS_FAQS = [
  {
    question: 'What topics do Escorts Hub Noida city guides cover?',
    answer: 'Every editorial article covers verified Noida sector safety tips, 5-star hotel check-in rules, transparent tariffs, and Cash on Delivery booking standards.'
  },
  {
    question: 'How do I verify an escort photo before booking in Noida?',
    answer: 'Contact +91 8218125815 on WhatsApp for real-time catalog previews and pay only cash inside your suite after meeting in person.'
  }
];

/**
 * Live Blog Posts Sourced Dynamically from the Automated Publishing Engine
 * - 10 Blogs Live Immediately Today (November 15, 2026)
 * - 120 Blogs Auto-Published: 2x Daily at 6:00 AM & 7:00 PM for 60 Days
 * - Sorted Descending: 1st Blog is always the newest/latest published article
 */
export const BLOG_POSTS: BlogPost[] = getLiveBlogs();

export const Insights: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Dynamic live blogs list (auto-sorted newest first)
  const livePosts = useMemo(() => getLiveBlogs(), []);
  const backlinkStats = useMemo(() => getBacklinkStats(), []);

  // Extract categories dynamically
  const categories = useMemo(() => {
    return Array.from(new Set(livePosts.map((post) => post.category)));
  }, [livePosts]);

  // Search & category filter
  const filteredPosts = useMemo(() => {
    return livePosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (post.tag && post.tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [livePosts, searchTerm, selectedCategory]);

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] pb-24">
      <SEO
        title="Call Girl Noida & Escorts Service Noida Guides | Escorts Hub"
        description="Daily verified city guides on call girl noida, escorts service noida, 5-star hotel outcalls, safety protocols, and direct cash booking across Noida & NCR."
        schema={buildFullPageSchema({
          pagePath: '/blog/',
          pageName: 'Call Girl Noida & Escorts Service Noida Guides',
          pageDescription: 'Daily verified city guides on call girl noida, escorts service noida, 5-star hotel outcalls, and direct cash booking across Noida & NCR.',
          pageType: 'CollectionPage',
          serviceName: 'Noida VIP Escorts City Guides',
          serviceDescription: 'Verified Noida hospitality and discreet hotel outcall articles updated twice daily.',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Blog Guides', path: '/blog/' },
          ],
          faqs: INSIGHTS_FAQS,
        })}
      />

      {/* Hero Header */}
      <div className="pt-4 pb-6 px-3 sm:px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-amber-500/20 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-wider mb-2 shadow-inner">
            <BookOpen size={13} className="text-amber-400" /> VIP Journal &amp; City Guides
          </span>
          <h1 className="text-2xl sm:text-5xl font-black mb-2 leading-tight tracking-tight">
            Call Girl Noida &amp; <span className="text-amber-400">Escorts Service Noida</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Safe hotel outcall guides, anti-scam warnings &amp; sector updates ({livePosts.length} Articles).
          </p>
        </div>
      </div>

      <FeaturedHomeCompanions
        placement="top"
        title="Featured Noida Girls Ready Today"
        subtitle="Browse real-photo companions right here before exploring our latest Noida hotel guides."
      />

      <div className="container mx-auto px-3 sm:px-6 py-5 sm:py-8 max-w-7xl">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search guides, hotels, or sectors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                selectedCategory === null
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              All Articles ({livePosts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Post Grid (Sorted Newest First) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, idx) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between group"
            >
              <div>
                <Link to={`/blog/${post.slug}/`} className="block aspect-[16/10] bg-slate-100 overflow-hidden relative">
                  <img
                    src={getBlogVisual(post.slug, post.image)}
                    alt={post.title}
                    width={480}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  {idx === 0 && (
                    <span className="absolute top-2.5 right-2.5 text-[9px] font-black uppercase tracking-wider bg-rose-600 text-white px-2 py-0.5 rounded-full shadow-sm">
                      Latest
                    </span>
                  )}
                </Link>
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10px] font-black tracking-widest text-amber-900 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-full uppercase">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-sm sm:text-base font-black text-slate-900 mb-2 group-hover:text-amber-700 transition-colors line-clamp-2">
                    <Link to={`/blog/${post.slug}/`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                  <Calendar size={12} className="text-slate-400" /> {post.date}
                </span>
                <Link to={`/blog/${post.slug}/`} className="flex items-center gap-1 hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Visibly Rendered FAQs */}
        <section className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-black text-slate-900 mb-4">Quick City Guide FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INSIGHTS_FAQS.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <h3 className="text-xs sm:text-sm font-black text-slate-900 mb-1.5">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Insights;
