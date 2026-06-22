import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Landmark, Receipt, ShieldCheck, Building, BadgeCheck } from 'lucide-react';
import { HOME_ADVISORY_SERVICES } from '../../constants/home-content';
import { StaggerGrid, StaggerItem } from '../shared/AnimateIn';

const PHASE_ICONS = [FileText, ShieldCheck, Landmark, Building, BadgeCheck, Receipt];

export default function HowWeSupport() {
  return (
    <section
      id="how-we-support"
      className="relative scroll-mt-20 border-y border-[rgba(201,169,110,0.22)] bg-[#0f1623] py-14 sm:py-20"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/60 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="section-eyebrow mb-3 text-[#c9a96e]">How we support you</p>
            <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              From detailed project report to claiming incentives
            </h2>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              End-to-end advisory across Maharashtra, Gujarat, Rajasthan, Karnataka, Andhra Pradesh,
              Telangana, and Madhya Pradesh — DPR preparation, government NOCs, provisional
              registration, and incentive claims managed in the correct sequence.
            </p>
          </div>
          <Link
            to="/#contact"
            className="btn-gold inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold"
          >
            Discuss your project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {HOME_ADVISORY_SERVICES.map((item, index) => {
            const Icon = PHASE_ICONS[index] ?? FileText;
            return (
              <StaggerItem key={item.step}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="group relative h-full overflow-hidden rounded-xl border border-[rgba(201,169,110,0.15)] bg-[rgba(255,255,255,0.04)] p-5 backdrop-blur-sm sm:p-6"
                >
                  <div className="absolute right-3 top-2 text-5xl font-black text-white/[0.04] transition group-hover:text-[#c9a96e]/10">
                    {String(item.step).padStart(2, '0')}
                  </div>
                  <div className="relative mb-4 flex items-center gap-3">
                    <span className="icon-box--dark flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                      <Icon className="h-5 w-5 text-[#c9a96e]" />
                    </span>
                    <span className="rounded-md bg-[rgba(201,169,110,0.12)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#c9a96e]">
                      Phase {item.step}
                    </span>
                  </div>
                  <h3 className="relative mb-2 text-base font-bold text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="relative text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <p className="mt-8 text-center text-sm text-slate-400">
          Every state has a different nodal agency, registration portal, and claim sequence.{' '}
          <Link to="/about" className="font-medium text-[#c9a96e] hover:text-[#d4bc8a] hover:underline">
            Learn more about our advisory scope
          </Link>{' '}
          or{' '}
          <Link to="/#contact" className="font-medium text-[#c9a96e] hover:text-[#d4bc8a] hover:underline">
            submit a project inquiry
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
