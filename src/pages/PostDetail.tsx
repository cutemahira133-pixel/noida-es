import React, { useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock, Tag, Share2, Facebook, Twitter, Linkedin, Phone, MessageCircle, Calendar } from 'lucide-react';
import { BRAND, CONTACT } from '@/config/site';
import SEO from '@/components/common/SEO';
import FeaturedHomeCompanions from '@/components/common/FeaturedHomeCompanions';
import NotFoundPage from '@/pages/NotFoundPage';
import { isScannerJunkPath } from '@/utils/smartNotFound';
import { getBlogVisual } from '@/config/routeVisuals';
import { getLiveBlogBySlug, getLiveBlogs } from '@/services/autoPublishEngine';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  
  const post = useMemo(() => {
    if (!id) return undefined;
    return getLiveBlogBySlug(id);
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    if (isScannerJunkPath(pathname)) {
      return <NotFoundPage />;
    }
    return <Navigate to="/" replace />;
  }

  const currentUrl = `${BRAND.domain}/blog/${post.slug}/`;
  const cleanMetaTitle = (post.metaTitle || post.title).length <= 45
    ? `${post.metaTitle || post.title} | ${BRAND.name}`
    : (post.metaTitle || post.title);

  const getRelatedPosts = () => {
    const live = getLiveBlogs();
    return live.filter(p => p.slug !== post.slug && (post.relatedPosts?.includes(p.slug) || p.category === post.category)).slice(0, 3);
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] pb-24">
      <SEO 
        title={cleanMetaTitle}
        description={post.metaDescription || post.excerpt}
        url={currentUrl}
        type="article"
        schema={buildFullPageSchema({
          pagePath: `/blog/${post.slug}/`,
          pageName: post.title,
          pageDescription: post.metaDescription || post.excerpt,
          serviceName: post.category || 'Noida Escorts City Guides',
          serviceDescription: post.excerpt,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Blog Guides', path: '/blog/' },
            { name: post.title, path: `/blog/${post.slug}/` },
          ],
          faqs: [
            {
              question: 'How can I book verified escorts covered in this Noida guide?',
              answer: 'Message our 24/7 dispatch desk on +91 8218125815 for real catalog photos and 20-minute doorstep arrival in Noida & Greater Noida.',
            },
            {
              question: 'Do you accept Cash on Delivery without advance token payment?',
              answer: 'Yes, 100% Cash on Delivery applies to every verified hotel outcall across Sector 18, Sector 62, and Expressway suites.',
            },
          ],
          extraNodes: [
            {
              '@type': 'Article',
              '@id': `${BRAND.domain}/blog/${post.slug}/#article`,
              headline: post.title,
              description: post.metaDescription || post.excerpt,
              image: post.image || BRAND.ogImage,
              datePublished: post.scheduledPublishTime || post.date,
              dateModified: post.scheduledPublishTime || '2026-11-26T10:00:00+05:30',
              author: {
                '@type': 'Person',
                name: 'Noida Hospitality & Nightlife Reviewer',
                jobTitle: 'Senior Hospitality & Nightlife Reviewer',
                url: `${BRAND.domain}/about/`,
              },
              publisher: {
                '@type': 'Organization',
                name: BRAND.name,
                logo: {
                  '@type': 'ImageObject',
                  url: `${BRAND.domain}/ecj-logo.svg`,
                },
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': `${BRAND.domain}/blog/${post.slug}/`,
              },
            },
          ],
        })}
      />

      {/* Hero Section */}
      <div className="pt-4 pb-6 px-3 sm:px-4 bg-gradient-to-b from-slate-100 to-[#f8fafc] border-b border-slate-200">
        <div className="container mx-auto max-w-4xl">
          <button 
            onClick={() => navigate('/blog/')}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-rose-600 uppercase tracking-wider transition-colors mb-3 cursor-pointer"
          >
            <ArrowLeft size={15} /> Back to City Guides
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="text-[10px] font-black tracking-widest text-rose-900 bg-rose-50 border border-rose-300 px-2.5 py-0.5 rounded-full uppercase">
              {post.category}
            </span>
            <span className="flex items-center text-xs text-slate-500 font-medium">
              <Clock size={12} className="mr-1 text-slate-400" />
              {post.date}
            </span>
            <span className="flex items-center text-xs text-slate-500 font-medium">
              <Clock size={12} className="mr-1 text-slate-400" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-3 tracking-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-1.5 mb-1">
            {post.keywords?.map((keyword, index) => (
              <span key={index} className="text-[11px] sm:text-xs text-slate-600 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-medium shadow-2xs">
                <Tag size={10} className="text-rose-600" />
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>

      <FeaturedHomeCompanions
        placement="top"
        title="Verified Noida Girls — Available for Hotel Outcall"
        subtitle="Select a verified model below for 20-minute arrival while reading this guide."
      />

      <div className="container mx-auto px-3 sm:px-6 py-5 sm:py-8 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Social Share Sidebar (Desktop) */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-28 flex flex-col items-center gap-4">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold rotate-180" style={{ writingMode: 'vertical-rl' }}>Share</span>
              <div className="w-px h-8 bg-slate-200"></div>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href={`https://twitter.com/intent/tweet?url=${currentUrl}&text=${post.title}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-500 transition-colors">
                <Twitter size={18} />
              </a>
              <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${currentUrl}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-700 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-11 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
            <article className="prose prose-slate max-w-none prose-headings:font-black prose-headings:text-slate-900 prose-h3:text-xl prose-p:text-slate-600 prose-p:leading-relaxed prose-a:text-rose-600 hover:prose-a:underline">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </article>

            {/* In-Article CTA */}
            <div className="my-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-700 to-indigo-700 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-xl font-black mb-1">Looking for Verified Companions in Noida?</h4>
                <p className="text-xs sm:text-sm text-rose-100 font-medium">100% photo-verified independent models & 24/7 hotel outcall visits.</p>
              </div>
              <a
                href={CONTACT.whatsapp1Href + '?text=' + encodeURIComponent(`Hello Escorts Hub Noida, I read your guide "${post.title}" and would like to inquire about verified companion availability.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-6 py-3 bg-white text-slate-950 font-bold text-xs rounded-full hover:bg-slate-100 transition-colors flex items-center gap-2 shadow-sm"
              >
                <MessageCircle size={15} className="text-emerald-600" /> WhatsApp Coordination
              </a>
            </div>

            {/* Author Bio Card (Phase 8 E-E-A-T) */}
            <div className="my-8 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-amber-500/10 border-2 border-amber-500/40 flex items-center justify-center text-amber-600 font-black text-xl shrink-0 shadow-sm">
                NH
              </div>
              <div className="flex-1 text-center sm:text-left space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <h4 className="font-black text-sm text-slate-900">Noida Hospitality &amp; Nightlife Reviewer</h4>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span> Verified Editorial Reviewer
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Specialist in Gautam Buddha Nagar luxury hotel standards, visitor policies across Sector 18 and Greater Noida Expressway, discreet hospitality protocols, and verified adult companionship safety.
                </p>
                <div className="pt-1 text-[11px] text-slate-500 flex items-center justify-center sm:justify-start gap-3">
                  <span>Last verified &amp; updated: {post.date}</span>
                  <span>•</span>
                  <Link to="/safety-guide/#editorial-policy" className="text-amber-700 font-bold hover:underline">Editorial Policy</Link>
                </div>
              </div>
            </div>

            {/* Quick Article FAQs (Visibly Rendered in HTML) */}
            <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
              <h2 className="text-base font-black text-slate-900">Quick Booking &amp; Safety FAQs</h2>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <h3 className="text-xs sm:text-sm font-black text-slate-900 mb-1">How can I book verified escorts covered in this Noida guide?</h3>
                <p className="text-xs text-slate-600 leading-relaxed">Message our 24/7 dispatch desk on +91 8218125815 for real catalog photos and 20-minute doorstep arrival in Noida &amp; Greater Noida.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <h3 className="text-xs sm:text-sm font-black text-slate-900 mb-1">Do you accept Cash on Delivery without advance token payment?</h3>
                <p className="text-xs text-slate-600 leading-relaxed">Yes, 100% Cash on Delivery applies to every verified hotel outcall across Sector 18, Sector 62, and Expressway suites.</p>
              </div>
            </div>

            {/* Mobile Share */}
            <div className="flex lg:hidden items-center gap-4 py-4 border-t border-slate-100 mt-8">
              <span className="text-xs text-slate-700 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Share2 size={14} /> Share:
              </span>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Facebook size={16} />
              </a>
              <a href={`https://twitter.com/intent/tweet?url=${currentUrl}&text=${post.title}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-500 transition-colors">
                <Twitter size={16} />
              </a>
              <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${currentUrl}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-700 transition-colors">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {getRelatedPosts().length > 0 && (
          <div className="mt-10 pt-6 border-t border-slate-200">
            <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-4">Read More Guides</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getRelatedPosts().map(related => (
                <Link 
                  key={related.id} 
                  to={`/blog/${related.slug}/`}
                  className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-rose-400 transition-all shadow-sm"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={getBlogVisual(related.slug, related.image)}
                      alt={related.title}
                      width={360}
                      height={225}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-black tracking-widest text-rose-900 bg-rose-50 border border-rose-300 px-2 py-0.5 rounded-full uppercase mb-2 inline-block">
                      {related.category}
                    </span>
                    <h4 className="text-sm font-black text-slate-900 mb-1.5 group-hover:text-rose-600 transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <p className="text-slate-500 text-xs line-clamp-2">
                      {related.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostDetail;