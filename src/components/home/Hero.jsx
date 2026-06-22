import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Calculator,
  Globe,
  Layers,
  MapPin,
  Percent,
  Receipt,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { ADVISORY_STATES, SITE } from '../../constants/policy';
import { StaggerGrid, StaggerItem } from '../shared/AnimateIn';
import { cardHover } from '../../utils/motion';

const BENEFITS = [
  { icon: TrendingUp, title: 'Capital subsidy', desc: '10–25% of eligible FCI depending on state and zone — with category caps from ₹50 lakh to ₹90 crore.', link: '/state-tourism-policies' },
  { icon: Percent, title: 'Stamp duty relief', desc: '75–100% exemption or reimbursement on tourism land transactions. Timing and zone rules differ in every state.', link: '/state-tourism-policies' },
  { icon: Receipt, title: 'SGST / GST refund', desc: 'Multi-year reimbursement up to 100% in AP, Rajasthan (RIPS), Maharashtra, Telangana, and other frameworks.', link: '/state-tourism-policies' },
  { icon: Layers, title: 'FSI & FAR concessions', desc: 'Additional tourism FSI, double FAR without betterment levy, and state-specific development regulations.', link: '/state-tourism-policies' },
  { icon: Zap, title: 'Power & duty savings', desc: 'Industrial electricity tariffs, electricity duty exemption, and interest subvention by state policy.', link: '/state-tourism-policies' },
  { icon: MapPin, title: '7 state policy guides', desc: 'Maharashtra, Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, and Madhya Pradesh — full fiscal tables and FAQs.', link: '/state-tourism-policies' },
];

const HIGHLIGHTS = [
  { label: 'States covered', value: '7', sub: 'India tourism policies' },
  { label: 'Capital subsidy', value: '10–25%', sub: 'By state & category' },
  { label: 'Stamp duty', value: '75–100%', sub: 'Exemption or reimbursement' },
  { label: 'SGST / GST', value: '15 yrs', sub: 'Max reimbursement window (AP)' },
];

export default function Hero() {
  return (
    <>
      <section className="bg-hero-dark relative overflow-hidden pt-20 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="badge-pro mb-5">
                  <Globe className="h-3.5 w-3.5" />
                  India state tourism policy advisory
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mb-5 text-[1.875rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
              >
                State tourism policies &amp;{' '}
                <span className="gradient-text-warm">hotel subsidies</span>{' '}
                across India
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mb-8 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {SITE.name} publishes complete <strong className="font-semibold text-white">state tourism policy</strong> guides
                and advises hotel developers in {ADVISORY_STATES.join(', ')} — from detailed project
                reports and government NOCs through provisional registration and incentive claims.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              >
                <Link
                  to="/hotel-subsidy-calculator"
                  className="btn-gold inline-flex w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-sm sm:w-auto"
                >
                  <Calculator className="h-5 w-5" />
                  Calculate by state
                </Link>
                <Link
                  to="/state-tourism-policies"
                  className="btn-outline-light inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold sm:w-auto"
                >
                  Browse state guides
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/#how-we-support"
                  className="btn-outline-light inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold sm:w-auto"
                >
                  How we support you
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/#contact"
                  className="btn-outline-light inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold sm:w-auto"
                >
                  Submit inquiry
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hero-highlight"
            >
              <div className="panel-dark__header px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  At a glance
                </p>
                <p className="mt-1 text-lg font-bold text-white">
                  What developers can claim
                </p>
              </div>
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="hero-highlight__item">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-300">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </div>
                  <p className="stat-value--light text-2xl font-extrabold">{item.value}</p>
                </div>
              ))}
              <div className="panel-dark__footer px-5 py-3.5">
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center justify-between text-sm font-bold text-[#c9a96e] transition hover:text-[#d4bc8a]"
                >
                  Speak to a policy expert
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-section-light border-t border-slate-200/80 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <StaggerItem key={b.title}>
                  <motion.div variants={cardHover} initial="rest" whileHover="hover">
                    <Link to={b.link} className="card-premium card-accent-top group block rounded-xl p-5 sm:p-6">
                      <span className="icon-box mb-4 h-11 w-11">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h2 className="mb-2 text-base font-bold text-slate-900 sm:text-lg">{b.title}</h2>
                      <p className="text-sm leading-relaxed text-slate-500">{b.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-accent">
                        Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}

export function TrustBar() {
  const stats = [
    { stat: '40+', label: 'Projects advised' },
    { stat: '₹250 Cr+', label: 'Incentives secured' },
    { stat: '7', label: 'State policies' },
    { stat: '15 yrs', label: 'Max SGST window' },
  ];

  return (
    <section className="border-y border-slate-200/80 bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="stat-grid shadow-sm">
          {stats.map(({ stat, label }) => (
            <div key={label} className="stat-cell">
              <p className="stat-value text-2xl sm:text-3xl">{stat}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PolicyOverview() {
  return (
    <section className="bg-section-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-eyebrow mb-4">State policy expertise</p>
            <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
              Expert guides to every state tourism policy we cover
            </h2>
            <p className="mb-4 leading-relaxed text-slate-600">
              Each <strong>state tourism policy</strong> sets different capital subsidy rates, stamp
              duty rules, and SGST/GST windows. We publish full guides for{' '}
              {ADVISORY_STATES.join(', ')} — with fiscal tables, zone breakdowns, eligibility rules,
              and step-by-step application paths.
            </p>
            <p className="mb-8 leading-relaxed text-slate-600">
              Each guide includes fiscal tables, eligibility rules, zone or category breakdowns,
              step-by-step application paths, and state-specific FAQs — so you can compare packages
              before committing to land.
            </p>
            <Link
              to="/state-tourism-policies"
              className="btn-ghost inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
            >
              Explore all state guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="panel-dark overflow-hidden rounded-xl p-7 sm:p-9"
          >
            <Building2 className="icon-box--dark mb-4 h-10 w-10" />
            <h3 className="mb-5 text-xl font-bold text-white">Who we advise</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                'Hotel & resort developers in any of our 7 covered states',
                'Heritage hotel and palace conversion projects (Rajasthan, MP, Gujarat)',
                'Homestays, agro-tourism, and eco-lodges',
                'MICE centres, convention venues, and wellness resorts',
                'New greenfield projects and substantial expansions',
                'Developers comparing incentives across states before land acquisition',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(201,169,110,0.15)] text-xs text-[#c9a96e]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
