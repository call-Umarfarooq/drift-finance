// src/app/resources/[slug]/page.jsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import {
  blogs,
  getBlogBySlug,
  getRelatedBlogs,
  getReadTime,
  BLOG_DISCLAIMER,
} from '@/data/blogs';

// Build all 6 articles as static pages; unknown slugs return 404
export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  // SEO title, meta description and keyword come from the document.
  // `absolute` stops the site's title template from adding the brand name twice.
  return {
    title: { absolute: post.seoTitle },
    description: post.metaDescription,
    keywords: [post.primaryKeyword],
    alternates: { canonical: post.path },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      type: 'article',
      url: post.path,
      authors: [post.author],
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

// Renders one content block from data/blogs.js
function ContentBlock({ block }) {
  if (block.type === 'h2') {
    return (
      <h2
        id={block.id}
        className="text-P1-Navy text-xl lg:text-2xl font-bold font-inter border-b border-neutral-100 pb-2 mt-4 scroll-mt-6 flex items-center gap-3"
      >
        <span className="w-1.5 h-6 lg:h-7 rounded-full bg-P2-Gold shrink-0" aria-hidden="true" />
        {block.text}
      </h2>
    );
  }

  if (block.type === 'ul') {
    return (
      <ul className="flex flex-col gap-2 text-neutral-600 text-sm lg:text-base leading-relaxed pl-5 list-disc marker:text-P2-Gold">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
      {block.text}
    </p>
  );
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const headings = post.content.filter((block) => block.type === 'h2');
  const related = getRelatedBlogs(post.slug, 2);
  const readTime = getReadTime(post);

  // Article structured data for search engines
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    keywords: post.primaryKeyword,
    image: `https://www.driftfinancial.com${post.image}`,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'Drift Financial LLC' },
    mainEntityOfPage: `https://www.driftfinancial.com${post.path}`,
  };

  return (
    <main className="w-full min-h-screen bg-neutral-50 font-inter">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <TopBar />

      {/* Hero Section */}
      <section className="w-full bg-P1-Navy rounded-b-3xl lg:rounded-b-[40px] pb-16 lg:pb-24 flex justify-center">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="w-full mt-2 lg:mt-4">
            <Header darkMode />
          </div>

          <div className="w-full flex flex-col items-center gap-6 lg:gap-8 px-6 lg:px-10 mt-10 lg:mt-16 text-center">
            {/* Back link */}
            <Link
              href="/resources"
              className="text-neutral-300 hover:text-P2-Gold text-xs lg:text-sm font-semibold transition-colors inline-flex items-center gap-2"
            >
              <span aria-hidden="true">←</span> All articles
            </Link>

            {/* Badge */}
            <div className="px-4 py-1.5 lg:px-6 lg:py-2.5 rounded-[80px] outline outline-1 outline-offset-[-1px] outline-P2-Gold inline-flex justify-center items-center">
              <span className="text-center text-white text-[10px] lg:text-sm font-semibold tracking-wider uppercase font-inter leading-none">
                Drift Financial · {post.month}
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-[1000px] text-white text-3xl lg:text-5xl font-semibold font-inter leading-tight">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="max-w-[760px] text-neutral-300 text-sm lg:text-lg leading-relaxed">
              {post.excerpt}
            </p>

            {/* Meta */}
            <p className="text-P2-Gold text-xs lg:text-base font-semibold font-inter uppercase tracking-widest mt-2">
              {post.month} · {post.author} · {readTime}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="w-full flex justify-center px-6 lg:px-10 -mt-8 lg:-mt-12">
        <div className="relative w-full max-w-[1360px] aspect-[16/9] lg:aspect-[21/9] rounded-3xl overflow-hidden shadow-md bg-neutral-200">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(min-width: 1360px) 1360px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full py-12 lg:py-20 flex justify-center px-6 lg:px-10">
        <div className="w-full max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Sticky Sidebar Navigation (lg:col-span-4) */}
          <aside className="lg:col-span-4 sticky top-6 bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm hidden lg:flex flex-col gap-6">
            <h3 className="text-P1-Navy text-base font-bold uppercase tracking-wider border-b border-neutral-100 pb-3">
              In This Article
            </h3>
            <nav className="flex flex-col gap-2.5">
              {headings.map((heading) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className="text-neutral-500 hover:text-P2-Gold text-sm font-semibold transition-all duration-200 pl-3 border-l-2 border-transparent hover:border-P2-Gold hover:pl-4 flex items-center gap-2"
                >
                  {heading.text}
                </a>
              ))}
              <a
                href="#sources"
                className="text-neutral-500 hover:text-P2-Gold text-sm font-semibold transition-all duration-200 pl-3 border-l-2 border-transparent hover:border-P2-Gold hover:pl-4 flex items-center gap-2"
              >
                Sources
              </a>
            </nav>
          </aside>

          {/* Article (lg:col-span-8) */}
          <article className="lg:col-span-8 bg-white border border-neutral-200 rounded-3xl p-6 lg:p-12 shadow-sm flex flex-col gap-5">
            {post.content.map((block, index) => (
              <ContentBlock key={block.id || index} block={block} />
            ))}

            {/* Important Note */}
            <div className="bg-P2-Gold/10 border border-P2-Gold/20 rounded-2xl p-5 mt-6 flex items-start gap-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-P2-Gold shrink-0 mt-0.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <div className="flex flex-col gap-1">
                    <h4 className="text-P1-Navy text-sm lg:text-base font-bold uppercase tracking-wider">
                    Important Note
                    </h4>
                    <p className="text-neutral-700 text-xs lg:text-sm leading-relaxed">
                    {BLOG_DISCLAIMER}
                    </p>
                </div>
                </div>

            {/* Sources */}
            <section id="sources" className="flex flex-col gap-3 scroll-mt-6 mt-2">
              <h4 className="text-P1-Navy text-sm lg:text-base font-bold uppercase tracking-wider border-b border-neutral-100 pb-2">
                Sources
              </h4>
              <ul className="flex flex-col gap-2 text-sm lg:text-base pl-5 list-disc marker:text-P2-Gold">
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-P1-Navy hover:text-P2-Gold font-semibold hover:underline break-words"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </section>

      {/* More Articles */}
      {related.length > 0 && (
        <section className="w-full pb-12 lg:pb-20 flex justify-center px-6 lg:px-10">
          <div className="w-full max-w-[1360px] flex flex-col gap-6 lg:gap-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-P1-Navy text-2xl lg:text-4xl font-semibold font-inter capitalize leading-tight">
                More <span className="text-P2-Gold font-playfair italic font-normal">Articles</span>
              </h2>
              <Link
                href="/resources"
                className="text-P1-Navy hover:text-P2-Gold text-sm lg:text-base font-semibold whitespace-nowrap transition-colors"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={item.path}
                  className="group bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative w-full aspect-[16/9] bg-neutral-200 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 lg:p-8 flex flex-col gap-3 flex-1">
                    <span className="text-P2-Gold text-[11px] lg:text-xs font-semibold uppercase tracking-widest">
                      {item.month} · {getReadTime(item)}
                    </span>
                    <h3 className="text-P1-Navy text-lg lg:text-2xl font-semibold leading-snug group-hover:text-P2-Gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
                      {item.excerpt}
                    </p>
                    <span className="mt-auto pt-2 text-P1-Navy text-sm lg:text-base font-semibold group-hover:text-P2-Gold transition-colors">
                      Read article →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
      <Footer />
    </main>
  );
}