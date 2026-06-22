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
import { STAMP_DUTY, ZONES, POLICY } from '../constants/policy';

export default function StampDutyPage() {
  const seo = SEO_ROUTES.stampDuty;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Stamp Duty', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Fiscal Incentive #1"
        title="Stamp duty exemption for hotels & tourism projects in Maharashtra"
        subtitle="Save crores on land acquisition. MTP 2024 provides 50% to 100% stamp duty and registration charge exemption on sale deeds, lease deeds, and mortgage instruments for eligible tourism units."
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>What is the stamp duty exemption under MTP 2024?</ContentH2>
        <ContentP>
          The Revenue and Forest Department issued a notification on 15 October 2024 under the
          Maharashtra Stamp Act providing remission of stamp duty for tourism projects. This
          applies to instruments executed during the policy period ({POLICY.notifiedDate} to{' '}
          {POLICY.validUntil}).
        </ContentP>

        <ContentH2>Zone-wise stamp duty exemption rates</ContentH2>
        <InfoTable
          headers={['Zone', 'Coverage area', 'Exemption rate']}
          rows={Object.values(ZONES).map((z) => [
            z.name,
            z.areas,
            `${z.stampDutyExemption * 100}%`,
          ])}
        />

        <ContentH2>Which instruments qualify?</ContentH2>
        <ContentList items={STAMP_DUTY.appliesTo} />

        <ContentH2>How much can you save?</ContentH2>
        <ContentP>
          Maharashtra stamp duty on conveyance deeds is typically 5–6% of the property value in
          most districts (higher in Mumbai). For a ₹10 crore land purchase in Zone C (100%
          exemption), you save approximately ₹50–60 lakh in stamp duty and registration charges.
          In Zone A (50% exemption), savings are roughly half that amount.
        </ContentP>

        <Callout variant="warning">
          <strong>Critical timing:</strong> The stamp duty NOC from the Directorate of Tourism must
          be obtained <em>prior to land purchase</em> — before you execute the sale deed, sign a
          lease, or register the property. {STAMP_DUTY.timing}. Retrospective exemption is not
          available.
        </Callout>

        <ContentH2>Application process for stamp duty NOC</ContentH2>
        <ContentList
          items={[
            'Contact Hotel Subsidy Solutions before any land deal',
            'Obtain stamp duty NOC from Directorate of Tourism — prior to land purchase',
            'Execute sale/lease deed at registration with applicable exemption applied',
            'Then proceed: DoT NOC for tourism FSI → building sanction → PRC after sanction',
            'Mortgage and hypothecation deeds for project finance also qualify for exemption',
            'Registration fee exemption is included alongside stamp duty remission',
          ]}
        />

        <ContentH2>Stamp duty exemption for hotel developers — key points</ContentH2>
        <ContentList
          items={[
            'Stamp duty NOC must be obtained prior to land purchase — not after',
            'Applies to new tourism units and eligible expansion projects',
            'Both land purchase (sale deed) and long-term lease (lease deed) qualify',
            'Mortgage instruments for project financing are covered',
            'Exemption percentage depends on zone, not project size',
            'Zone C and STZ/STD offer the maximum 100% exemption',
            'Combined with capital subsidy and SGST, stamp duty savings significantly improve project IRR',
          ]}
        />
      </ContentSection>
    </>
  );
}
