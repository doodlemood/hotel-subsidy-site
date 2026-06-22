import { Link } from 'react-router-dom';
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
import { SEO_ROUTES } from '../constants/seo';
import {
  POLICY,
  ELIGIBLE_UNITS,
  NON_FISCAL_BENEFITS,
  CAPITAL_INCENTIVE_RULES,
  ZONES,
  APPLICATION_STEPS,
  FAQ_ITEMS,
} from '../constants/policy';
import { getStateGeo } from '../constants/state-geo';

export default function PolicyPage() {
  const seo = SEO_ROUTES.policy;
  const geo = getStateGeo('maharashtra');
  const policyFaqs = FAQ_ITEMS.slice(0, 8);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Policy 2024', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} {...geo} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <FaqJsonLd items={policyFaqs} />
      <HowToJsonLd
        steps={APPLICATION_STEPS}
        name="How to apply for Maharashtra tourism subsidy under MTP 2024"
        description={seo.description}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge={POLICY.shortName}
        title="Maharashtra Tourism Policy 2024 — Hotel subsidy & MTP incentives guide"
        subtitle={`Notified ${POLICY.notifiedDate}, valid until ${POLICY.validUntil}. GR ${POLICY.grNumber}. The state's most comprehensive framework for tourism investment incentives.`}
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>What is the Maharashtra Tourism Policy 2024?</ContentH2>
        <ContentP>
          The Maharashtra Tourism Policy 2024 (MTP 2024) was issued by the Government of
          Maharashtra Tourism Department on 18 July 2024. It replaces and supersedes the Tourism
          Policy 2016 for new projects, offering 23 fiscal incentives and 13 non-fiscal benefits
          to attract investment in hotels, resorts, homestays, MICE infrastructure, adventure
          tourism, and heritage hospitality across the state.
        </ContentP>
        <ContentP>
          The policy is administered by the Directorate of Tourism (DoT). Eligible units secure
          stamp duty exemption before land purchase, obtain a DoT NOC for tourism FSI, secure
          building sanction, then receive a Provisional Registration Certificate (PRC) after
          sanction. Projects under the 2016 policy that have not commenced commercial operations
          automatically transition to MTP 2024 benefits.
        </ContentP>

        <Callout>
          <strong>Policy period:</strong> 18 July 2024 to 17 July 2034 (10 years). Stamp duty
          remission notification issued by Revenue &amp; Forest Department on 15 October 2024.
        </Callout>

        <ContentH2>Fiscal incentives at a glance</ContentH2>
        <InfoTable
          headers={['Incentive', 'Hotels & Resorts', 'How it works']}
          rows={[
            ['Capital Investment Subsidy', '20% of FCI or ₹20 Cr (lower)', '5 equal annual installments from COD'],
            ['Stamp Duty Exemption', '50% / 75% / 100% by zone', 'On sale, lease & mortgage deeds during policy period'],
            ['SGST Reimbursement', '50% / 75% / 100% of net SGST', 'Annual reimbursement for 5–15 years, capped at FCI'],
            ['Interest Subvention', 'Up to 5% on term loans', 'Zone-wise loan caps and ceilings (₹5L–₹75L)'],
            ['Electricity Duty', '50% / 75% / 100% exemption', 'Plus industrial tariff vs commercial rate differential'],
            ['Additional FSI/FAR', 'By road width (3.0–5.0)', 'Zero premium in Vidarbha, Marathwada & select districts'],
          ]}
        />

        <ContentH2>Tourism zones in Maharashtra</ContentH2>
        <ContentP>
          Incentive rates depend on your project's geographic zone. Mega project thresholds also
          vary by zone — both Fixed Capital Investment (FCI) and direct employment must be met.
        </ContentP>
        <InfoTable
          headers={['Zone', 'Coverage', 'Mega FCI', 'Jobs', 'Stamp Duty', 'SGST']}
          rows={Object.values(ZONES).map((z) => [
            z.name,
            z.areas,
            `₹${z.megaFci} Cr`,
            z.megaJobs,
            `${z.stampDutyExemption * 100}%`,
            `${z.sgstReimbursement * 100}%`,
          ])}
        />

        <ContentH2>Eligible tourism units</ContentH2>
        {ELIGIBLE_UNITS.map((cat) => (
          <div key={cat.category}>
            <ContentH3>{cat.category}</ContentH3>
            <ContentP>{cat.units}</ContentP>
          </div>
        ))}

        <ContentH2>Capital investment subsidy rules</ContentH2>
        <ContentList
          items={[
            `Disbursement: ${CAPITAL_INCENTIVE_RULES.disbursement}`,
            `Investment window: ${CAPITAL_INCENTIVE_RULES.investmentWindow}`,
            `PRC required: ${CAPITAL_INCENTIVE_RULES.prcRequired}`,
            `Cap: ${CAPITAL_INCENTIVE_RULES.fciCap}`,
            'Land cost excluded from FCI (except for SGST calculation)',
            'Intangible assets and prior government grants are ineligible',
          ]}
        />

        <ContentH2>Non-fiscal benefits</ContentH2>
        <ContentList items={NON_FISCAL_BENEFITS} />

        <ContentH2>Key conditions for all incentives</ContentH2>
        <ContentList
          items={[
            'Register with Directorate of Tourism and Ministry of Tourism (MoT)',
            'Use DoT booking platform when available (mandatory)',
            'First investment or term loan disbursement on or after 18 July 2024',
            'Commercial operations must commence within permissible investment period',
            'Total incentives cannot exceed eligible FCI within the eligibility period',
            'Interest subvention applies only to term loans, not working capital',
            'Annual claims require CA-certified statements and supporting documents',
          ]}
        />

        <ContentH2>Compare other state tourism policies</ContentH2>
        <ContentP>
          Evaluating hotel investment outside Maharashtra? See our{' '}
          <Link to="/state-tourism-policies" className="link-accent hover:underline">
            state tourism policy guides
          </Link>{' '}
          for Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, and Madhya Pradesh.
        </ContentP>
      </ContentSection>
    </>
  );
}
