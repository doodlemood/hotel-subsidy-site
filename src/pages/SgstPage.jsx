import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, {
  ContentH2,
  ContentP,
  ContentList,
  InfoTable,
  Callout,
} from '../components/shared/ContentSection';
import { SEO_ROUTES } from '../constants/seo';
import { ZONES } from '../constants/policy';

export default function SgstPage() {
  const seo = SEO_ROUTES.sgst;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'SGST Refund', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Fiscal Incentive #4"
        title="SGST refund & reimbursement for hotels in Maharashtra"
        subtitle="MTP 2024 reimburses 50% to 100% of net SGST paid by eligible tourism units annually for 3–15 years, depending on zone and project classification. Total reimbursement is capped at eligible FCI."
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>What is SGST reimbursement for hotels?</ContentH2>
        <ContentP>
          Under the Maharashtra Tourism Policy 2024, eligible tourism units receive reimbursement
          of State Goods and Services Tax (SGST) actually paid on net basis. This is one of the
          most valuable long-term incentives — particularly for hotels in Zone C and Specially
          Declared Tourism Zones where 100% of net SGST is reimbursed for up to 10 years.
        </ContentP>

        <ContentH2>Zone-wise SGST reimbursement (Large / Mega hotels)</ContentH2>
        <ContentP>
          Hotels and resorts with 10+ rooms typically qualify under Large / Mega schedules below.
          MSME and homestay units follow different eligibility periods (see next section).
        </ContentP>
        <InfoTable
          headers={['Zone', 'Reimbursement rate', 'Eligibility period', 'Coverage']}
          rows={Object.values(ZONES).map((z) => [
            z.name,
            `${z.sgstReimbursement * 100}% of net SGST paid`,
            `${z.sgstYears} years`,
            z.areas,
          ])}
        />

        <ContentH2>MSME tourism units — SGST schedule</ContentH2>
        <InfoTable
          headers={['Zone', 'SGST rate', 'Period']}
          rows={[
            ['A', '50% of net SGST', '5 years'],
            ['B', '75% of net SGST', '5 years'],
            ['C', '100% of net SGST', '7 years'],
            ['STZ/STD', '100% of net SGST', '7 years'],
          ]}
        />

        <ContentH2>Key rules for SGST claims</ContentH2>
        <ContentList
          items={[
            'Reimbursement is on net SGST actually paid — not gross turnover',
            'Total reimbursement cannot exceed eligible Fixed Capital Investment (FCI)',
            'Claims filed annually with SGST returns and CA certification',
            'Unit must be registered with Directorate of Tourism with valid eligibility certificate',
            'GST bills of Maharashtra State accepted for turnover-linked calculations',
            'Reimbursement processed on quarterly or annual basis per DoT guidelines',
          ]}
        />

        <Callout>
          <strong>Long-term value:</strong> For a ₹50 Cr FCI hotel in Zone C, 100% SGST
          reimbursement over 10 years can return a significant portion of operational tax paid,
          directly improving cash flow during the critical ramp-up period.
        </Callout>

        <ContentH2>SGST refund for hotels in Mumbai (Zone A)</ContentH2>
        <ContentP>
          Hotels in Mumbai, Thane, and Navi Mumbai (Zone A) receive 50% SGST reimbursement for 5
          years. While lower than Zone C, combined with the 20% capital subsidy and 50% stamp duty
          exemption, Mumbai hotel projects still achieve substantial total policy benefits.
        </ContentP>

        <ContentH2>How to claim SGST reimbursement</ContentH2>
        <ContentList
          items={[
            'Obtain PRC and eligibility certificate from Directorate of Tourism',
            'Commence commercial operations and register for GST in Maharashtra',
            'File annual SGST reimbursement application with tax payment proofs',
            'Submit CA-certified statement of net SGST paid during the claim period',
            'DoT verifies and disburses approved reimbursement amount',
          ]}
        />
      </ContentSection>
    </>
  );
}
