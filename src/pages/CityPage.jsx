import { Link, Navigate, useLocation } from 'react-router-dom';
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
import {
  getCityByPath,
  getCityZone,
  isMaharashtraCity,
} from '../constants/cities';
import { getStateBySlug } from '../constants/state-policies';
import { APPLICATION_STEPS, PROJECT_TYPES, SITE } from '../constants/policy';
import { getStateGeo } from '../constants/state-geo';

export default function CityPage() {
  const { pathname } = useLocation();
  const city = getCityByPath(pathname);

  if (!city) return <Navigate to="/cities" replace />;

  const maharashtra = isMaharashtraCity(city);
  const zone = maharashtra ? getCityZone(city) : null;
  const hotel = PROJECT_TYPES.hotel;
  const statePolicy = !maharashtra ? getStateBySlug(city.stateId) : null;
  const applicationSteps = maharashtra
    ? APPLICATION_STEPS
    : statePolicy?.applicationSteps ?? [];

  const seoTitle = maharashtra
    ? `Hotel Subsidy ${city.name} 2024 | MTP 2024 Incentives & FSI Guide`
    : `Hotel Subsidy ${city.name} 2025 | ${city.stateName} Tourism Policy Guide`;

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Cities', path: '/cities' },
    { name: city.name, path: city.path },
  ];

  const heroBadge = maharashtra
    ? `${zone.name} — MTP 2024`
    : `${city.policyShortName} — ${city.stateName}`;

  const heroTitle = maharashtra
    ? `Hotel subsidy in ${city.name} — incentives, FSI & application guide`
    : `Hotel subsidy in ${city.name} — ${city.stateName} tourism policy guide`;

  const geo = getStateGeo(city.stateId);

  return (
    <>
      <Seo
        title={seoTitle}
        description={city.description}
        keywords={city.keywords}
        path={city.path}
        {...geo}
      />
      <WebPageJsonLd title={seoTitle} description={city.description} path={city.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero badge={heroBadge} title={heroTitle} subtitle={city.tagline} dark />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <div className="inline-cta !mt-0 p-5 sm:p-6">
          <p className="text-sm font-semibold text-slate-900">
            {city.name} hotel subsidy guide — {city.stateName}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{city.description}</p>
        </div>

        {maharashtra ? (
          <>
            <ContentH2>{city.name} tourism zone & incentive rates</ContentH2>
            <ContentP>
              {city.name} falls under <strong>{zone.name}</strong> ({zone.areas}) in the Maharashtra
              Tourism Policy 2024. Hotels and resorts with a minimum of 10 rooms qualify for{' '}
              {hotel.capitalRate * 100}% capital investment subsidy (cap ₹{hotel.capitalCap} Cr) plus
              zone-based stamp duty, SGST, electricity, and interest subvention benefits.
            </ContentP>
            <InfoTable
              headers={['Incentive', `${city.name} rate`, 'Details']}
              rows={[
                [
                  'Capital subsidy',
                  `${hotel.capitalRate * 100}% (cap ₹${hotel.capitalCap} Cr)`,
                  '5 annual installments from COD',
                ],
                [
                  'Stamp duty exemption',
                  `${zone.stampDutyExemption * 100}%`,
                  'Sale, lease & mortgage deeds during policy period',
                ],
                [
                  'SGST reimbursement',
                  `${zone.sgstReimbursement * 100}%`,
                  `${zone.sgstYears} years, capped at eligible FCI`,
                ],
                [
                  'Electricity duty',
                  `${zone.electricityDuty * 100}%`,
                  `Plus ${zone.electricityTariff * 100}% tariff differential`,
                ],
                [
                  'Interest subvention',
                  'Up to 5%',
                  `Loan cap ₹${zone.interestLoanCap} Cr, ceiling ₹${zone.interestCeiling}L`,
                ],
                [
                  'Mega project threshold',
                  `₹${zone.megaFci} Cr FCI`,
                  `${zone.megaJobs} direct jobs required`,
                ],
              ]}
            />
          </>
        ) : (
          <>
            <ContentH2>
              {city.name} under {city.policyShortName}
            </ContentH2>
            <ContentP>
              {city.name} is classified as <strong>{city.categoryLabel}</strong> under the{' '}
              {statePolicy?.policyName ?? `${city.stateName} tourism policy`}. Hotels and resorts
              must register with the state tourism nodal agency and meet category thresholds before
              claiming capital subsidy, stamp duty relief, or SGST/GST reimbursement.
            </ContentP>
            <InfoTable
              headers={['Incentive', `${city.name}`, 'Details']}
              rows={city.incentiveRows}
            />
            <ContentH2>Development & planning notes</ContentH2>
            <ContentP>{city.developmentNotes}</ContentP>
          </>
        )}

        <ContentH2>How to apply for hotel subsidy in {city.name}</ContentH2>
        <ContentP>
          {maharashtra ? (
            <>
              The MTP 2024 application sequence applies across Maharashtra. For {city.name} projects,
              local planning authority rules apply at building sanction — but the Directorate of
              Tourism workflow is identical:
            </>
          ) : (
            <>
              Follow the {city.stateName} tourism policy registration and claim sequence for{' '}
              {city.name}. Key steps from the nodal agency process:
            </>
          )}
        </ContentP>
        <ol className="space-y-4">
          {applicationSteps.map((step) => (
            <li
              key={step.step}
              className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5"
            >
              <span className="mb-2 inline-block rounded-md bg-[#0f1623] px-2.5 py-1 text-xs font-bold text-[#c9a96e]">
                Step {step.step}
              </span>
              <p className="font-bold text-slate-900">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </li>
          ))}
        </ol>

        {maharashtra && city.fsiNotes && (
          <>
            <ContentH2>FSI rules in {city.name}</ContentH2>
            <ContentP>{city.fsiNotes}</ContentP>
          </>
        )}

        <ContentH2>Investment context</ContentH2>
        <ContentP>{city.investmentContext}</ContentP>

        <ContentH2>Key highlights for hotel developers</ContentH2>
        <ContentList items={city.highlights} />

        <ContentH2>Top opportunities in {city.name}</ContentH2>
        <ContentList items={city.opportunities} />

        <ContentH2>Challenges to plan for</ContentH2>
        <ContentList items={city.challenges} />

        <ContentH3>Covered districts & areas</ContentH3>
        <ContentP>{city.districts.join(' · ')}</ContentP>

        {city.nearbyStz?.length > 0 && (
          <>
            <ContentH3>Nearby STZ / STD destinations</ContentH3>
            <ContentP>{city.nearbyStz.join(' · ')}</ContentP>
          </>
        )}

        <Callout>
          <strong>Next step for {city.name} projects:</strong>{' '}
          {maharashtra ? (
            <>
              Contact us before any land deal. We obtain the stamp duty NOC prior to land purchase,
              then the DoT NOC for FSI and building sanction — PRC is issued after sanction.{' '}
            </>
          ) : (
            <>
              Contact us before land acquisition. We confirm {city.stateName} tourism policy
              eligibility, handle nodal agency registration, and manage incentive claims after
              commercial operations.{' '}
            </>
          )}
          <a href={`tel:${SITE.phone}`} className="link-accent hover:underline">
            Call {SITE.phone}
          </a>{' '}
          or{' '}
          <Link to={city.policyPath} className="link-accent hover:underline">
            read the full {city.stateName} policy guide →
          </Link>
        </Callout>

        <ContentH2>Estimate your {city.name} project incentives</ContentH2>
        <ContentP>
          Use our{' '}
          <Link to="/hotel-subsidy-calculator" className="link-accent hover:underline">
            multi-state hotel subsidy calculator
          </Link>{' '}
          {city.calculatorStateId && (
            <>
              — select <strong>{city.stateName}</strong>
              {city.calculatorZoneId && ` and the ${city.categoryLabel.split('—')[0].trim()} tier`}
            </>
          )}
          , or read the full{' '}
          <Link to={city.policyPath} className="link-accent hover:underline">
            {city.stateName} tourism policy guide
          </Link>
          .
        </ContentP>
      </ContentSection>
    </>
  );
}
