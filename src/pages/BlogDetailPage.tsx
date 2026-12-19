import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Share2, ChevronRight, Clock, Calendar, AlignLeft, ChevronDown, Globe, Mail } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

import Breadcrumbs from '../components/Breadcrumbs';
import { sanitizeBlogHtml } from '../lib/security';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

const TwitterIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const FacebookIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
  </svg>
);

interface Heading {
  id: string;
  text: string;
  level: number;
}
import { blogPosts } from '../data/blogs';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState(blogPosts.find(p => p.slug === slug));
  const [isLoading, setIsLoading] = useState(false);

  const articleRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);
  const { scrollToTarget, scrollToTop } = useSmoothScroll();

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 200]);
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.95, 1], [0, 1, 1, 0]);

  useEffect(() => {
    scrollToTop({ immediate: true, force: true });
    setIsLoading(true);
    const timer = setTimeout(() => {
      const foundPost = blogPosts.find(p => p.slug === slug);
      if (!foundPost) {
        navigate('/');
      } else {
        setPost(foundPost);
        setIsLoading(false);
      }
    }, 400); // skeleton delay
    return () => clearTimeout(timer);
  }, [slug, navigate, scrollToTop]);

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
      const scrollPosition = window.scrollY + 200;
      
      const current = headings.reduce((acc, heading) => {
        const element = document.getElementById(heading.id);
        if (!element) return acc;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= scrollPosition) {
          return heading.id;
        }
        return acc;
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
      scrollToTarget(element, { offset: -100 });
      setIsMobileTocOpen(false);
    }
  };

  const renderTOC = (isMobile: boolean = false) => (
    <div className={`flex flex-col ${isMobile ? '' : 'pl-6 border-l border-zinc-200 dark:border-white/10'}`}>
      {!isMobile && (
        <h4 className="text-sm font-bold text-zinc-950 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-2">
          <AlignLeft className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff]" />
          Table of Contents
        </h4>
      )}
      <nav className="flex flex-col gap-3">
        {headings.map((h) => (
          <motion.button
            whileTap={{ scale: 0.95 }}
            key={h.id}
            onClick={() => scrollToHeading(h.id)}
            className={`text-left text-sm transition-all duration-300 cursor-pointer ${
              activeId === h.id 
                ? 'text-[#9e3dff] dark:text-[#c479ff] font-bold translate-x-1' 
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white data-[active=true]:text-zinc-950 dark:data-[active=true]:text-white'
            } ${h.level === 3 ? 'ml-4 text-xs' : ''}`}
          >
            {h.text}
          </motion.button>
        ))}
      </nav>
    </div>
  );

  if (!post) return null;

  // Find next post for "Read Next"
  const currentIndex = blogPosts.findIndex(p => p.slug === slug);
  const nextPost = blogPosts[(currentIndex + 1) % blogPosts.length];

  const schemaOrgJSONLD = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.neyza.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Resources",
          "item": "https://www.neyza.com/#blog-section"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Blog",
          "item": "https://www.neyza.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": post.title,
          "item": `https://www.neyza.com/blog/${post.slug}`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://www.neyza.com/blog/${post.slug}`
      },
      "headline": post.title,
      "image": [
        `https://www.neyza.com${post.coverImage}`
      ],
      "datePublished": new Date(post.date).toISOString(),
      "dateModified": new Date(post.date).toISOString(),
      "author": {
        "@type": "Person",
        "name": post.author.name
      },
      "publisher": {
        "@type": "Organization",
        "name": "NEYZA Creative Growth Agency",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.neyza.com/logo.png"
        }
      },
      "description": post.description
    }
  ];

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#050505] min-h-screen text-zinc-950 dark:text-white font-sans selection:bg-[#c479ff]/30 selection:text-zinc-950 dark:selection:text-white transition-colors duration-300">
      <Helmet>
        <title>{post.title} | NEYZA</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={`https://www.neyza.com/blog/${post.slug}`} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.neyza.com/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:image" content={`https://www.neyza.com${post.coverImage}`} />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`https://www.neyza.com/blog/${post.slug}`} />
        <meta property="twitter:title" content={post.title} />
        <meta property="twitter:description" content={post.description} />
        <meta property="twitter:image" content={`https://www.neyza.com${post.coverImage}`} />

        <script type="application/ld+json">
          {JSON.stringify(schemaOrgJSONLD).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <motion.div
        style={{ scaleX, opacity, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0048ff] to-[#c479ff] z-[100]"
      />

      <CursorGlow />
      <Header />

      <main ref={articleRef} className="relative pt-32 pb-24 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#c479ff]/10 rounded-full blur-[150px] pointer-events-none opacity-50" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#0048ff]/10 rounded-full blur-[120px] pointer-events-none opacity-40" />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row lg:justify-center gap-12 lg:gap-16 items-start">
          
          
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full lg:max-w-[850px] animate-pulse"
              >
                <div className="h-4 w-32 bg-zinc-200 dark:bg-white/10 rounded mb-10" />
                <div className="flex gap-4 mb-6"><div className="h-6 w-24 bg-zinc-200 dark:bg-white/10 rounded-full" /></div>
                <div className="h-16 w-full bg-zinc-200 dark:bg-white/10 rounded-xl mb-4" />
                <div className="h-16 w-3/4 bg-zinc-200 dark:bg-white/10 rounded-xl mb-8" />
                <div className="flex gap-4 py-6 border-y border-zinc-200 dark:border-white/10 mb-12"><div className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-white/10" /><div className="h-10 w-48 bg-zinc-200 dark:bg-white/10 rounded" /></div>
                <div className="w-full aspect-video sm:aspect-[21/9] rounded-[2.5rem] bg-zinc-200/80 dark:bg-white/5 mb-16" />
                <div className="space-y-4"><div className="h-4 w-full bg-zinc-200 dark:bg-white/10 rounded" /><div className="h-4 w-5/6 bg-zinc-200 dark:bg-white/10 rounded" /><div className="h-4 w-4/6 bg-zinc-200 dark:bg-white/10 rounded" /></div>
              </motion.div>
            ) : (
              <motion.article 
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full lg:max-w-[850px]"
              >
  
          
          {/* Breadcrumb */}
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Resources", href: "/#blog-section" },
              { label: post.title }
            ]} 
            className="mb-10 uppercase tracking-widest text-[11px] sm:text-xs"
          />

          {/* Article Header */}
          <header className="mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="px-4 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs font-bold tracking-widest text-[#9e3dff] dark:text-[#c479ff] uppercase shadow-[0_0_20px_rgba(196,121,255,0.12)]">
                {post.category}
              </span>
              <span className="text-zinc-600 dark:text-zinc-400 text-sm font-semibold tracking-wide flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-zinc-500" />
                {post.readingTime}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-[64px] font-display font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.05] mb-8"
            >
              {post.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-6 py-6 border-y border-zinc-200 dark:border-white/10 mb-12"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0048ff] to-[#c479ff] p-[1.5px] shadow-[0_0_20px_rgba(0,72,255,0.2)]">
                   <div className="w-full h-full bg-white dark:bg-[#0B0B14] rounded-full flex items-center justify-center">
                     <span className="font-display font-bold text-zinc-950 dark:text-white text-lg">N</span>
                   </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-zinc-950 dark:text-white tracking-wide">NEYZA Creative Agency</span>
                  <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{post.author.role}</span>
                </div>
              </div>
              <div className="w-px h-10 bg-zinc-200 dark:bg-white/10 hidden sm:block" />
              <div className="flex flex-col">
                 <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                   <Calendar className="w-3.5 h-3.5" /> Published On
                 </span>
                 <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                   {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                 </span>
              </div>
            </motion.div>
          </header>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full aspect-video sm:aspect-[21/9] rounded-[2.5rem] overflow-hidden mb-16 border border-zinc-200 dark:border-white/10 shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          >
            <img src={post.coverImage} alt={post.title} loading="lazy" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>

          {/* Mobile TOC */}
          {headings.length > 0 && (
            <div className="lg:hidden mb-12 bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm dark:shadow-none">
              <motion.button whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
                className="w-full flex items-center justify-between px-6 py-4 text-zinc-950 dark:text-white font-semibold"
              >
                <div className="flex items-center gap-2">
                  <AlignLeft className="w-5 h-5 text-[#9e3dff] dark:text-[#c479ff]" />
                  Table of Contents
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isMobileTocOpen ? 'rotate-180' : ''}`} />
              </motion.button>
              <AnimatePresence>
                {isMobileTocOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 px-6 border-t border-zinc-200 dark:border-white/10 pt-4">
                      {renderTOC(true)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            ref={contentRef}
            className="prose prose-zinc dark:prose-invert prose-lg md:prose-xl max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-zinc-950 dark:prose-headings:text-white prose-h2:text-3xl sm:prose-h2:text-4xl prose-h2:mt-16 prose-h2:mb-6 prose-h3:text-2xl sm:prose-h3:text-3xl prose-h3:mt-12 prose-h3:mb-4 prose-p:text-zinc-700 dark:prose-p:text-zinc-300 prose-p:leading-[1.8] prose-p:mb-8 prose-a:text-[#9e3dff] dark:prose-a:text-[#c479ff] hover:prose-a:text-[#0048ff] dark:hover:prose-a:text-white data-[active=true]:prose-a:text-zinc-950 dark:data-[active=true]:prose-a:text-white prose-a:transition-colors prose-a:underline-offset-4 prose-strong:text-zinc-950 dark:prose-strong:text-white prose-strong:font-bold prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-8 prose-li:text-zinc-700 dark:prose-li:text-zinc-300 prose-li:mb-2 prose-li:marker:text-[#9e3dff] dark:prose-li:marker:text-[#c479ff] prose-ol:list-decimal prose-ol:pl-6 prose-ol:mb-8 prose-blockquote:border-l-4 prose-blockquote:border-[#9e3dff] dark:prose-blockquote:border-[#c479ff] prose-blockquote:bg-zinc-100/70 dark:prose-blockquote:bg-white/[0.02] prose-blockquote:py-6 prose-blockquote:px-8 prose-blockquote:rounded-r-2xl prose-blockquote:text-xl prose-blockquote:italic prose-blockquote:text-zinc-700 dark:prose-blockquote:text-zinc-300 prose-blockquote:my-10 prose-img:rounded-3xl prose-img:w-full prose-img:shadow-[0_20px_40px_rgba(15,23,42,0.12)] dark:prose-img:shadow-[0_20px_40px_rgba(0,0,0,0.4)] prose-img:my-12 prose-img:border prose-img:border-zinc-200 dark:prose-img:border-white/10 prose-figcaption:text-center prose-figcaption:text-sm prose-figcaption:text-zinc-500 prose-figcaption:mt-4 prose-figcaption:font-medium prose-table:w-full prose-table:text-left prose-table:border-collapse prose-table:my-10 prose-th:bg-zinc-100 dark:prose-th:bg-white/5 prose-th:p-4 prose-th:border-b prose-th:border-zinc-200 dark:prose-th:border-white/10 prose-th:font-bold prose-th:text-zinc-950 dark:prose-th:text-white prose-td:p-4 prose-td:border-b prose-td:border-zinc-200 dark:prose-td:border-white/5 prose-td:text-zinc-700 dark:prose-td:text-zinc-300 prose-code:bg-zinc-100 dark:prose-code:bg-white/10 prose-code:px-2 prose-code:py-1 prose-code:rounded-md prose-code:text-[#9e3dff] dark:prose-code:text-[#c479ff] prose-code:text-sm prose-code:font-mono prose-pre:bg-zinc-900 dark:prose-pre:bg-[#08080C] prose-pre:border prose-pre:border-zinc-200 dark:prose-pre:border-white/10 prose-pre:p-6 prose-pre:rounded-2xl prose-pre:overflow-x-auto prose-pre:shadow-[0_10px_30px_rgba(0,0,0,0.2)] dark:prose-pre:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }}
          />

          {/* Share Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 pt-8 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400 font-bold tracking-widest text-sm uppercase">
              <Share2 className="w-5 h-5" /> Share this article
            </div>
            <div className="flex items-center gap-4">
              {[
                { Icon: TwitterIcon, name: 'Twitter' },
                { Icon: LinkedinIcon, name: 'LinkedIn' },
                { Icon: FacebookIcon, name: 'Facebook' }
              ].map(({ Icon, name }, idx) => (
                <motion.button whileTap={{ scale: 0.95 }} key={idx} aria-label={`Share on ${name}`} className="w-12 h-12 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white data-[active=true]:text-zinc-950 dark:data-[active=true]:text-white hover:bg-zinc-100 dark:hover:bg-white/10 data-[active=true]:bg-zinc-100 dark:data-[active=true]:bg-white/10 transition-all hover:scale-110 data-[active=true]:scale-110 shadow-sm dark:shadow-none cursor-pointer">
                  <Icon className="w-5 h-5" />
                </motion.button>
              ))}
            </div>
          </motion.div>



                       </motion.article>
            )}
          </AnimatePresence>

          {/* Desktop TOC Sidebar */}
          {headings.length > 0 && (
            <aside className="hidden lg:block w-[280px] shrink-0 sticky top-32">
              {renderTOC(false)}
            </aside>
          )}

        </div>
      </main>

      {/* Read Next Section */}
      <section className="py-24 bg-zinc-50 dark:bg-[#08080C] border-t border-zinc-200 dark:border-white/5 relative overflow-hidden transition-colors duration-300">
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#0048ff]/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white mb-4">Read Next</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0048ff] to-[#c479ff] rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto"
          >
            <Link to={`/blog/${nextPost.slug}`} className="block group">
              <div className="relative rounded-[2rem] bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-8 overflow-hidden hover:bg-zinc-50 dark:hover:bg-white/10 data-[active=true]:bg-zinc-50 dark:data-[active=true]:bg-white/10 transition-all duration-500 shadow-sm dark:shadow-none hover:shadow-[0_20px_50px_rgba(158,61,255,0.14)] dark:hover:shadow-[0_20px_50px_rgba(196,121,255,0.15)] data-[active=true]:shadow-[0_20px_50px_rgba(196,121,255,0.15)]">
                <div className="w-full sm:w-1/3 aspect-[4/3] rounded-2xl overflow-hidden shrink-0 relative">
                  <img src={nextPost.coverImage} alt={nextPost.title} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-105 group-data-[active=true]:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                
                <div className="flex-grow flex flex-col justify-center">
                  <span className="text-xs font-bold tracking-widest text-[#9e3dff] dark:text-[#c479ff] uppercase mb-3">
                    {nextPost.category}
                  </span>
                  <h3 className="text-2xl font-display font-bold text-zinc-950 dark:text-white leading-snug mb-6 group-hover:text-transparent group-data-[active=true]:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-data-[active=true]:bg-clip-text group-data-[active=true]:animate-aurora-text group-data-[active=true]:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-data-[active=true]:bg-gradient-to-r group-hover:from-zinc-950 group-data-[active=true]:from-zinc-950 dark:group-hover:from-white dark:group-data-[active=true]:from-white group-hover:to-[#9e3dff] dark:group-hover:to-zinc-400 dark:group-data-[active=true]:to-zinc-400 transition-all">
                    {nextPost.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
                    Read Article <ArrowRight className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff] transform group-hover:translate-x-1 group-data-[active=true]:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden border-t border-zinc-200 dark:border-white/10">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 bg-[#FAFAFC] dark:bg-[#040406] transition-colors duration-300">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#0048ff]/20 to-[#c479ff]/20 rounded-full blur-[100px] pointer-events-none"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, 100, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#c479ff]/20 rounded-full blur-[120px] pointer-events-none"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto relative group"
          >
            {/* Glass Card */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/5 dark:from-white/10 to-transparent opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-700 rounded-[3rem] pointer-events-none" />
            <div className="relative backdrop-blur-2xl bg-white/90 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-[3rem] p-12 sm:p-20 text-center shadow-[0_24px_60px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              {/* Floating particles inside card */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[3rem]">
                 <div className="absolute top-10 left-10 w-32 h-32 bg-[#0048ff]/20 rounded-full blur-[40px]" />
                 <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#c479ff]/20 rounded-full blur-[40px]" />
              </div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-zinc-950 dark:text-white tracking-tight mb-6"
              >
                Ready to Build Your Brand?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-12"
              >
                Let's transform your ideas into a premium digital experience.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full relative z-20"
              >
                <motion.div whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.05 }} className="w-full sm:w-[280px]">
                  <Link to="/#cta-section" className="flex items-center justify-center w-full px-4 sm:px-8 py-4 bg-zinc-950 text-white dark:bg-white dark:text-black text-[15px] sm:text-base font-bold tracking-wide rounded-full transition-shadow duration-300 shadow-[0_10px_25px_rgba(15,23,42,0.18)] dark:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_14px_30px_rgba(15,23,42,0.28)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] whitespace-nowrap text-center">
                    Book a Free Consultation
                  </Link>
                </motion.div>
                <motion.div whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.05 }} className="w-full sm:w-[280px]">
                  <Link to="/#services-section" className="flex items-center justify-center w-full px-4 sm:px-8 py-4 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white text-[15px] sm:text-base font-bold tracking-wide rounded-full transition-colors duration-300 hover:bg-zinc-200 dark:hover:bg-white/10 whitespace-nowrap text-center">
                    View Our Services
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
