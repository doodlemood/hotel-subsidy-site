import { Link, Navigate, useParams } from 'react-router-dom';
import { Calendar, Clock, User } from 'lucide-react';
import Seo from '../components/seo/Seo';
import { ArticleJsonLd, BreadcrumbJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, { ContentH2 } from '../components/shared/ContentSection';
import BlogContent from '../components/shared/BlogContent';
import { BlogCard } from '../components/shared/ContentCard';
import { getBlogBySlug, getRelatedPosts } from '../constants/blogs';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  if (!post) return <Navigate to="/blog" replace />;

  const path = `/blog/${post.slug}`;
  const date = new Date(post.publishedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path },
  ];
  const related = getRelatedPosts(post.relatedSlugs ?? []);

  return (
    <>
      <Seo
        title={post.title}
        description={post.description}
        keywords={post.keywords}
        path={path}
        type="article"
        publishedAt={post.publishedAt}
        section={post.category}
      />
      <ArticleJsonLd post={post} path={path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge={post.category}
        title={post.title}
        subtitle={post.description}
        dark
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {post.readTime}
          </span>
        </div>

        <BlogContent sections={post.sections} />

        {related.length > 0 && (
          <>
            <ContentH2>Related articles</ContentH2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <BlogCard key={r.slug} post={r} />
              ))}
            </div>
          </>
        )}

        <div className="inline-cta p-6 sm:p-8 text-center">
          <p className="mb-3 text-sm text-slate-600">
            Ready to estimate incentives for your hotel project?
          </p>
          <Link
            to="/hotel-subsidy-calculator"
            className="btn-primary inline-flex rounded-xl px-6 py-3 text-sm font-bold text-white"
          >
            Try the subsidy calculator
          </Link>
        </div>
      </ContentSection>
    </>
  );
}
