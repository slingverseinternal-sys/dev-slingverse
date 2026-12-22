"use client";

import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight, ExternalLink, CircleHelp } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { ContentListingPage } from './ContentListingPage';

interface BlogPageProps {
  onBackToHome?: () => void;
  posts?: any[];
}

const SAMPLE_BLOGS = [
  {
    id: 1,
    title: "Scaling Next.js Applications for Enterprise",
    category: "Engineering",
    date: "Oct 12, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    excerpt: "Learn the core architectural patterns and infrastructure choices for scaling a Next.js App Router application to handle millions of daily active users.",
    iconName: "Server",
  },
  {
    id: 2,
    title: "The Future of RAG: Beyond Simple Vector Search",
    category: "Artificial Intelligence",
    date: "Sep 28, 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
    excerpt: "Retrieval-Augmented Generation is evolving. We explore hybrid search, graph databases, and self-querying retrievers that are setting the new standard.",
    iconName: "BrainCircuit",
  },
  {
    id: 3,
    title: "Designing for the Void: Dark Mode Aesthetics",
    category: "Design",
    date: "Sep 15, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    excerpt: "How to effectively use glassmorphism, dynamic glowing borders, and cosmic themes to create premium UI experiences that don't strain the eyes.",
    iconName: "Palette",
  },
  {
    id: 4,
    title: "Migrating from REST to tRPC: A Post-Mortem",
    category: "Architecture",
    date: "Aug 30, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
    excerpt: "Our journey migrating a massive monolithic REST API to end-to-end typesafe tRPC. The wins, the gotchas, and why we aren't looking back.",
    iconName: "Code2",
  },
  {
    id: 5,
    title: "Building Resilient Cloud Infrastructures",
    category: "Cloud",
    date: "Aug 14, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    excerpt: "A deep dive into multi-region deployments, automated failovers, and chaos engineering practices to ensure 99.999% uptime.",
    iconName: "CloudCog",
  },
  {
    id: 6,
    title: "The state of WebGL in modern browsers",
    category: "Engineering",
    date: "Jul 22, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    excerpt: "How Three.js and raw WebGL shaders are pushing the boundaries of web experiences, while maintaining steady 60fps performance.",
    iconName: "Box",
  }
];

const BlogPage: React.FC<BlogPageProps> = ({ onBackToHome, posts = [] }) => {
  const router = useRouter();

  const activePosts = useMemo(() => {
    return posts.length ? posts : SAMPLE_BLOGS;
  }, [posts]);

  // Extract categories dynamically from current posts list
  const filters = useMemo(() => {
    const categories = new Set<string>();
    activePosts.forEach((post: any) => {
      if (post.category) {
        categories.add(post.category);
      }
    });
    if (categories.size === 0) {
      return ["All", "Engineering", "Artificial Intelligence", "Design", "Architecture", "Cloud"];
    }
    return ["All", ...Array.from(categories)];
  }, [activePosts]);

  const renderBlogCard = (blog: any, index: number) => {
    return (
      <motion.article
        key={blog.id}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        onClick={() => router.push(`/blog/${blog.slug || blog.id}`)}
        className="bg-slate-950/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/10 flex flex-col hover:border-accent/30 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-all duration-300 cursor-pointer shadow-xl shadow-slate-900/20 glow-border group"
      >
        {/* Image Header */}
        <div className="relative h-56 overflow-hidden">
          <Image 
            src={blog.image} 
            alt={blog.title} 
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={index < 3}
          />
          
          {/* Category Badge */}
          <div className="absolute top-6 right-6 z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-accent text-xs font-bold uppercase tracking-widest">
              <CircleHelp className="w-4 h-4" aria-hidden="true" />
              {blog.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex-1 flex flex-col">
          <div className="flex items-center gap-3 mb-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              <span>{blog.date || blog.publishedDate}</span>
            </div>
            <span className="text-white/20">•</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-accent-blue" />
              <span>{blog.readTime}</span>
            </div>
          </div>

          <h3 className="text-xl md:text-2xl font-display font-extrabold text-white leading-tight mb-4 group-hover:text-accent transition-colors">
            {blog.title}
          </h3>
          
          <p className="text-slate-300 text-sm leading-relaxed mb-8 flex-1">
            {blog.excerpt}
          </p>

          {blog.FollowLink && blog.FollowLink.name && (
            <div className="mb-6 text-xs text-slate-400 flex flex-wrap items-center gap-1">
              <span>{(() => {
                const nameStr = blog.FollowLink.name;
                const urlRegex = /(https?:\/\/[^\s]+)/g;
                const match = nameStr.match(urlRegex);
                return match 
                  ? nameStr.replace(match[0], '').replace(/\s*-\s*$/, '').trim() 
                  : nameStr;
              })()}</span>
              <a
                href={(() => {
                  const nameStr = blog.FollowLink.name;
                  const urlRegex = /(https?:\/\/[^\s]+)/g;
                  const match = nameStr.match(urlRegex);
                  return match ? match[0] : '#';
                })()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-blue-400 hover:text-blue-300 underline transition-colors cursor-pointer inline-flex items-center gap-1 font-semibold break-all"
              >
                {(() => {
                  const nameStr = blog.FollowLink.name;
                  const urlRegex = /(https?:\/\/[^\s]+)/g;
                  const match = nameStr.match(urlRegex);
                  return match ? match[0] : '';
                })()}
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          )}

          <div className="border-t border-white/10 pt-6 mt-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900/60 border border-white/10 flex items-center justify-center">
                <DynamicIcon name={blog.iconName} className="w-5 h-5 text-accent" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                {blog.author?.name || "SlingVerse Team"}
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors group-hover:translate-x-1" />
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <ContentListingPage
      heroBadge="ENGINEERING BLOG"
      heroTitle={<>Our Latest <span className="text-accent">Articles</span></>}
      heroDescription="Dive into our thoughts on AI engineering, frontend architecture, and building products at scale."
      heroSummary="Read our technical breakdowns and deep dives on software development. From migrating databases to integrating massive language models, we share our real-world findings and architectural blueprints."
      checklistItems={[
        "Architecture Breakdowns",
        "AI Integration Guides",
        "Performance Tuning",
        "Engineering Best Practices"
      ]}
      sourcePage="Blog"
      items={activePosts}
      filters={filters}
      filterKey="category"
      searchKeys={["title", "excerpt", "category"]}
      renderCard={renderBlogCard}
      onBackToHome={onBackToHome}
      emptyStateText="No matching articles found matching your criteria"
    />
  );
};

export default BlogPage;
