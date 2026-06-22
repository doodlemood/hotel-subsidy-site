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
import { PROJECT_TYPES, CAPITAL_INCENTIVE_RULES } from '../constants/policy';

export default function CapitalPage() {
  const seo = SEO_ROUTES.capital;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Capital Subsidy', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Fiscal Incentive #3"
        title="Capital investment subsidy for hotels in Maharashtra"
        subtitle="Hotels and resorts receive 20% of eligible Fixed Capital Investment (FCI) or ₹20 crore, whichever is lower — disbursed in 5 equal annual installments after commercial operations begin."
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>How the capital investment subsidy works</ContentH2>
        <ContentP>
          Section 14.4.1 of the Maharashtra Tourism Policy 2024 provides a direct capital
          investment incentive to eligible tourism units. For hotels, motels, resorts, log huts,
          and cottages (Accommodations Category A), the rate is 20% of eligible FCI with a
          maximum cap of ₹20 crore.
        </ContentP>
        <ContentP>
          This is not an upfront grant. The subsidy is disbursed in five equal annual installments
          starting from the Commercial Operation Date (COD), subject to verification by the
          Directorate of Tourism.
        </ContentP>

        <ContentH2>Subsidy rates by project type</ContentH2>
        <InfoTable
          headers={['Project type', 'Category', 'Rate', 'Cap']}
          rows={Object.values(PROJECT_TYPES).map((t) => [
            t.label,
            t.category,
            `${t.capitalRate * 100}%`,
            `₹${t.capitalCap} Cr`,
          ])}
        />

        <ContentH2>What counts as eligible FCI?</ContentH2>
        <ContentList
          items={[
            'Building construction and civil works',
            'Furniture, fixtures, and equipment (FF&E)',
            'Electrical, plumbing, HVAC, and kitchen installations',
            'Pre-operative expenses directly related to the project',
            'Investments made within 4 years prior to Commercial Operation Date',
            'Land cost is EXCLUDED from FCI (except for SGST calculation purposes)',
            'Intangible assets and government grants already received are ineligible',
          ]}
        />

        <ContentH2>Disbursement schedule</ContentH2>
        <ContentList
          items={[
            CAPITAL_INCENTIVE_RULES.disbursement,
            CAPITAL_INCENTIVE_RULES.investmentWindow,
            'Maximum annual disbursement = Eligible FCI ÷ eligibility period',
            'Total payout capped at eligible FCI or eligibility period end, whichever is earlier',
            'Annual claims require CA-certified FCI statement, invoices, and bank statements',
          ]}
        />

        <Callout>
          <strong>Prerequisite:</strong> {CAPITAL_INCENTIVE_RULES.prcRequired}
        </Callout>

        <ContentH2>Example: 100-room resort in Zone C</ContentH2>
        <ContentP>
          A resort with ₹80 crore eligible FCI in Zone C (Rest of Maharashtra) qualifies for 20% ×
          ₹80 Cr = ₹16 crore capital subsidy, disbursed as ₹3.2 crore per year for 5 years. Combined
          with 100% stamp duty exemption and 100% SGST reimbursement for 10 years, the total
          policy benefit can exceed ₹30 crore over the project lifecycle.
        </ContentP>

        <ContentH2>Ultra-Mega projects</ContentH2>
        <ContentP>
          Projects with ₹500 crore FCI and 800 direct jobs anywhere in Maharashtra qualify as
          Ultra-Mega units with 10% capital incentive (cap ₹25 crore) and enhanced SGST, interest,
          and electricity benefits over a 15-year eligibility period.
        </ContentP>
      </ContentSection>
    </>
  );
}
