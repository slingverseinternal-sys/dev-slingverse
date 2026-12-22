"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Calendar, Clock, User, ExternalLink, ChevronDown, Share2, Mail, BookOpen } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { defaultContent } from '@/data/defaultContent';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

interface BlogDetailsPageProps {
  post: any;
  onBackToBlog?: () => void;
  onBackToHome?: () => void;
}

const BlogDetailsPage: React.FC<BlogDetailsPageProps> = ({ 
  post, 
  onBackToBlog,
  onBackToHome 
}) => {
  const router = useRouter();
  const handleBackToBlog = onBackToBlog || (() => router.push('/blog'));
  const handleBackToHome = onBackToHome || (() => router.push('/'));
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setOpenFaqIndex(null);
  }, [post.id]);

  // Dynamic Table of Contents and Content parser
  const headings: { text: string; id: string }[] = [];
  let headingIndex = 0;
  
  const parsedContent = post.content ? post.content.replace(/<h2>(.*?)<\/h2>/g, (match: string, innerTextHtml: string) => {
    const text = innerTextHtml.replace(/<[^>]*>/g, '').trim();
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `section-${headingIndex}`;
    headings.push({ text, id });
    headingIndex++;
    return `<h2 id="${id}" class="scroll-mt-28">${innerTextHtml}</h2>`;
  }) : "";

  // Related posts
  const allPosts: any[] = defaultContent.blogPosts || [];
  const relatedSlugs: string[] = post.relatedSlugs || [];
  const relatedPosts = relatedSlugs
    .map((slug: string) => allPosts.find((p: any) => p.slug === slug))
    .filter(Boolean)
    .slice(0, 3);

  // Article JSON-LD
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": `https://www.slingverse.in${post.image}`,
    "datePublished": post.publishedDate,
    "dateModified": post.publishedDate,
    "author": {
      "@type": "Person",
      "name": post.author?.name || "SlingVerse Team",
      "jobTitle": post.author?.role || "Technology Expert",
      "worksFor": {
        "@type": "Organization",
        "name": "SlingVerse Technology Pvt Ltd",
        "url": "https://www.slingverse.in"
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": "SlingVerse Technology Pvt Ltd",
      "logo": { "@type": "ImageObject", "url": "https://www.slingverse.in/logo.svg" }
    },
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://www.slingverse.in/blog/${post.slug}` }
  };

  return (
    <div className="bg-transparent min-h-screen text-slate-300 pb-24 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {/* Decorative Glows */}
      <div className="fixed top-1/4 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 left-1/4 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Visible breadcrumb navigation */}
        <div className="-mx-6 pt-20 mb-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.title || 'Article' }
            ]}
          />
        </div>

        {/* Header Block */}
        <div className="mb-12 max-w-4xl">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-accent text-xs font-bold uppercase tracking-widest mb-6">
            <DynamicIcon name={post.iconName || "BookOpen"} className="w-4 h-4" />
            {post.category}
          </span>
          <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-accent" />
              <span>{post.publishedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-blue" />
              <span>{post.readTime}</span>
            </div>
            {post.author && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span>By {post.author.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Main Banner Image */}
        <div className="relative w-full h-[300px] md:h-[480px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl mb-12 glow-border max-w-5xl">
          <Image 
            src={post.image} 
            alt={post.title} 
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            priority
          />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-7xl">
          {/* Table of Contents Sidebar */}
          {headings.length > 0 && (
            <aside className="lg:col-span-4 lg:sticky lg:top-28 order-2 lg:order-1 bg-slate-950/40 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
              <h3 className="text-white font-display font-extrabold text-sm mb-4 uppercase tracking-wider">
                Table of Contents
              </h3>
              <nav className="space-y-3">
                {headings.map((h, index) => (
                  <a
                    key={index}
                    href={`#${h.id}`}
                    className="block text-xs font-semibold text-slate-400 hover:text-accent transition-colors hover:translate-x-1 duration-200 transform"
                  >
                    {h.text}
                  </a>
                ))}
              </nav>
            </aside>
          )}

          {/* Article Body and FAQs */}
          <div className={`${headings.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'} order-1 lg:order-2 max-w-3xl`}>
          <article className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-headings:font-display prose-p:text-slate-300 prose-a:text-accent hover:prose-a:text-accent-blue prose-strong:text-white prose-li:text-slate-300 prose-blockquote:border-l-accent prose-blockquote:bg-slate-900/30 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-slate-200 leading-relaxed mb-16">
              {/* TL;DR Quick Answer Box — AEO optimized direct-answer block */}
              <div className="not-prose mb-8 flex gap-4 items-start bg-blue-500/5 border border-blue-500/20 rounded-2xl p-5">
                <BookOpen className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-blue-400 mb-1">Quick Answer</p>
                  <p className="text-sm text-slate-200 leading-relaxed font-medium">{post.excerpt}</p>
                </div>
              </div>
              <div 
                className="pt-4"
                dangerouslySetInnerHTML={{ __html: parsedContent }}
              />
            </article>

            {/* FAQ Accordion Section (AEO optimized) */}
            {post.faqs && post.faqs.length > 0 && (
              <section className="mb-16 border-t border-white/10 pt-12">
                <h3 className="text-white text-2xl md:text-3xl font-display font-extrabold mb-6">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {post.faqs.map((faq: any, idx: number) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div 
                        key={idx}
                        className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                          isOpen 
                            ? 'border-accent/40 bg-slate-900/60 shadow-lg shadow-accent/5' 
                            : 'border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-slate-900/40'
                        }`}
                      >
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-accent"
                          aria-expanded={isOpen}
                          aria-controls={`blog-faq-answer-${idx}`}
                        >
                          <span className="text-sm font-bold text-white pr-4">
                            {faq.q}
                          </span>
                          <ChevronDown 
                            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-accent' : ''
                            }`} 
                          />
                        </button>

<div
  id={`blog-faq-answer-${idx}`}
  hidden={!isOpen}
  className="p-6 pt-0 border-t border-white/5 text-xs text-slate-300 leading-relaxed font-semibold"
>
  {faq.a}
</div>

                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Interactive Share & CTA Section */}
            <div className="mb-16 border-t border-white/10 pt-12">
              <div className="flex flex-col md:flex-row gap-8 items-center justify-between bg-slate-900/30 border border-white/5 p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
                <div className="z-10 flex-1 text-center md:text-left">
                  <h3 className="text-white text-2xl font-display font-extrabold mb-2">Enjoyed this article?</h3>
                  <p className="text-slate-400 text-sm">Share it with your network or contact us for more engineering insights.</p>
                </div>
                <div className="z-10 flex flex-wrap gap-4 justify-center md:justify-end">
                  <button 
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: post.title,
                          url: window.location.href,
                        });
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert("Link copied to clipboard!");
                      }
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors text-sm cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                  <a 
                    href="mailto:contact@slingverse.in"
                    className="flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-blue text-white font-bold rounded-xl transition-colors shadow-lg shadow-accent/20 text-sm cursor-pointer"
                  >
                    <Mail className="w-4 h-4" /> Contact Us
                  </a>
                </div>
              </div>
            </div>

            {/* Author box / E-E-A-T Credentials */}
            <div className="border border-white/10 bg-slate-950/40 backdrop-blur-md rounded-[2rem] p-8 md:p-10 shadow-xl glow-border">
              <h4 className="text-white text-xs font-black uppercase tracking-widest mb-6">About the Author</h4>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-white/10 shrink-0 bg-slate-900 shadow-inner">
                  {post.author?.image ? (
                    <Image 
                      src={post.author.image} 
                      alt={post.author.name} 
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-400">
                      <User className="w-10 h-10" />
                    </div>
                  )}
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-white text-xl font-bold font-display mb-1">
                    {post.author?.name || "SlingVerse Contributor"}
                  </h3>
                  <p className="text-accent text-xs font-bold uppercase tracking-wider mb-3">
                    {post.author?.role || "Engineering Group"}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {post.author?.bio || "Expert technologist specializing in software development, AI automation, web engineering, and product delivery."}
                  </p>
                  {post.FollowLink && post.FollowLink.name && (() => {
                    const nameStr = post.FollowLink.name;
                    const urlRegex = /(https?:\/\/[^\s]+)/g;
                    const match = nameStr.match(urlRegex);
                    let followUrl = '';
                    let followText = '';
                    if (match) {
                      followUrl = match[0];
                      followText = nameStr.replace(followUrl, '').replace(/\s*-\s*$/, '').trim();
                    } else {
                      followText = nameStr;
                    }
                    return (
                      <div className="mt-4 text-sm text-slate-400 flex flex-wrap items-center gap-1">
                        <span>{followText}</span>
                        <a
                          href={followUrl || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 underline transition-colors cursor-pointer inline-flex items-center gap-1 font-semibold break-all"
                        >
                          {followUrl}
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Related Articles — Internal Linking for SEO/GEO */}
            {relatedPosts.length > 0 && (
              <section className="mt-4 border-t border-white/10 pt-12 mb-8">
                <h3 className="text-white text-2xl font-display font-extrabold mb-6 flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-accent" />
                  Related Reading
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedPosts.map((related: any) => (
                    <Link
                      key={related.slug}
                      href={`/blog/${related.slug}`}
                      className="group block bg-slate-950/40 border border-white/10 hover:border-accent/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
                    >
                      <div className="relative h-32 overflow-hidden">
                        <Image
                          src={related.image}
                          alt={related.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2 block">{related.category}</span>
                        <h4 className="text-white text-sm font-bold leading-snug line-clamp-2 group-hover:text-accent transition-colors">{related.title}</h4>
                        <p className="text-slate-500 text-xs mt-2">{related.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default BlogDetailsPage;
