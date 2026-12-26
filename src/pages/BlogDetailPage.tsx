import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Share2, Clock, Calendar, AlignLeft, ChevronDown } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

import Breadcrumbs from '../components/Breadcrumbs';
import InsightCoverVisual from '../components/InsightCoverVisual';
import BluePeriod from '../components/BluePeriod';
import { sanitizeBlogHtml } from '../lib/security';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { blogPosts } from '../data/blogs';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';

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
  const [post, setPost] = useState(blogPosts.find((p) => p.slug === slug));
  const [isLoading, setIsLoading] = useState(false);

  const articleRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);
  const { scrollToTarget, scrollToTop } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start start', 'end end'],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.95, 1], [0, 1, 1, 0]);

  useEffect(() => {
    scrollToTop({ immediate: true, force: true });
    setIsLoading(true);
    const timer = setTimeout(() => {
      const foundPost = blogPosts.find((p) => p.slug === slug);
      if (!foundPost) {
        navigate('/insights');
      } else {
        setPost(foundPost);
        setIsLoading(false);
      }
    }, 200);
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
    <div className={`flex flex-col ${isMobile ? '' : 'pl-5 border-l border-[#DEDEDE]'}`}>
      {!isMobile && (
        <h4 className="font-mono text-[11px] font-medium text-[#626262] uppercase tracking-[0.18em] mb-5 flex items-center gap-2">
          <AlignLeft className="w-3.5 h-3.5 text-[#244BFF]" />
          Contents
        </h4>
      )}
      <nav className="flex flex-col gap-3">
        {headings.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => scrollToHeading(h.id)}
            className={`text-left text-[13.5px] leading-snug transition-colors cursor-pointer ${
              activeId === h.id
                ? 'text-[#244BFF] font-semibold'
                : 'text-[#626262] hover:text-[#101010]'
            } ${h.level === 3 ? 'ml-3 text-[12.5px]' : ''}`}
          >
            {h.text}
          </button>
        ))}
      </nav>
    </div>
  );

  if (!post) return null;

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const nextPost = blogPosts[(currentIndex + 1) % blogPosts.length];

  const absoluteCoverImage = /^https?:\/\//i.test(post.coverImage)
    ? post.coverImage
    : `https://neyza.xyz${post.coverImage.startsWith('/') ? post.coverImage : `/${post.coverImage}`}`;

  const schemaOrgJSONLD = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://neyza.xyz/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Insights',
          item: 'https://neyza.xyz/insights',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: `https://neyza.xyz/blog/${post.slug}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://neyza.xyz/blog/${post.slug}`,
      },
      headline: post.title,
      image: [absoluteCoverImage],
      datePublished: new Date(post.date).toISOString(),
      dateModified: new Date(post.date).toISOString(),
      author: {
        '@type': 'Person',
        name: post.author.name,
      },
      publisher: {
        '@type': 'Organization',
        name: 'neyza. Creative Growth Agency',
        logo: {
          '@type': 'ImageObject',
          url: 'https://neyza.xyz/logo.png',
        },
      },
      description: post.description,
    },
  ];

  const shareUrl = `https://neyza.xyz/blog/${post.slug}`;
  const shareLinks = [
    {
      Icon: TwitterIcon,
      name: 'X',
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`,
    },
    {
      Icon: LinkedinIcon,
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      Icon: FacebookIcon,
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
  ];

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#101010] font-sans selection:bg-[#244BFF]/15 selection:text-[#101010]">
      <Helmet>
        <title>{post.title} | neyza.</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={`https://neyza.xyz/blog/${post.slug}`} />

        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://neyza.xyz/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:image" content={absoluteCoverImage} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`https://neyza.xyz/blog/${post.slug}`} />
        <meta property="twitter:title" content={post.title} />
        <meta property="twitter:description" content={post.description} />
        <meta property="twitter:image" content={absoluteCoverImage} />

        <script type="application/ld+json">
          {JSON.stringify(schemaOrgJSONLD).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      {/* Solid Electric Blue Reading Progress Bar */}
      <motion.div
        style={{ scaleX, opacity, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#244BFF] z-[100]"
      />

      <CursorGlow />
      <Header />

      <main ref={articleRef} className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-[#FFFFFF]">
        <div className="neyza-container">
          <div className="mb-10 flex flex-col items-start gap-4">
            <Link
              to="/insights"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#626262] hover:text-[#244BFF] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Back to insights</span>
            </Link>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Insights', href: '/insights' },
                { label: post.title },
              ]}
              className="uppercase tracking-[0.14em] text-[11px]"
            />
          </div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-[740px] animate-pulse"
              >
                <div className="h-4 w-32 bg-[#F5F5F3] rounded mb-8" />
                <div className="h-14 w-full bg-[#F5F5F3] rounded mb-4" />
                <div className="h-14 w-3/4 bg-[#F5F5F3] rounded mb-10" />
                <div className="w-full aspect-[16/9] bg-[#F5F5F3] rounded-[8px] mb-12" />
              </motion.div>
            ) : (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Article Header */}
                <header className="max-w-[920px] mb-12 sm:mb-14">
                  <div className="flex flex-wrap items-center gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.16em]">
                    <span className="text-[#244BFF] font-medium">{post.category}</span>
                    <span className="text-[#DEDEDE]">·</span>
                    <span className="text-[#626262] inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h1 className="font-display text-[clamp(36px,4.8vw,68px)] font-bold tracking-[-0.04em] leading-[1.02] text-[#101010] mb-8">
                    {post.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-6 py-5 border-y border-[#DEDEDE]">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-[6px] bg-[#101010] flex items-center justify-center">
                        <span className="font-display font-bold text-[#FFFFFF] text-sm">
                          n<span className="text-[#244BFF]">.</span>
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[#101010]">neyza. Editorial</span>
                        <span className="text-xs text-[#626262]">{post.author.role}</span>
                      </div>
                    </div>
                    <div className="w-px h-8 bg-[#DEDEDE] hidden sm:block" />
                    <div className="flex flex-col">
                      <span className="font-mono text-[11px] text-[#626262] uppercase tracking-[0.14em] mb-0.5 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" /> Published
                      </span>
                      <span className="text-sm font-medium text-[#101010]">
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </header>

                {/* Art-Directed Subject Cover */}
                <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-[8px] overflow-hidden mb-14 border border-[#DEDEDE]">
                  <InsightCoverVisual slug={post.slug} featured />
                </div>

                {/* Body + Sticky Editorial TOC */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-8">
                    {/* Mobile TOC */}
                    {headings.length > 0 && (
                      <div className="lg:hidden mb-10 bg-[#F5F5F3] border border-[#DEDEDE] rounded-[8px] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
                          className="w-full flex items-center justify-between px-5 py-4 text-[#101010] text-sm font-semibold cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <AlignLeft className="w-4 h-4 text-[#244BFF]" />
                            Contents
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isMobileTocOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {isMobileTocOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pb-5 px-5 border-t border-[#DEDEDE] pt-4">
                                {renderTOC(true)}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    {/* Comfortable 680–740px Reading Measure */}
                    <div
                      ref={contentRef}
                      className="max-w-[740px] prose prose-zinc max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-[-0.03em] prose-headings:text-[#101010] prose-h2:text-[28px] sm:prose-h2:text-[34px] prose-h2:mt-14 prose-h2:mb-5 prose-h3:text-[22px] sm:prose-h3:text-[26px] prose-h3:mt-10 prose-h3:mb-4 prose-p:text-[17.5px] sm:prose-p:text-[19px] prose-p:text-[#2A2A2A] prose-p:leading-[1.7] prose-p:mb-7 prose-a:text-[#244BFF] hover:prose-a:text-[#173ADC] prose-a:underline-offset-4 prose-strong:text-[#101010] prose-strong:font-semibold prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-7 prose-li:text-[17px] sm:prose-li:text-[18.5px] prose-li:text-[#2A2A2A] prose-li:leading-[1.65] prose-li:mb-2 prose-li:marker:text-[#244BFF] prose-ol:list-decimal prose-ol:pl-6 prose-ol:mb-7 prose-blockquote:border-l-[3px] prose-blockquote:border-[#244BFF] prose-blockquote:bg-[#F5F5F3] prose-blockquote:py-5 prose-blockquote:px-7 prose-blockquote:text-[19px] prose-blockquote:not-italic prose-blockquote:font-medium prose-blockquote:text-[#101010] prose-blockquote:my-10 prose-img:rounded-[8px] prose-img:w-full prose-img:my-10 prose-img:border prose-img:border-[#DEDEDE] prose-figcaption:text-center prose-figcaption:text-sm prose-figcaption:text-[#626262] prose-figcaption:mt-3 prose-table:w-full prose-table:text-left prose-table:border-collapse prose-table:my-10 prose-th:bg-[#F5F5F3] prose-th:p-4 prose-th:border-b prose-th:border-[#DEDEDE] prose-th:font-semibold prose-th:text-[#101010] prose-td:p-4 prose-td:border-b prose-td:border-[#DEDEDE] prose-td:text-[#2A2A2A] prose-code:bg-[#F5F5F3] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[#244BFF] prose-code:text-[0.88em] prose-code:font-mono prose-pre:bg-[#101010] prose-pre:text-[#FFFFFF] prose-pre:p-6 prose-pre:rounded-[8px] prose-pre:overflow-x-auto"
                      dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }}
                    />

                    {/* Share Row */}
                    <div className="max-w-[740px] mt-16 pt-8 border-t border-[#DEDEDE] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      <div className="flex items-center gap-2.5 font-mono text-[12px] text-[#626262] uppercase tracking-[0.16em]">
                        <Share2 className="w-4 h-4 text-[#244BFF]" />
                        <span>Share this article</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {shareLinks.map(({ Icon, name, href }) => (
                          <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Share on ${name}`}
                            className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] flex items-center justify-center text-[#101010] hover:bg-[#101010] hover:border-[#101010] hover:text-[#FFFFFF] transition-colors"
                          >
                            <Icon className="w-4 h-4" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Desktop Sticky TOC */}
                  {headings.length > 0 && (
                    <aside className="hidden lg:block lg:col-span-4 sticky top-28 pl-4">
                      {renderTOC(false)}
                    </aside>
                  )}
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Read Next Section */}
      <section className="py-20 sm:py-24 bg-[#F5F5F3] border-t border-[#DEDEDE]">
        <div className="neyza-container">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
                Continue Reading
              </span>
              <h2 className="font-display text-[clamp(36px,4vw,56px)] font-bold tracking-[-0.04em] leading-none text-[#101010]">
                Read{' '}
                <span className="whitespace-nowrap inline-block">
                  next
                  <BluePeriod />
                </span>
              </h2>
            </div>
            <Link
              to="/insights"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#101010] hover:text-[#244BFF] transition-colors"
            >
              <span>All insights</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Link to={`/blog/${nextPost.slug}`} className="group block">
            <div className="bg-[#FFFFFF] border border-[#DEDEDE] rounded-[8px] overflow-hidden grid grid-cols-1 md:grid-cols-12 hover:border-[#101010] transition-colors">
              <div className="md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[260px] overflow-hidden">
                <InsightCoverVisual slug={nextPost.slug} />
              </div>
              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <span className="block font-mono text-[12px] uppercase tracking-[0.16em] text-[#244BFF] mb-3">
                    {nextPost.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#101010] leading-tight group-hover:text-[#244BFF] transition-colors">
                    {nextPost.title}
                  </h3>
                  <p className="mt-3 text-[16px] text-[#626262] leading-relaxed line-clamp-2">
                    {nextPost.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#101010] group-hover:text-[#244BFF] transition-colors">
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Solid Dark CTA Band */}
      <section className="py-20 sm:py-28 bg-[#080808] text-[#FFFFFF] border-t border-[#292929]">
        <div className="neyza-container flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#A6A6A6] mb-4">
              Work with neyza.
            </span>
            <h2 className="font-display text-[clamp(40px,5vw,72px)] font-bold tracking-[-0.045em] leading-[0.95] text-[#FFFFFF]">
              Ready to build your{' '}
              <span className="whitespace-nowrap inline-block">
                brand
                <BluePeriod />
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/#cta-section"
              className="inline-flex items-center justify-center h-12 px-7 rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] text-[#FFFFFF] text-sm font-semibold transition-colors"
            >
              Start a project
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center h-12 px-7 rounded-[6px] border border-[#292929] hover:border-[#FFFFFF] text-[#FFFFFF] text-sm font-semibold transition-colors"
            >
              View services
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
