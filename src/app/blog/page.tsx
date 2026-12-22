import BlogPage from '../../components/pages/BlogPage';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import { defaultContent } from '@/data/defaultContent';
import { mergeBlogPosts } from '@/lib/blogPosts';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  const globalData = await fetchStrapi('global-data') || {};
  return generateSeoMetadata(
    'Blog & Insights | SlingVerse - Technology & Process Engineering',
    'Read the latest thoughts, tutorials, and insights on AI automation, SaaS architecture, and custom software development from the engineering team at SlingVerse.',
    '/blog',
    globalData.blogPage?.seo
  );
}

export default async function BlogRoute() {
  const globalData = await fetchStrapi('global-data') || {};
  const blogPosts = mergeBlogPosts(globalData.blogPosts, defaultContent.blogPosts);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.slingverse.in/"
    },{
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://www.slingverse.in/blog"
    }]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <BlogPage posts={blogPosts} />
    </>
  );
}
