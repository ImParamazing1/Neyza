import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ArrowRight, Share2, Clock, Calendar, AlignLeft, ChevronDown, Check, Link2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Breadcrumbs from '../components/Breadcrumbs';
import { blogPosts } from '../data/blogs';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
  </svg>
);

interface Heading {
  id: string;
  text: string;
  level: number;
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { openEnquiry } = useEnquiry();
  const post = blogPosts.find((p) => p.slug === slug);

  const articleRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start start', 'end end'],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!post) {
      navigate('/');
    }
  }, [post, navigate]);

  useEffect(() => {
    if (!contentRef.current) return;
    const elements = Array.from(contentRef.current.querySelectorAll('h2, h3')) as HTMLElement[];
    const newHeadings: Heading[] = elements.map((el, index) => {
      if (!el.id) {
        el.id = `heading-${index}-${el.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || ''}`;
      }
      return {
        id: el.id,
        text: el.textContent || '',
        level: el.nodeName === 'H2' ? 2 : 3,
      };
    });
    setHeadings(newHeadings);
  }, [post]);

  useEffect(() => {
    const handleScroll = () => {
      if (!headings.length) return;
      const scrollPosition = window.scrollY + 180;
      const current = headings.reduce((acc, heading) => {
        const element = document.getElementById(heading.id);
        if (!element) return acc;
        const top = element.getBoundingClientRect().top + window.scrollY;
        return top <= scrollPosition ? heading.id : acc;
      }, headings[0]?.id);
      setActiveId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
      setIsMobileTocOpen(false);
    }
  };

  if (!post) return null;

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const nextPost = blogPosts[(currentIndex + 1) % blogPosts.length];
  const canonicalUrl = `https://neyza.xyz/blog/${post.slug}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const renderTOC = (isMobile = false) => (
    <div className={`flex flex-col ${isMobile ? '' : 'pl-6 border-l border-zinc-200 dark:border-white/10'}`}>
      {!isMobile && (
        <h2 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-widest mb-5 flex items-center gap-2">
          <AlignLeft className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff]" />
          On This Page
        </h2>
      )}
      <nav className="flex flex-col gap-3">
        {headings.map((h) => (
          <button
            type="button"
            key={h.id}
            onClick={() => scrollToHeading(h.id)}
            className={`text-left text-sm transition-colors cursor-pointer ${
              activeId === h.id
                ? 'text-[#0048ff] dark:text-[#c479ff] font-bold'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
            } ${h.level === 3 ? 'ml-4 text-xs' : ''}`}
          >
            {h.text}
          </button>
        ))}
      </nav>
    </div>
  );

  const schemaOrgJSONLD = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://neyza.xyz/' },
        { '@type': 'ListItem', position: 2, name: post.title, item: canonicalUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      headline: post.title,
      datePublished: new Date(post.date).toISOString(),
      dateModified: new Date(post.date).toISOString(),
      author: { '@type': 'Organization', name: 'NEYZA Creative Growth Agency' },
      publisher: { '@type': 'Organization', name: 'NEYZA Creative Growth Agency' },
      description: post.description,
    },
  ];

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#050505] min-h-screen text-zinc-950 dark:text-white font-sans transition-colors duration-300">
      <Helmet>
        <title>{post.title} | NEYZA</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <script type="application/ld+json">{JSON.stringify(schemaOrgJSONLD)}</script>
      </Helmet>

      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0048ff] to-[#c479ff] z-[100]"
      />

      <CursorGlow />
      <Header />

      <main id="main-content" ref={articleRef} className="relative pt-28 pb-20 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row lg:justify-center gap-12 items-start">
          <article className="w-full lg:max-w-[780px]">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Guides', href: '/#footer-section' },
                { label: post.title },
              ]}
              className="mb-8 text-xs"
            />

            <header className="mb-10">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs font-bold tracking-widest text-[#9e3dff] dark:text-[#c479ff] uppercase">
                  {post.category}
                </span>
                <span className="text-zinc-600 dark:text-zinc-400 text-sm font-medium flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-zinc-500" />
                  {post.readingTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.08] mb-6">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 py-5 border-y border-zinc-200 dark:border-white/10">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0048ff] to-[#c479ff] flex items-center justify-center text-white font-display font-bold">
                    N
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-zinc-950 dark:text-white">
                      {post.author.name}
                    </span>
                    <span className="text-xs text-zinc-500">{post.author.role}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </header>

            <div className="w-full aspect-video sm:aspect-[21/9] rounded-3xl overflow-hidden mb-12 border border-zinc-200 dark:border-white/10 shadow-md">
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
            </div>

            {headings.length > 0 && (
              <div className="lg:hidden mb-10 bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
                  aria-expanded={isMobileTocOpen}
                  className="w-full flex items-center justify-between px-5 py-4 text-zinc-950 dark:text-white font-semibold cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <AlignLeft className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff]" />
                    On This Page
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMobileTocOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isMobileTocOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-zinc-200 dark:border-white/10 px-5 py-4"
                    >
                      {renderTOC(true)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div
              ref={contentRef}
              className="prose prose-zinc dark:prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-p:leading-[1.8] prose-a:text-[#0048ff] dark:prose-a:text-[#c479ff]"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Real Share Controls */}
            <div className="mt-14 pt-8 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-zinc-600 dark:text-zinc-400 font-bold tracking-widest text-xs uppercase">
                <Share2 className="w-4 h-4" /> Share this guide
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 transition-colors"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy article link"
                  className="h-10 px-4 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Link2 className="w-3.5 h-3.5" />}
                  {copiedLink ? 'Copied' : 'Copy Link'}
                </button>
              </div>
            </div>
          </article>

          {headings.length > 0 && (
            <aside className="hidden lg:block w-[260px] shrink-0 sticky top-28">
              {renderTOC(false)}
            </aside>
          )}
        </div>
      </main>

      {/* Read Next */}
      <section className="py-16 bg-zinc-50 dark:bg-[#08080C] border-t border-zinc-200 dark:border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white mb-6 text-center">
            Continue Reading
          </h2>
          <Link
            to={`/blog/${nextPost.slug}`}
            className="group rounded-3xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-6 flex flex-col sm:flex-row items-center gap-6 hover:border-zinc-300 dark:hover:border-white/20 transition-all"
          >
            <div className="w-full sm:w-44 aspect-[4/3] rounded-2xl overflow-hidden shrink-0">
              <img src={nextPost.coverImage} alt={nextPost.title} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-[#9e3dff] dark:text-[#c479ff] uppercase">
                {nextPost.category}
              </span>
              <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white mt-1.5 mb-3">
                {nextPost.title}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0048ff] dark:text-[#93C5FD]">
                Read Guide <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Direct Enquiry CTA */}
      <section className="py-16 sm:py-20 border-t border-zinc-200 dark:border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-zinc-950 dark:text-white">
            Want to apply this to your business?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Tell us what you are currently running and we will share clear next steps.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { location: `article_${post.slug}` });
                openEnquiry({ source: `article_${post.slug}` });
              }}
              className="px-7 py-4 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-sm sm:text-base font-bold cursor-pointer"
            >
              Discuss Your Project
            </button>
            <Link
              to="/#services-section"
              className="px-7 py-4 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white text-sm sm:text-base font-bold"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
