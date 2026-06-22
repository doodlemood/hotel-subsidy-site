import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd } from '../components/seo/JsonLd';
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
import { FSI_POLICY, FSI_APPLICATION_STEPS, SITE } from '../constants/policy';

export default function FsiPage() {
  const seo = SEO_ROUTES.fsi;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'FSI Guide', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Non-Fiscal Incentive #10"
        title="Additional FSI for hotels in Maharashtra under Tourism Policy 2024"
        subtitle="MTP 2024 grants additional Floor Space Index (FSI/FAR) to tourism units based on road width and location. This is not a blanket 100% waiver — premium rates and zone-specific concessions apply."
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>

        <Callout variant="warning">
          <strong>Important:</strong> Unlike some advisory sites claim, MTP 2024 does not offer a
          blanket "100% FSI waiver." It provides additional buildable FSI with zone-dependent
          premium charges. Zero premium applies only in specified regions.
        </Callout>

        <ContentH2>How additional FSI works for tourism projects</ContentH2>
        <ContentP>
          Under Section 14.5 (Non-Fiscal Incentives) of MTP 2024, tourism units and hospitality
          parks can avail additional FSI based on the width of the abutting road and local
          Development Control Regulations (DCR/UDCPR). This allows hotel developers to build more
          rooms and amenities on the same land parcel.
        </ContentP>
        <ContentP>{FSI_POLICY.summary}</ContentP>

        <ContentH2>FSI limits by road width</ContentH2>
        <InfoTable
          headers={['Road width', 'Greater Mumbai', 'Rest of Maharashtra']}
          rows={FSI_POLICY.roadWidthTable.map((r) => [r.width, r.mumbai, r.rest])}
        />

        <ContentH2>Premium charges on additional FSI</ContentH2>
        <ContentList
          items={[
            `BMC (Mumbai): ${FSI_POLICY.premium.bmc}`,
            `Zero premium regions: ${FSI_POLICY.premium.zeroPremiumRegions}`,
            `Other regions: ${FSI_POLICY.premium.otherRegions}`,
            `CBD areas: 50% of existing premium rate`,
            `Payment: ${FSI_POLICY.premium.installments}`,
          ]}
        />

        <ContentH2>FSI exemptions (not counted in FSI)</ContentH2>
        <ContentP>{FSI_POLICY.exemptions}</ContentP>

        <ContentH2>Recreational floor benefit</ContentH2>
        <ContentP>{FSI_POLICY.recreationalFloor}</ContentP>

        <ContentH2>How to apply for tourism FSI</ContentH2>
        <ContentP>
          Tourism FSI is not a self-service application — it requires coordinated approvals from
          the Directorate of Tourism and your local planning authority.{' '}
          <strong>Contact Hotel Subsidy Solutions first</strong> — we secure the stamp duty NOC
          prior to land purchase, then DoT NOC, building sanction, and PRC registration.
        </ContentP>

        {FSI_APPLICATION_STEPS.map((step) => (
          <div key={step.step}>
            <ContentH3>
              Step {step.step}: {step.title}
            </ContentH3>
            <ContentP>{step.desc}</ContentP>
          </div>
        ))}

        <Callout>
          <strong>Key point:</strong> Stamp duty NOC is obtained prior to land purchase — before the
          DoT NOC for FSI. PRC is issued <em>after</em> building sanction. Following this order avoids
          rejections and delays.
        </Callout>

        <div className="inline-cta p-6 sm:p-8 text-center">
          <p className="mb-4 text-sm text-slate-600">
            Start your application — our team secures stamp duty NOC before land purchase, then DoT NOC, building sanction, and PRC.
          </p>
          <a
            href={`tel:${SITE.phone}`}
            className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            Call {SITE.phone}
          </a>
          <p className="mt-3 text-xs text-slate-500">
            Or{' '}
            <Link to="/how-to-apply-mtdc-subsidy" className="link-accent hover:underline">
              view the full subsidy application guide
            </Link>
          </p>
        </div>

        <ContentH2>Documents typically required for DoT NOC</ContentH2>
        <ContentList
          items={[
            'Site location map with road width and municipal jurisdiction',
            'Land ownership / lease documents and NA permission status',
            'Entity registration and project ownership details',
            'Preliminary architectural layout with proposed room count and building height',
            'Detailed Project Report (DPR) with estimated FCI breakdown',
            'Zone classification confirmation under MTP 2024',
          ]}
        />

        <ContentH2>After building sanction — what PRC unlocks</ContentH2>
        <ContentList
          items={[
            'Registration under MTP 2024 for capital investment subsidy claims',
            'Stamp duty exemption certificate eligibility',
            'SGST reimbursement and electricity duty exemption registration',
            'Interest subvention on term loans after commercial operations',
            'Premium, development, and ancillary FSI charges payable in installments',
            'Excluded zones: Agriculture Zones, NDZ, and special zones under prevailing DCR',
          ]}
        />

        <ContentH2>FSI waiver vs additional FSI — know the difference</ContentH2>
        <ContentP>
          Many developers search for "FSI waiver for hotels in Maharashtra." The correct policy
          term is "additional FSI" with concessional premium rates. In Vidarbha, Marathwada, Dhule,
          Nagpur, Ratnagiri, and Sindhudurg, the premium is fully waived — effectively allowing
          extra floors at no premium cost. In Mumbai (BMC), you pay 50% of the prevailing DCPR
          premium rate.
        </ContentP>
      </ContentSection>
    </>
  );
}
