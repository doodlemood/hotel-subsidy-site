import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, {
  ContentH2,
  ContentP,
  InfoTable,
} from '../components/shared/ContentSection';
import { SEO_ROUTES } from '../constants/seo';
import { ZONES } from '../constants/policy';

export default function ZonesPage() {
  const seo = SEO_ROUTES.zones;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Zone Guide', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Zone Classification"
        title="Maharashtra tourism zones A, B, C & STZ — incentive comparison"
        subtitle="Your project's zone determines stamp duty exemption, SGST reimbursement, electricity benefits, interest subvention, and mega project thresholds. Compare all zones side by side."
        dark
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>How zones are determined</ContentH2>
        <ContentP>
          The Maharashtra Tourism Policy 2024 classifies the state into geographic zones based on
          development level and tourism potential. Your project's location determines the
          percentage of fiscal incentives you receive. Mega and Ultra-Mega project thresholds also
          vary by zone.
        </ContentP>

        <ContentH2>Complete zone comparison table</ContentH2>
        <ContentP>
          Rates below reflect <strong>Large / Mega hotel and resort projects</strong> (Category A).
          MSME units and homestays follow separate eligibility periods under MTP 2024 — typically
          shorter SGST windows (e.g. 5–7 years for MSME, 3–5 years for homestays in Zones A–C).
        </ContentP>
        <InfoTable
          headers={[
            'Zone',
            'Area',
            'Mega FCI',
            'Jobs',
            'Stamp duty',
            'SGST',
            'SGST yrs',
            'Electricity',
            'Interest ceiling',
          ]}
          rows={Object.values(ZONES).map((z) => [
            z.name,
            z.areas,
            `₹${z.megaFci} Cr`,
            z.megaJobs,
            `${z.stampDutyExemption * 100}%`,
            `${z.sgstReimbursement * 100}%`,
            z.sgstYears,
            `${z.electricityDuty * 100}%`,
            `₹${z.interestCeiling}L`,
          ])}
        />

        {Object.values(ZONES).map((z) => (
          <div key={z.id}>
            <ContentH2>
              {z.name} — {z.areas}
            </ContentH2>
            <ContentP>
              Mega project threshold: ₹{z.megaFci} crore FCI and {z.megaJobs} direct jobs.
              Stamp duty exemption at {z.stampDutyExemption * 100}%. SGST reimbursement at{' '}
              {z.sgstReimbursement * 100}% of net SGST paid for {z.sgstYears} years. Electricity
              duty exemption at {z.electricityDuty * 100}% plus{' '}
              {z.electricityTariff * 100}% of the commercial-to-industrial tariff differential.
              Interest subvention up to 5% on term loans (cap ₹{z.interestLoanCap} Cr, ceiling ₹
              {z.interestCeiling} lakh).
            </ContentP>
          </div>
        ))}

        <ContentH2>Ultra-Mega projects (entire state)</ContentH2>
        <ContentP>
          Projects anywhere in Maharashtra with ₹500 crore FCI and 800 direct jobs qualify as
          Ultra-Mega tourism units. Benefits include 10% capital incentive (cap ₹25 Cr), 100% SGST
          for 15 years, 100% stamp duty and electricity exemptions, and interest subvention up to
          ₹75 lakh on loans up to ₹25 crore.
        </ContentP>

        <ContentH2>Which zone is best for hotel investment?</ContentH2>
        <ContentP>
          Zone C and STZ/STD offer the highest incentive percentages (100% stamp duty, 100% SGST,
          100% electricity). However, Zone A (Mumbai) commands premium room rates that can justify
          lower incentive percentages. The optimal zone depends on your project's revenue model,
          land cost, and target segment. Our advisors help you model total policy benefit against
          project economics for each zone.
        </ContentP>
      </ContentSection>
    </>
  );
}
