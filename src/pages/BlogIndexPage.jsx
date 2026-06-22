import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd, ItemListJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, { ContentH2, ContentP } from '../components/shared/ContentSection';
import { BlogCard } from '../components/shared/ContentCard';
import { BLOG_POSTS } from '../constants/blogs';
import { SEO_ROUTES } from '../constants/seo';

export default function BlogIndexPage() {
  const seo = SEO_ROUTES.blog;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <ItemListJsonLd
        name="Maharashtra Tourism Policy Blog"
        items={BLOG_POSTS.map((post) => ({
          name: post.title,
          path: `/blog/${post.slug}`,
          description: post.description,
        }))}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Insights"
        title="Maharashtra tourism policy blog — guides & analysis"
        subtitle="In-depth articles on MTP 2024 incentives, PRC applications, stamp duty savings, FSI rules, mega projects, and agro-tourism subsidies for hotel developers."
        dark
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>Latest articles</ContentH2>
        <ContentP>
          Practical guides written for hotel developers, resort owners, and tourism entrepreneurs
          navigating Maharashtra Tourism Policy 2024.
        </ContentP>

        <div className="grid gap-6 sm:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <ContentH2>Explore by topic</ContentH2>
        <ContentP>
          Read our dedicated guides on{' '}
          <Link to="/fsi-waiver-hotels-maharashtra" className="link-accent hover:underline">
            FSI rules
          </Link>
          ,{' '}
          <Link to="/stamp-duty-exemption-tourism" className="link-accent hover:underline">
            stamp duty exemption
          </Link>
          ,{' '}
          <Link to="/capital-investment-subsidy-hotels" className="link-accent hover:underline">
            capital subsidy
          </Link>
          , and{' '}
          <Link to="/cities" className="link-accent hover:underline">
            city-specific incentives
          </Link>
          .
        </ContentP>
      </ContentSection>
    </>
  );
}
