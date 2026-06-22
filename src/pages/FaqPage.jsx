import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Seo from '../components/seo/Seo';
import { FaqJsonLd, WebPageJsonLd, BreadcrumbJsonLd } from '../components/seo/JsonLd';
import Breadcrumbs from '../components/shared/Breadcrumbs';
import PageHero from '../components/shared/PageHero';
import ContentSection from '../components/shared/ContentSection';
import { SEO_ROUTES } from '../constants/seo';
import { FAQ_ITEMS } from '../constants/policy';

function FaqAccordionItem({ item, index }) {
  const [open, setOpen] = useState(index < 2);

  return (
    <div className={`faq-item ${open ? 'faq-item--open' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="faq-trigger"
        aria-expanded={open}
      >
        <span className="faq-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="min-w-0 flex-1 pr-2 text-left text-[15px] font-bold leading-snug text-slate-900 sm:text-base">
          {item.question}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-5 w-5 shrink-0 text-[#b8956a]" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="border-t border-slate-100 px-5 pb-5 pl-[3.75rem] pt-3 leading-relaxed text-slate-600">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPage() {
  const seo = SEO_ROUTES.faq;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: seo.path },
  ];

  return (
    <>
      <Seo {...seo} path={seo.path} />
      <FaqJsonLd items={FAQ_ITEMS} />
      <WebPageJsonLd title={seo.title} description={seo.description} path={seo.path} />
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        badge="FAQ"
        title="Maharashtra hotel subsidy FAQ — Tourism Policy 2024"
        subtitle="Answers to the most searched questions about hotel subsidies, FSI, stamp duty exemption, SGST refund, eligibility, and application process."
      />
      <Breadcrumbs items={crumbs} />
      <ContentSection>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <FaqAccordionItem key={item.question} item={item} index={i} />
          ))}
        </div>
      </ContentSection>
    </>
  );
}
