import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Banknote,
  BarChart3,
  Calculator,
  Coins,
  ExternalLink,
  MapPin,
  Zap,
} from 'lucide-react';
import { CALCULATOR_STATE_LIST, getCalculatorState } from '../../constants/calculator-policies';
import { DEFAULT_STATE_ID, resolveStateId } from '../../constants/nav-states';
import { calculateIncentives } from '../../utils/calculator';
import SectionHeader from '../shared/SectionHeader';
import { scaleIn } from '../../utils/motion';

const INCENTIVE_CARDS = {
  capital: { icon: Coins, label: 'Capital subsidy', key: 'capitalSubsidy', subKey: 'capital' },
  stampDuty: { icon: Banknote, label: 'Stamp duty saved', key: 'stampDuty', subKey: 'stamp' },
  sgst: { icon: BarChart3, label: 'SGST reimbursement', key: 'sgst', subKey: 'sgst' },
  gst: { icon: BarChart3, label: 'GST reimbursement', key: 'gst', subKey: 'gst' },
  electricity: { icon: Zap, label: 'Electricity savings', key: 'electricity', subKey: 'electricity' },
  interest: { icon: Coins, label: 'Interest subvention', key: 'interest', subKey: 'interest' },
};

function ResultCard({ icon, label, value, sub, delay = 0 }) {
  const Icon = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className="result-card"
    >
      <div className="mb-1 flex items-center gap-2 text-[#c9a96e]">
        <Icon className="h-4 w-4" />
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-xl font-extrabold text-white">₹{value} Cr</p>
      {sub && <p className="mt-1 text-[10px] text-slate-400">{sub}</p>}
    </motion.div>
  );
}

function getCardSub(cardId, results) {
  const { meta } = results;
  switch (cardId) {
    case 'capital':
      return `${meta.capitalRate} · cap ₹${meta.capitalCap} Cr${meta.benefitTrack === 'Capital subsidy' ? '' : ''}`;
    case 'stamp':
      return `${meta.stampPct} ${meta.stampPct === '—' ? '' : 'relief / reimbursement'}`;
    case 'sgst':
      return meta.sgstYears
        ? `${meta.sgstPct} · ${meta.sgstYears} yrs`
        : meta.benefitTrack || 'Not applicable';
    case 'gst':
      return meta.sgstYears ? `${meta.sgstPct} · ${meta.sgstYears} yrs` : 'Per project tier';
    case 'interest':
      return 'Policy ceiling (₹ Cr)';
  }
  return null;
}

