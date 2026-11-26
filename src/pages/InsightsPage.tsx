import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Search, ArrowRight, BookOpen, Calendar, Sparkles } from 'lucide-react';
import { BRAND } from '@/config/site';
import SEO from '@/components/common/SEO';
import FeaturedHomeCompanions from '@/components/common/FeaturedHomeCompanions';
import { getBlogVisual } from '@/config/routeVisuals';
import { getLiveBlogs, getBacklinkStats } from '@/services/autoPublishEngine';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

const BLOG_HUB_FAQS = [
  {
    question: 'How often are new Noida escorts safety & hotel guides published?',
    answer: 'New hyperlocal guides covering Noida sectors, verified hotel check-in rules, and anti-scam advice go live automatically at 6:00 AM and 7:00 PM IST daily.'
  },
  {
    question: 'Do these city guides include Cash on Delivery verification tips?',
    answer: 'Yes. Every Noida city guide explains how to confirm 100% genuine photos on WhatsApp (+91 8218125815) and avoid fake UPI deposit demands.'
  }
];

const InsightsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Dynamic live blogs list (auto-sorted newest first)
  const livePosts = useMemo(() => getLiveBlogs(), []);
  const backlinkStats = useMemo(() => getBacklinkStats(), []);

  // Extract unique categories
  const categories = useMemo(() => {
    return Array.from(new Set(livePosts.map((post) => post.category)));
  }, [livePosts]);

  // Filter posts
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
        title={`Call Girl Noida & Escorts Service Noida City Guides | ${BRAND.name}`}
        description={`Verified daily guides on call girl noida, escorts service noida, 5-star hotel outcalls, and safe booking protocols across Noida & NCR.`}
        schema={buildFullPageSchema({
          pagePath: '/blog/',
          pageName: `Noida Escorts City Guides & Editorial Blog | ${BRAND.name}`,
          pageDescription: 'Verified daily guides on call girl noida, escorts service noida, 5-star hotel outcalls, and safe booking protocols across Noida & NCR.',
          pageType: 'CollectionPage',
          serviceName: 'Noida VIP Hospitality & Companion City Guides',
          serviceDescription: 'Editorial safety reviews, luxury hotel outcall etiquettes, and Noida sector guides updated twice daily.',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Blog & City Guides', path: '/blog/' },
          ],
          faqs: BLOG_HUB_FAQS,
        })}
      />

      {/* Hero Section */}
      <div className="pt-4 pb-6 px-3 sm:px-4 bg-gradient-to-b from-slate-100 to-[#f8fafc] border-b border-slate-200 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-rose-300 bg-rose-50 text-rose-900 text-[10px] sm:text-xs font-black uppercase tracking-wider mb-2 shadow-sm">
            <BookOpen size={13} className="text-rose-600" /> VIP Journal &amp; City Guides
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-2 leading-tight tracking-tight">
            Call Girl Noida &amp; <span className="text-amber-600">Escorts Service Noida</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Hotel outcall advice, Cash on Delivery verification tips &amp; sector guides ({livePosts.length} Articles).
          </p>
        </div>
      </div>

      <FeaturedHomeCompanions
        placement="top"
        title="Verified Noida Companions — Live Photos"
        subtitle="Check verified models right here while reading our hotel & sector guides."
      />

      <div className="container mx-auto px-3 sm:px-6 py-5 sm:py-8 max-w-7xl">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search guides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-full py-2.5 pl-11 pr-5 focus:outline-none focus:border-rose-500 shadow-sm text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === null
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              All Articles ({livePosts.length})
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid (Sorted Newest First) */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}/`}
                className="group flex flex-col bg-white border border-slate-200/90 rounded-2xl overflow-hidden hover:border-rose-400 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                  <img
                    src={getBlogVisual(post.slug, post.image)}
                    alt={post.title}
                    width={480}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  {index === 0 && (
                    <span className="absolute top-2.5 right-2.5 text-[9px] font-black uppercase tracking-wider bg-rose-600 text-white px-2.5 py-0.5 rounded-full shadow">
                      Latest
                    </span>
                  )}
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-1 relative z-10">
                  <div className="flex justify-between items-start mb-2.5">
                    <span className="text-[10px] font-black tracking-widest text-rose-900 uppercase bg-rose-50 border border-rose-300 px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <span className="flex items-center text-[11px] text-slate-400 font-medium">
                      <Clock size={12} className="mr-1" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-2 group-hover:text-rose-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 mb-4 flex-grow leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100 mt-auto">
                    <span className="text-slate-500 font-medium flex items-center gap-1 text-[11px]">
                      <Calendar size={12} className="text-slate-400" />
                      {post.date}
                    </span>
                    <span className="text-rose-600 font-bold flex items-center group-hover:translate-x-1 transition-transform text-xs">
                      Read Guide <ArrowRight size={14} className="ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500 text-sm">No articles found matching your criteria.</p>
          </div>
        )}

        {/* Editorial Journal FAQs (Visibly Rendered in HTML) */}
        <section className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-black text-slate-900 mb-4">About Our Noida Editorial City Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BLOG_HUB_FAQS.map((faq, idx) => (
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

export default InsightsPage;
