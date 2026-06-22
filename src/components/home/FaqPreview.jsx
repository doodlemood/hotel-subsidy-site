import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { HOME_FAQ_ITEMS } from '../../constants/home-content';
import SectionHeader from '../shared/SectionHeader';

function FaqItem({ item, index }) {
  const [open, setOpen] = useState(index === 0);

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
            <p className="border-t border-slate-100 px-5 pb-5 pl-[3.75rem] pt-3 text-sm leading-relaxed text-slate-600">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPreview() {
  return (
    <section className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="State tourism policy FAQ"
          subtitle="Answers about Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, Madhya Pradesh and Maharashtra tourism policies for hotel developers"
        />

        <div className="space-y-3">
          {HOME_FAQ_ITEMS.map((item, i) => (
            <FaqItem key={item.question} item={item} index={i} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/state-tourism-policies"
            className="btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
          >
            All state tourism policy guides <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/faq"
            className="btn-ghost inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
          >
            Maharashtra MTP 2024 FAQ <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
