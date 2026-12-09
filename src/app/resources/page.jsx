// src/app/resources/page.jsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import { getAllBlogs, getReadTime } from '@/data/blogs';

export const metadata = {
  title: "Blog",
  alternates: { canonical: "/resources" },
  description: "Mortgage and homebuying guides from Drift Financial. Learn about preapproval, affordability, rates, refinancing, home equity and more.",
};

export default function BlogPage() {
  const posts = getAllBlogs();
  const [featured, ...rest] = posts;

  return (
    <main className="w-full min-h-screen bg-neutral-50 font-inter">
      <TopBar />

      {/* Hero Section */}
      <section className="w-full bg-P1-Navy rounded-b-3xl lg:rounded-b-[40px] pb-16 lg:pb-24 flex justify-center">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="w-full mt-2 lg:mt-4">
            <Header darkMode />
          </div>

          <div className="w-full flex flex-col items-center gap-6 lg:gap-8 px-6 lg:px-10 mt-10 lg:mt-16 text-center">
            {/* Badge */}
            <div className="px-4 py-1.5 lg:px-6 lg:py-2.5 rounded-[80px] outline outline-1 outline-offset-[-1px] outline-P2-Gold inline-flex justify-center items-center">
              <span className="text-center text-white text-[10px] lg:text-sm font-semibold tracking-wider uppercase font-inter leading-none">
                Drift Financial · Blog
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-white text-3xl lg:text-6xl font-semibold font-inter capitalize leading-tight">
              Insights &amp; <span className="text-P2-Gold font-playfair italic font-normal">Guides</span>
            </h1>

            {/* Subline */}
            <p className="max-w-[720px] text-neutral-300 text-sm lg:text-lg leading-relaxed">
              Practical guidance on buying, refinancing and making confident decisions about your home and mortgage.
            </p>
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="w-full py-12 lg:py-20 flex justify-center px-6 lg:px-10">
        <div className="w-full max-w-[1360px] flex flex-col gap-8 lg:gap-12">

          {/* Featured (latest) post */}
          {featured && (
            <Link
              href={featured.path}
              className="group bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-2"
            >
              <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:min-h-[420px] bg-neutral-200 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 lg:p-12 flex flex-col justify-center gap-4">
                <span className="self-start px-3 py-1 rounded-full bg-P2-Gold/10 border border-P2-Gold/20 text-P2-Gold text-[10px] lg:text-xs font-semibold uppercase tracking-wider">
                  Latest Article
                </span>
                <span className="text-P2-Gold text-[11px] lg:text-xs font-semibold uppercase tracking-widest">
                  {featured.month} · {getReadTime(featured)}
                </span>
                <h2 className="text-P1-Navy text-2xl lg:text-4xl font-semibold leading-tight group-hover:text-P2-Gold transition-colors">
                  {featured.title}
                </h2>
                <p className="text-neutral-600 text-sm lg:text-lg leading-relaxed">
                  {featured.excerpt}
                </p>
                <span className="pt-2 text-P1-Navy text-sm lg:text-base font-semibold group-hover:text-P2-Gold transition-colors">
                  Read article →
                </span>
              </div>
            </Link>
          )}

          {/* Remaining posts */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={post.path}
                  className="group bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative w-full aspect-[16/9] bg-neutral-200 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 lg:p-8 flex flex-col gap-3 flex-1">
                    <span className="text-P2-Gold text-[11px] lg:text-xs font-semibold uppercase tracking-widest">
                      {post.month} · {getReadTime(post)}
                    </span>
                    <h3 className="text-P1-Navy text-lg lg:text-xl font-semibold leading-snug group-hover:text-P2-Gold transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto pt-2 text-P1-Navy text-sm lg:text-base font-semibold group-hover:text-P2-Gold transition-colors">
                      Read article →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}