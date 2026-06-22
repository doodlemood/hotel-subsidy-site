import Seo from '../components/seo/Seo';
import {
  OrganizationJsonLd,
  WebSiteJsonLd,
  WebPageJsonLd,
  FaqJsonLd,
  ItemListJsonLd,
} from '../components/seo/JsonLd';
import Hero, { TrustBar, PolicyOverview } from '../components/home/Hero';
import StatesPreview from '../components/home/StatesPreview';
import CalculatorSection from '../components/home/Calculator';
import ApplicationRoadmap from '../components/home/ApplicationRoadmap';
import HowWeSupport from '../components/home/HowWeSupport';
import FaqPreview from '../components/home/FaqPreview';
import { SEO_ROUTES } from '../constants/seo';
import { HOME_FAQ_ITEMS } from '../constants/home-content';
import { getAllStateEntries } from '../constants/state-policies';

export default function HomePage() {
  const seo = SEO_ROUTES.home;
  const states = getAllStateEntries();

  return (
    <>
      <Seo
        {...seo}
        path="/"
        geoRegion={seo.geoRegion}
        geoPlacename={seo.geoPlacename}
        ogImageAlt={seo.ogImageAlt}
      />
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <WebPageJsonLd
        title={seo.title}
        description={seo.description}
        path="/"
        about="State Tourism Policies India"
      />
      <ItemListJsonLd
        name="State tourism policies in India — hotel subsidy guides"
        items={states.map((s) => ({
          name: `${s.stateName} tourism policy — ${s.policyName}`,
          path: s.path,
          description: s.tagline,
        }))}
      />
      <FaqJsonLd items={HOME_FAQ_ITEMS} />
      <Hero />
      <HowWeSupport />
      <TrustBar />
      <StatesPreview />
      <CalculatorSection />
      <PolicyOverview />
      <ApplicationRoadmap />
      <FaqPreview />
    </>
  );
}
