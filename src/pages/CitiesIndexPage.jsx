import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd, ItemListJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection, { ContentH2, ContentP } from '../components/shared/ContentSection';
import { CityCard } from '../components/shared/ContentCard';
import {
  DEFAULT_STATE_ID,
  NAV_STATE_ITEMS,
  resolveStateId,
} from '../constants/nav-states';
import {
  CITIES,
  CITIES_BY_STATE,
  STATE_CITY_ORDER,
  getCityIncentiveRows,
  getCityZone,
  isMaharashtraCity,
} from '../constants/cities';
import { SEO_ROUTES } from '../constants/seo';

export default function CitiesIndexPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const stateId = resolveStateId(searchParams.get('state'));
  const stateGroup = CITIES_BY_STATE[stateId];
  const stateMeta = NAV_STATE_ITEMS.find((s) => s.slug === stateId);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Cities', path: SEO_ROUTES.cities.path },
  ];

  const handleStateChange = (nextStateId) => {
    setSearchParams(nextStateId === DEFAULT_STATE_ID ? {} : { state: nextStateId }, {
      replace: true,
    });
  };

  const visibleCities = useMemo(
    () => stateGroup?.cities ?? [],
    [stateGroup],
  );

  return (
    <>
      <Seo {...SEO_ROUTES.cities} path={SEO_ROUTES.cities.path} />
      <WebPageJsonLd
        title={SEO_ROUTES.cities.title}
        description={SEO_ROUTES.cities.description}
        path={SEO_ROUTES.cities.path}
      />
      <ItemListJsonLd
        name="Hotel subsidy city guides — India"
        items={CITIES.map((city) => ({
          name: `${city.name} hotel subsidy — ${city.stateName}`,
          path: city.path,
          description: city.description,
        }))}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="City Guides"
        title="Hotel subsidy guides by city across India"
        subtitle="Select a state to see major cities and incentive rates under each tourism policy — capital subsidy, stamp duty, SGST/GST, and electricity benefits."
        dark
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <ContentH2>Choose your state & city</ContentH2>
        <ContentP>
          Pick a state below to view major hotel destinations and the incentives that apply under
          that state&apos;s tourism policy. Each card shows headline rates; open the city guide for
          full eligibility, FSI rules, and application steps.
        </ContentP>

        <div className="mb-10 max-w-xl">
          <label className="input-label" htmlFor="cities-state">
            State
          </label>
          <select
            id="cities-state"
            value={stateId}
            onChange={(e) => handleStateChange(e.target.value)}
            className="input-field text-sm"
          >
            {NAV_STATE_ITEMS.filter((s) => STATE_CITY_ORDER.includes(s.slug)).map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.stateName} — {s.policyName}
              </option>
            ))}
          </select>
          {stateMeta && stateGroup && (
            <p className="mt-2 text-sm text-slate-500">
              <Link to={stateGroup.policyPath} className="link-accent font-medium hover:underline">
                View full {stateMeta.stateName} tourism policy →
              </Link>
              {' · '}
              {visibleCities.length} major {visibleCities.length === 1 ? 'city' : 'cities'}
            </p>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stateId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                Major cities in {stateMeta?.stateName}
              </h3>
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {stateMeta?.policyName}
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {visibleCities.map((city) => (
                <CityCard
                  key={city.slug}
                  city={city}
                  zone={isMaharashtraCity(city) ? getCityZone(city) : null}
                  incentiveRows={getCityIncentiveRows(city)}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-14">
          <ContentH2>Estimate incentives for your project</ContentH2>
        </div>
        <ContentP>
          Use our{' '}
          <Link to="/hotel-subsidy-calculator" className="link-accent hover:underline">
            multi-state subsidy calculator
          </Link>{' '}
          with {stateMeta?.stateName} pre-selected, or browse{' '}
          <Link to="/state-tourism-policies" className="link-accent hover:underline">
            all state tourism policy guides
          </Link>{' '}
          for complete fiscal tables and eligibility rules.
        </ContentP>
      </ContentSection>
    </>
  );
}
