import { useParams, Navigate, Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd, FaqJsonLd, HowToJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, {
  ContentH2,
  ContentH3,
  ContentP,
  ContentList,
  InfoTable,
  Callout,
} from '../components/shared/ContentSection';
import { getStateBySlug } from '../constants/state-policies';
import { getStateApplyPath } from '../constants/state-apply-routes';
import { SITE } from '../constants/policy';
import { getStateGeo } from '../constants/state-geo';
import { getStateGuidesByStateId } from '../constants/state-guide-pages';

export default function StatePolicyPage() {
  const { slug } = useParams();
  const state = getStateBySlug(slug);

  if (!state) {
    return <Navigate to="/state-tourism-policies" replace />;
  }

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'State Policies', path: '/state-tourism-policies' },
    { name: state.stateName, path: state.path },
  ];

  const howToName = `How to apply for ${state.stateName} tourism subsidies`;
  const geo = getStateGeo(state.slug);
  const applyPath = getStateApplyPath(state.slug);
  const guidePages = getStateGuidesByStateId(state.slug);

  return (
    <>
      <Seo {...state.seo} path={state.path} {...geo} />
      <WebPageJsonLd
        title={state.seo.title}
        description={state.seo.description}
        path={state.path}
        about={state.policyName}
      />
      {state.faqItems?.length > 0 && <FaqJsonLd items={state.faqItems} />}
      <HowToJsonLd
        steps={state.applicationSteps}
        name={howToName}
        description={state.seo.description}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge={state.shortName}
        title={state.heroTitle}
        subtitle={state.heroSubtitle}
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>What is the {state.policyName}?</ContentH2>
        {state.overview.map((para) => (
          <ContentP key={para.slice(0, 40)}>{para}</ContentP>
        ))}

        <Callout>{state.callout}</Callout>

        <ContentH2>Policy snapshot</ContentH2>
        <InfoTable
          headers={['Detail', 'Information']}
          rows={[
            ['Policy name', state.policyName],
            ['Short name', state.shortName],
            ['State', state.stateName],
            ['Notified', state.notifiedDate],
            ['Valid until', state.validUntil],
            ['Reference', state.grNumber],
            ['Nodal agency', state.nodalAgency],
            ['Application portal', state.portal],
          ]}
        />

        <ContentH2>Fiscal incentives at a glance</ContentH2>
        <InfoTable
          headers={['Incentive', 'Rate / benefit', 'How it works']}
          rows={state.fiscalIncentives}
        />

        {state.zones && (
          <>
            <ContentH2>Zones, regions &amp; categories in {state.stateName}</ContentH2>
            <ContentP>
              Incentive rates in {state.stateName} vary by location, project size, and unit
              category. Use the table below as a planning reference — confirm your classification
              with the nodal agency before land acquisition.
            </ContentP>
            <InfoTable headers={state.zoneHeaders} rows={state.zones} />
          </>
        )}

        <ContentH2>Eligible tourism units in {state.stateName}</ContentH2>
        {state.eligibleUnits.map((cat) => (
          <div key={cat.category}>
            <ContentH3>{cat.category}</ContentH3>
            <ContentP>{cat.units}</ContentP>
          </div>
        ))}

        <ContentH2>Capital investment subsidy rules</ContentH2>
        <ContentList items={state.capitalRules} />

        <ContentH2>Stamp duty &amp; registration in {state.stateName}</ContentH2>
        <ContentList
          items={[
            `Benefit: ${state.stampDuty.rate}`,
            `Applies to: ${state.stampDuty.appliesTo.join('; ')}`,
            `Timing: ${state.stampDuty.timing}`,
          ]}
        />

        {state.fsiOrFar && (
          <>
            <ContentH2>FSI / FAR &amp; development regulations</ContentH2>
            <ContentP>{state.fsiOrFar.summary}</ContentP>
            {state.fsiOrFar.note && <ContentP>{state.fsiOrFar.note}</ContentP>}
          </>
        )}

        <ContentH2>Non-fiscal benefits</ContentH2>
        <ContentList items={state.nonFiscalBenefits} />

        {guidePages.length > 0 && (
          <>
            <ContentH2>Incentive deep-dives — {state.stateName}</ContentH2>
            <ContentP>
              Detailed guides on stamp duty, capital subsidy, SGST/GST, heritage hotels, and
              location-specific incentives under {state.policyName}.
            </ContentP>
            <ContentP>
              {guidePages.map((g, i) => (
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

        <ContentH2>How to apply for {state.stateName} tourism subsidies</ContentH2>
        {applyPath && (
          <ContentP>
            <Link to={applyPath} className="link-accent font-medium hover:underline">
              Full step-by-step application guide for {state.stateName} →
            </Link>
          </ContentP>
        )}
        {state.applicationSteps.map((item) => (
          <div key={item.step} className="mb-6">
            <ContentH3>
              Step {item.step} — {item.title}
            </ContentH3>
            <ContentP>{item.desc}</ContentP>
          </div>
        ))}

        <ContentH2>Key conditions for all incentives</ContentH2>
        <ContentList items={state.keyConditions} />

        {state.faqItems?.length > 0 && (
          <>
            <ContentH2>Frequently asked questions — {state.stateName} hotel subsidies</ContentH2>
            {state.faqItems.map((item) => (
              <div key={item.question} className="mb-6">
                <ContentH3>{item.question}</ContentH3>
                <ContentP>{item.answer}</ContentP>
              </div>
            ))}
          </>
        )}

        <Callout>
          <strong>Advisory note:</strong> Incentive rates and eligibility change with government
          notifications. Verify current rules on the official {state.stateName} tourism portal before
          any land transaction or capital commitment. {SITE.name} can review your project eligibility
          — <a href="/#contact" className="link-accent hover:underline">request an assessment</a>.
        </Callout>

        <ContentH2>Official {state.stateName} tourism resources</ContentH2>
        <ContentP>
          <a
            href={state.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent hover:underline"
          >
            {state.nodalAgency} — official portal →
          </a>
        </ContentP>
      </ContentSection>
    </>
  );
}
