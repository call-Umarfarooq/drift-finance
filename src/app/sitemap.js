import { blogs } from '@/data/blogs';

const BASE_URL = 'https://www.driftfinancial.com';

export default function sitemap() {
  const pages = [
    '', '/about-us', '/finance-services', '/conventional-loan', '/fha-loans',
    '/va-loans', '/heloc', '/dscr-loans', '/non-qm-loans', '/finance-education',
    '/testimonials', '/achievements', '/mortgage-calculator', '/careers',
    '/contact', '/privacy-policy', '/terms-and-conditions', '/licensing', '/resources',
  ].map((path) => ({ url: `${BASE_URL}${path}` }));

  const articles = blogs.map((post) => ({ url: `${BASE_URL}${post.path}` }));

  return [...pages, ...articles];
}