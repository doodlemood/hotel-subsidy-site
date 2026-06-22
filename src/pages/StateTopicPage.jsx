import { Link, Navigate, useLocation } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd, FaqJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, {
  ContentH2,
  ContentP,
  ContentList,
  InfoTable,
} from '../components/shared/ContentSection';
import {
  getGuideByPath,
  getStateGuidesByStateId,
  STATE_DISPLAY_NAMES,
} from '../constants/state-guide-pages';
import { getStateGeo } from '../constants/state-geo';

export default function StateTopicPage() {
  const { pathname } = useLocation();
  const topic = getGuideByPath(pathname);

  if (!topic) return <Navigate to="/state-tourism-policies" replace />;

  const geo = getStateGeo(topic.stateId);
  const stateName = STATE_DISPLAY_NAMES[topic.stateId] ?? topic.stateId;
  const relatedGuides = getStateGuidesByStateId(topic.stateId).filter(
    (g) => g.path !== topic.path,
  );
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'State Policies', path: '/state-tourism-policies' },
    { name: stateName, path: topic.policyPath },
    { name: topic.shortTitle ?? topic.badge, path: topic.path },
  ];

  const faqItems = topic.sections
    .filter((s) => s.h2)
    .slice(0, 4)
    .map((s) => ({
      question: s.h2.replace(/\?$/, ''),
      answer: s.paragraphs?.[0] ?? s.list?.join(' ') ?? '',
    }))
    .filter((f) => f.answer);

  return (
    <>
      <Seo {...topic.seo} path={topic.path} {...geo} />
      <WebPageJsonLd title={topic.seo.title} description={topic.seo.description} path={topic.path} />
      {faqItems.length > 0 && <FaqJsonLd items={faqItems} />}
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero badge={topic.badge} title={topic.title} subtitle={topic.subtitle} />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        {topic.sections.map((section) => (
          <div key={section.h2}>
            <ContentH2>{section.h2}</ContentH2>
            {section.paragraphs?.map((p) => (
              <ContentP key={p.slice(0, 48)}>{p}</ContentP>
            ))}
            {section.table && (
              <InfoTable headers={section.table.headers} rows={section.table.rows} />
            )}
            {section.list && <ContentList items={section.list} />}
            {section.links && (
              <ContentP>
                {section.links.map((link, i) => (
                  <span key={link.to}>
                    {i > 0 && ' · '}
                    <Link to={link.to} className="link-accent hover:underline">
                      {link.label}
                    </Link>
                  </span>
                ))}
              </ContentP>
            )}
          </div>
        ))}

        {relatedGuides.length > 0 && (
          <>
            <ContentH2>More {stateName} incentive guides</ContentH2>
            <ContentP>
              {relatedGuides.map((g, i) => (
                <span key={g.path}>
                  {i > 0 && ' · '}
                  <Link to={g.path} className="link-accent hover:underline">
                    {g.shortTitle ?? g.badge}
                  </Link>
                </span>
              ))}
            </ContentP>
          </>
        )}

        <ContentH2>Full state policy guide</ContentH2>
        <ContentP>
          <Link to={topic.policyPath} className="link-accent hover:underline">
            View complete {stateName} tourism policy guide →
          </Link>
        </ContentP>
      </ContentSection>
    </>
  );
}
