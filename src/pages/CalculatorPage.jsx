import Seo from '../components/seo/Seo';
import { WebPageJsonLd, BreadcrumbJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import CalculatorSection from '../components/home/Calculator';
import { SEO_ROUTES } from '../constants/seo';

export default function CalculatorPage() {
  const seo = SEO_ROUTES.calculator;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Calculator', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="Planning Tool"
        title="India hotel subsidy calculator by state"
        subtitle="Select your state and estimate capital subsidy, stamp duty savings, SGST/GST reimbursement, electricity benefits, and interest subvention. Covers Maharashtra, Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, and Madhya Pradesh tourism policies."
      />
      <Breadcrumbs items={crumbs} />
      <CalculatorSection fullPage />
    </>
  );
}
