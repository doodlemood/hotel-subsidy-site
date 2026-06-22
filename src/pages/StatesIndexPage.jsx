import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd, ItemListJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, { ContentH2, ContentP, Callout } from '../components/shared/ContentSection';
import { StateCard } from '../components/shared/ContentCard';
import { STATES_INDEX, getAllStateEntries } from '../constants/state-policies';

export default function StatesIndexPage() {
  const seo = STATES_INDEX;
  const states = getAllStateEntries();
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'State Policies', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <ItemListJsonLd
        name="India state tourism policy guides"
        items={states.map((s) => ({
          name: `${s.stateName} tourism policy`,
          path: s.path,
          description: s.tagline,
        }))}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="India State Guides"
        title="State tourism policies for hotel &amp; resort developers"
        subtitle="Detailed incentive guides for Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, Madhya Pradesh, and Maharashtra — capital subsidy, stamp duty, SGST/GST, and application processes."
        dark
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>Choose your state</ContentH2>
        <ContentP>
          Tourism incentives in India are set at the state level. Each policy offers a different mix
          of capital subsidy, stamp duty relief, GST/SGST reimbursement, electricity concessions,
          and development benefits. Select your state for a full policy breakdown with fiscal
          tables, eligibility rules, application steps, and FAQs.
        </ContentP>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {states.map((state) => (
            <StateCard key={state.slug} state={state} />
          ))}
        </div>

        <Callout>
          <strong>We advise on all seven state policies listed above.</strong> From Maharashtra
          stamp duty NOC and PRC registration to Gujarat destination eligibility, Rajasthan RTUP/RIPS
          elections, and Karnataka location-based capital rates — contact us for eligibility review,
          documentation, and incentive claims in any covered state.
        </Callout>

        <ContentH2>Not sure which state offers the best package?</ContentH2>
        <ContentP>
          Incentive value depends on project location, FCI, zone classification, and unit category —
          not headline percentages alone. Use our{' '}
          <Link to="/hotel-subsidy-calculator" className="link-accent hover:underline">
            multi-state subsidy calculator
          </Link>{' '}
          to compare estimates, or{' '}
          <a href="/#contact" className="link-accent hover:underline">
            request a cross-state comparison
          </a>{' '}
          for your specific hotel or resort project.
        </ContentP>
      </ContentSection>
    </>
  );
}
