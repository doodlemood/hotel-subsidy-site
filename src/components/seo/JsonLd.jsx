import { FAQ_ITEMS, SITE, POLICY, APPLICATION_STEPS, ADVISORY_STATES } from '../../constants/policy';

const LOGO_URL = `${SITE.domain}/favicon.svg`;
const OG_IMAGE = `${SITE.domain}/og-image.png`;

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE.domain}/#organization`,
    name: SITE.name,
    url: SITE.domain,
    logo: LOGO_URL,
    image: OG_IMAGE,
    telephone: `+91${SITE.phone}`,
    description: SITE.tagline,
    areaServed: [
      { '@type': 'Country', name: 'India' },
      ...ADVISORY_STATES.map((name) => ({ '@type': 'State', name, containedInPlace: { '@type': 'Country', name: 'India' } })),
    ],
    serviceType: 'State Tourism Policy Advisory for Hotel Developers',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+91${SITE.phone}`,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    knowsAbout: [
      'State Tourism Policies India',
      'Gujarat Tourism Policy 2021-25',
      'Rajasthan Tourism Unit Policy 2025',
      'Rajasthan Investment Promotion Scheme RIPS 2024',
      'Karnataka Tourism Policy 2024-29',
      'Andhra Pradesh Tourism Policy 2024-29',
      'Telangana Tourism Policy 2025-30',
      'Madhya Pradesh Tourism Policy 2025',
      'Maharashtra Tourism Policy 2024',
      'Hotel Capital Investment Subsidy',
      'Stamp Duty Exemption Tourism',
      'SGST and GST Reimbursement Hotels',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebSiteJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.domain}/#website`,
    name: SITE.name,
    url: SITE.domain,
    description: SITE.tagline,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.domain}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({ items = FAQ_ITEMS }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebPageJsonLd({ title, description, path, about }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${SITE.domain}${path === '/' ? '' : path}`,
    isPartOf: { '@id': `${SITE.domain}/#website` },
    about: { '@type': 'GovernmentService', name: about ?? POLICY.name },
    inLanguage: 'en-IN',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ArticleJsonLd({ post, path }) {
  const url = `${SITE.domain}${path}`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: OG_IMAGE,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt ?? post.publishedAt,
    author: { '@type': 'Organization', name: post.author, url: SITE.domain },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.domain,
      logo: { '@type': 'ImageObject', url: LOGO_URL },
    },
    articleSection: post.category,
    about: { '@type': 'GovernmentService', name: POLICY.name },
    inLanguage: 'en-IN',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HowToJsonLd({ steps = APPLICATION_STEPS, name, description }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((item) => ({
      '@type': 'HowToStep',
      position: item.step,
      name: item.title,
      text: item.desc,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ItemListJsonLd({ items, name }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: `${SITE.domain}${item.path}`,
      description: item.description,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.domain}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