export default function CalculatorSection({ fullPage = false }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlStateId = resolveStateId(searchParams.get('state'));
  const [stateId, setStateId] = useState(fullPage ? urlStateId : DEFAULT_STATE_ID);
  const [fci, setFci] = useState('');
  const [landValue, setLandValue] = useState('');
  const [zone, setZone] = useState('C');
  const [projectType, setProjectType] = useState('hotel');
  const [benefitTrack, setBenefitTrack] = useState('capital');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const stateConfig = getCalculatorState(stateId);
  const zones = Object.values(stateConfig.zones);
  const projectTypes = Object.values(stateConfig.projectTypes);

  useEffect(() => {
    if (fullPage) setStateId(urlStateId);
  }, [fullPage, urlStateId]);

  useEffect(() => {
    setZone(stateConfig.defaultZone);
    setProjectType(stateConfig.defaultProjectType);
    setBenefitTrack(stateConfig.defaultBenefitTrack ?? 'capital');
    setResults(null);
    setError(null);
  }, [stateId, stateConfig.defaultZone, stateConfig.defaultProjectType, stateConfig.defaultBenefitTrack]);

  const handleStateChange = (nextStateId) => {
    setStateId(nextStateId);
    setFci('');
    setLandValue('');
    if (fullPage) {
      setSearchParams(nextStateId === DEFAULT_STATE_ID ? {} : { state: nextStateId }, {
        replace: true,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const calc = calculateIncentives({
      stateId,
      fci,
      landValue,
      zone,
      projectType,
      benefitTrack,
    });
    if (calc?.error) {
      setResults(null);
      setError(calc.error);
      return;
    }
    if (calc) {
      setError(null);
      setResults(calc);
    }
  };

  const Section = fullPage ? 'main' : 'section';
  const zoneLabel =
    stateConfig.id === 'madhya-pradesh'
      ? 'Hotel category'
      : stateConfig.id === 'rajasthan'
        ? 'Tourism category'
        : 'Location / zone';

  return (
    <Section
      id="calculator"
      className={fullPage ? '' : 'border-t border-slate-200/80 bg-section-light py-16 sm:py-24'}
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${fullPage ? 'py-8 sm:py-12' : ''} lg:px-8`}>
        {!fullPage && (
          <SectionHeader
            eyebrow="Calculator"
            title="India hotel subsidy calculator by state tourism policy"
            subtitle={
              <>
                Estimate incentives under each state tourism policy.{' '}
                <Link to="/hotel-subsidy-calculator" className="link-accent hover:underline">
                  Open full calculator →
                </Link>
              </>
            }
          />
        )}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className={results || error ? 'grid lg:grid-cols-5' : ''}>
            <form
              onSubmit={handleSubmit}
              className={`space-y-5 p-5 sm:p-8 lg:p-10 ${
                results || error
                  ? 'border-b border-slate-100 lg:col-span-2 lg:border-b-0 lg:border-r'
                  : 'mx-auto max-w-xl'
              }`}
            >
              <div>
                <label className="input-label" htmlFor="calc-state">
                  State
                </label>
                <select
                  id="calc-state"
                  value={stateId}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="input-field text-sm"
                >
                  {CALCULATOR_STATE_LIST.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.stateName} — {s.policyName}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-400">
                  <Link to={stateConfig.policyPath} className="link-accent hover:underline">
                    View {stateConfig.stateName} policy guide →
                  </Link>
                </p>
              </div>

              <div>
                <label className="input-label" htmlFor="calc-fci">
                  Eligible FCI (₹ Crores)
                </label>
                <input
                  id="calc-fci"
                  type="number"
                  min="0.1"
                  step="0.1"
                  required
                  placeholder="e.g. 50"
                  value={fci}
                  onChange={(e) => setFci(e.target.value)}
                  className="input-field"
                />
                <p className="mt-1.5 text-xs text-slate-400">{stateConfig.landHint}</p>
              </div>

              <div>
                <label className="input-label" htmlFor="calc-land">
                  Land transaction value (₹ Crores)
                </label>
                <input
                  id="calc-land"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="Auto: 30% of FCI"
                  value={landValue}
                  onChange={(e) => setLandValue(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label className="input-label">{zoneLabel}</label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {zones.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZone(z.id)}
                      className={`zone-pill text-left ${zone === z.id ? 'zone-pill--active' : ''}`}
                    >
                      <span className="flex items-start gap-1.5">
                        <MapPin className="mt-0.5 h-3 w-3 shrink-0 opacity-60" />
                        <span>{z.name}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {stateConfig.benefitTracks && (
                <div>
                  <label className="input-label" htmlFor="calc-benefit">
                    RIPS benefit option
                  </label>
                  <select
                    id="calc-benefit"
                    value={benefitTrack}
                    onChange={(e) => setBenefitTrack(e.target.value)}
                    className="input-field text-sm"
                  >
                    {Object.values(stateConfig.benefitTracks).map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {stateConfig.id !== 'madhya-pradesh' && (
                <div>
                  <label className="input-label" htmlFor="calc-type">
                    Project type
                  </label>
                  <select
                    id="calc-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="input-field text-sm"
                  >
                    {projectTypes.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="btn-primary flex w-full items-center justify-center gap-2 rounded-lg py-3.5 font-bold text-white"
              >
                <Calculator className="h-5 w-5" />
                Estimate incentives
              </button>
            </form>

            <AnimatePresence>
              {error && (
                <motion.div
                  key="error-panel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#f7f8fa] p-5 sm:p-8 lg:col-span-3 lg:p-10"
                >
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
                    <p className="font-semibold">Eligibility check</p>
                    <p className="mt-2 leading-relaxed">{error}</p>
                    <Link
                      to={stateConfig.policyPath}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase text-[#9a7b4f] hover:underline"
                    >
                      Read {stateConfig.stateName} policy <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}

              {results && !error && (
                <motion.div
                  key="results-panel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#f7f8fa] p-5 sm:p-8 lg:col-span-3 lg:p-10"
                >
                  <motion.div
                    variants={scaleIn}
                    initial="hidden"
                    animate="visible"
                    className="results-panel overflow-hidden rounded-xl p-5 text-white sm:p-8"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#c9a96e]">
                      {results.meta.stateName} · {results.meta.policyName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{results.meta.zoneName}</p>
                    <motion.p
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                      className="mt-2 text-4xl font-extrabold text-white sm:text-5xl"
                    >
                      ₹{results.total} Cr
                    </motion.p>
                    <p className="mt-2 text-xs text-slate-400">
                      Indicative total · {results.meta.disclaimer}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {stateConfig.incentives.map((incId, i) => {
                        const card = INCENTIVE_CARDS[incId];
                        if (!card) return null;
                        const value = results[card.key];
                        if (value === '0.00' && incId === 'interest') return null;
                        return (
                          <ResultCard
                            key={incId}
                            delay={0.08 + i * 0.04}
                            icon={card.icon}
                            label={card.label}
                            value={value}
                            sub={getCardSub(card.subKey, results)}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#c9a96e] transition hover:text-[#d4bc8a]"
                      >
                        Secure this strategy <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <Link
                        to={results.meta.policyPath}
                        className="inline-flex items-center gap-1 text-xs text-slate-400 transition hover:text-slate-200"
                      >
                        Full {results.meta.stateName} guide <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
