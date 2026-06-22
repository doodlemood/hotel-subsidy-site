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
import ApplicationRoadmap from '../components/home/ApplicationRoadmap';
import { SEO_ROUTES } from '../constants/seo';
import { POLICY, APPLICATION_STEPS } from '../constants/policy';

export default function ApplyPage() {
  const seo = SEO_ROUTES.apply;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'How to Apply', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <HowToJsonLd
        name="How to apply for Maharashtra tourism subsidy"
        description={seo.description}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Step-by-Step"
        title={`How to apply under Maharashtra Tourism Policy 2024`}
        subtitle={`Complete application guide for hotel developers: contact our team, stamp duty exemption, DoT NOC for FSI, building sanction, PRC after sanction, and annual incentive claims.`}
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>Overview: Maharashtra tourism subsidy application process</ContentH2>
        <ContentP>
          Applying for hotel subsidies and tourism FSI under MTP 2024 requires coordination with
          the Directorate of Tourism and your local planning authority.{' '}
          <strong>Contact Hotel Subsidy Solutions first</strong> — we manage the sequence from
          stamp duty NOC prior to land purchase, then DoT NOC, building sanction, and PRC registration.
        </ContentP>

        <Callout>
          <strong>Correct sequence:</strong> Stamp duty NOC (prior to land purchase) → DoT NOC for
          FSI → Building sanction → PRC after sanction. Never purchase or register land without the
          stamp duty NOC from the Directorate of Tourism.
        </Callout>

        {APPLICATION_STEPS.map((step) => (
          <div key={step.step}>
            <ContentH2>
              Step {step.step}: {step.title}
            </ContentH2>
            <ContentP>{step.desc}</ContentP>
          </div>
        ))}

        <ContentH2>Documents required for DoT NOC & PRC (after building sanction)</ContentH2>
        <ContentList
          items={[
            'Detailed Project Report (DPR) with cost breakdown and employment projections',
            'Land ownership documents or registered lease agreement (minimum tenure as per policy)',
            'Entity registration (Company/LLP/Partnership deed)',
            'PAN, GST registration, and bank account details',
            'Sanctioned architectural plans from planning authority (required for PRC)',
            'DoT NOC letter (obtained before building sanction application)',
            'Architectural plans and room count details (minimum 10 rooms for hotels)',
            'Term loan sanction letter (if applicable, for interest subvention)',
          ]}
        />

        <ContentH2>Where to apply</ContentH2>
        <ContentP>
          Applications are submitted to the {POLICY.nodalAgency} through the {POLICY.portal}.
          MTDC supports tourism infrastructure development but DoT is the nodal agency for
          incentive registration and eligibility certificates.
        </ContentP>

        <ContentH2>Annual incentive claims after commercial operations</ContentH2>
        <ContentList
          items={[
            'Capital subsidy: CA-certified FCI statement + purchase invoices + bank statements',
            'SGST reimbursement: SGST returns + net tax paid certificate',
            'Electricity duty: Electricity bills showing commercial vs industrial rate differential',
            'Interest subvention: Loan account statement showing interest paid on term loan',
            'All claims submitted annually to DoT within prescribed timelines',
          ]}
        />
      </ContentSection>
      <ApplicationRoadmap />
    </>
  );
}
