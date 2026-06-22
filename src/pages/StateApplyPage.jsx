import { Link, Navigate, useLocation } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd, HowToJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, {
  ContentH2,
  ContentP,
  ContentList,
  Callout,
} from '../components/shared/ContentSection';
import { getStateApplyByPath } from '../constants/state-apply-routes';
import { getStateGeo } from '../constants/state-geo';

export default function StateApplyPage() {
  const { pathname } = useLocation();
  const apply = getStateApplyByPath(pathname);

  if (!apply) return <Navigate to="/state-tourism-policies" replace />;

  const { state, seo, documents } = apply;
  const geo = getStateGeo(state.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'State Policies', path: '/state-tourism-policies' },
    { name: state.stateName, path: state.path },
    { name: 'How to Apply', path: apply.path },
  ];

  return (
    <>
      <Seo {...seo} path={apply.path} {...geo} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={apply.path} />
      <HowToJsonLd
        steps={state.applicationSteps}
        name={`How to apply for ${state.stateName} tourism subsidies`}
        description={seo.description}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge={state.shortName}
        title={`How to apply for ${state.stateName} tourism subsidy`}
        subtitle={`Step-by-step application guide under ${state.policyName} — registration, approvals, and incentive claims for hotel & resort developers.`}
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>Overview — {state.stateName} tourism subsidy application</ContentH2>
        <ContentP>
          Applying for hotel incentives under {state.policyName} requires coordination with{' '}
          {state.nodalAgency}.{' '}
          <strong>Contact Hotel Subsidy Solutions first</strong> — we manage eligibility review,
          registration sequence, and claim filings so benefits are not lost to wrong filing order.
        </ContentP>

        <Callout>
          <strong>Before land purchase:</strong> {state.stampDuty.timing}. Verify destination or
          zone classification with the nodal agency before committing capital.{' '}
          <Link to={state.path} className="link-accent hover:underline">
            Read the full {state.stateName} policy guide →
          </Link>
        </Callout>

        {state.applicationSteps.map((step) => (
          <div key={step.step}>
            <ContentH2>
              Step {step.step}: {step.title}
            </ContentH2>
            <ContentP>{step.desc}</ContentP>
          </div>
        ))}

        <ContentH2>Documents typically required</ContentH2>
        <ContentList items={documents} />

        <ContentH2>Where to apply</ContentH2>
        <ContentP>
          Applications are submitted through {state.portal} under {state.nodalAgency}.{' '}
          <a
            href={state.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent hover:underline"
          >
            Official {state.stateName} tourism portal →
          </a>
        </ContentP>

        <ContentH2>After commercial operations — annual claims</ContentH2>
        <ContentList
          items={[
            'Capital subsidy: CA-certified FCI statement + eligible purchase invoices',
            'Stamp duty: reimbursement claim with registration documents (where applicable)',
            'SGST/GST reimbursement: returns and net tax paid certificates',
            'Electricity duty: bills showing exemption period',
            'Interest subvention: loan account statements (if applicable)',
            'Annual compliance certificates per state policy requirements',
          ]}
        />

        <Callout>
          Need help with your {state.stateName} project?{' '}
          <a href="/#contact" className="link-accent hover:underline">
            Submit a project inquiry
          </a>{' '}
          or call our advisory team for eligibility review.
        </Callout>
      </ContentSection>
    </>
  );
}
