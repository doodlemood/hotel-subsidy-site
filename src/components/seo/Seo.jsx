import { Helmet } from 'react-helmet-async';
import { getCanonical } from '../../constants/seo';
import { SITE } from '../../constants/policy';

const OG_IMAGE = `${SITE.domain}/og-image.png`;
const GSC_VERIFICATION = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;

export default function Seo({
  title,
  description,
  keywords,
  path = '/',
  type = 'website',
  publishedAt,
  modifiedAt,
  section,
  geoRegion = 'IN',
  geoPlacename = 'India',
  ogImageAlt,
}) {
  const canonical = getCanonical(path);
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  const articleModified = modifiedAt ?? publishedAt;
  const imageAlt = ogImageAlt ?? `${SITE.name} — state tourism policy advisory for hotel developers in India`;

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonical} />
      <link
        rel="alternate"
        type="application/rss+xml"
        title={`${SITE.name} Blog`}
        href={`${SITE.domain}/feed.xml`}
      />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {type === 'article' && publishedAt && (
        <>
          <meta property="article:published_time" content={publishedAt} />
          {articleModified && <meta property="article:modified_time" content={articleModified} />}
          <meta property="article:author" content={SITE.name} />
          {section && <meta property="article:section" content={section} />}
        </>
      )}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="geo.region" content={geoRegion} />
      <meta name="geo.placename" content={geoPlacename} />
      <meta name="author" content={SITE.name} />
      {GSC_VERIFICATION && (
        <meta name="google-site-verification" content={GSC_VERIFICATION} />
      )}
    </Helmet>
  );
}
