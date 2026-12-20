import React from 'react';
import type { BlogPostMeta } from '@/lib/types';
import { getTopicPillarBySlug } from '@/data/topics';

const SITE_URL = 'https://growthstackguide.com';

interface JsonLdProps {
  article: BlogPostMeta;
  breadcrumbs?: Array<{ name: string; url: string }>;
  faqs?: Array<{ question: string; answer: string }>;
}

function toAbsoluteUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) {
    return `${SITE_URL}/images/guides/freelance-client-onboarding-portal-crm.jpg`;
  }
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export default function JsonLd({ article, breadcrumbs, faqs }: JsonLdProps) {
  const pillar = getTopicPillarBySlug(article.category);
  const articleUrl = `${SITE_URL}/blog/${article.slug}/`;
  const effectiveFaqs = faqs && faqs.length > 0 ? faqs : article.faqs;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    inLanguage: 'en',
    isAccessibleForFree: true,
    articleSection: pillar?.title || article.category,
    keywords: article.tags.join(', '),
    author: {
      '@type': 'Person',
      name: article.author,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Growth Stack Guide',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/brand/logo.png`,
      },
    },
    datePublished: article.date,
    dateModified: article.updatedAt || article.verifiedDate || article.date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    image: toAbsoluteUrl(article.featuredImage),
  };

  const defaultBreadcrumbs = breadcrumbs || [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: pillar?.title || article.category, url: `${SITE_URL}/topics/${article.category}/` },
    { name: article.title, url: articleUrl },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: defaultBreadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: toAbsoluteUrl(crumb.url),
    })),
  };

  const faqSchema =
    effectiveFaqs && effectiveFaqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: effectiveFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
