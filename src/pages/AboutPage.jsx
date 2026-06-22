import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, { ContentH2, ContentP, ContentList } from '../components/shared/ContentSection';
import { SEO_ROUTES } from '../constants/seo';
import { ADVISORY_STATES, POLICY, SITE } from '../constants/policy';

export default function AboutPage() {
  const seo = SEO_ROUTES.about;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="About Us"
        title="State tourism policy advisory for hotel developers across India"
        subtitle="We help hotel, resort, and homestay developers navigate tourism incentives in Maharashtra, Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, and Madhya Pradesh — from pre-land eligibility through registration and annual claims."
        dark
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>Who we are</ContentH2>
        <ContentP>
          <strong>{SITE.name}</strong> is a specialist advisory practice focused on state tourism
          policies for hotel and resort developers. We work across{' '}
          {ADVISORY_STATES.join(', ')} — securing nodal agency registrations, stamp duty relief,
          capital subsidy disbursements, and SGST/GST reimbursement claims under each state&apos;s
          notified framework.
        </ContentP>

        <ContentH2>What we do</ContentH2>
        <ContentList
          items={[
            'Cross-state eligibility review — zone, category, and benefit mapping before land commitment',
            'Maharashtra: stamp duty NOC prior to land purchase, DoT NOC for FSI, PRC via MAITRI portal',
            'Gujarat, Rajasthan, Karnataka, AP, Telangana & MP: state tourism registration and RIPS/RTUP-style filings',
            'Capital investment subsidy, SGST/GST reimbursement, and electricity duty claim support',
            'Subsidy estimation using our multi-state calculator and structured project intake',
            'Documentation, CA-certified statements, and annual compliance for incentive claims',
          ]}
        />

        <ContentH2>Why developers work with us</ContentH2>
        <ContentP>
          State tourism incentives are substantial — often 15–25% capital subsidy, 75–100% stamp duty
          relief, and multi-year SGST/GST reimbursement — but every state has different registration
          sequences, nodal agencies, and eligibility traps. In Maharashtra, stamp duty NOC must precede
          land purchase; in Rajasthan, you elect capital subsidy or SGST under RIPS, not both.
          Misordering filings can disqualify benefits. We manage the correct sequence for your state
          from day one.
        </ContentP>

        <ContentH2>Policy expertise</ContentH2>
        <ContentP>
          Our guides and calculator on this site are built from notified state tourism policies,
          investment promotion schemes, and nodal agency operational guidelines — with deepest
          coverage on {POLICY.name} (GR {POLICY.grNumber}, notified {POLICY.notifiedDate}) and
          comparable depth for Gujarat GTP, Rajasthan RTUP/RIPS, Karnataka KTP, APTP, Telangana TTP,
          and MP Tourism Policy 2025. Content is updated as policy interpretations evolve.
        </ContentP>

        <ContentH2>Get in touch</ContentH2>
        <ContentP>
          Call or WhatsApp us at <strong>{SITE.phone}</strong> to discuss your hotel project in any
          covered state, or submit the project intake form on our homepage. We respond to all
          inquiries within one business day.
        </ContentP>
      </ContentSection>
    </>
  );
}
